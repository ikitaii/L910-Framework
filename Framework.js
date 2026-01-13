const http = require('http');
const url = require('url');
const querystring = require('querystring');

class Framework {
  constructor() {
    this.routes = {
      GET: {},
      POST: {},
      PUT: {},
      PATCH: {},
      DELETE: {}
    };
    this.middleware = [];
  }

  use(fn) {
    this.middleware.push(fn);
    return this;
  }

  get(path, handler) {
    console.log(`Registering GET ${path}`);
    if (!this.routes.GET[path]) {
      this.routes.GET[path] = [];
    }
    this.routes.GET[path].push(handler);
    return this;
  }

  post(path, handler) {
    console.log(`Registering POST ${path}`);
    if (!this.routes.POST[path]) {
      this.routes.POST[path] = [];
    }
    this.routes.POST[path].push(handler);
    return this;
  }

  put(path, handler) {
    console.log(`Registering PUT ${path}`);
    if (!this.routes.PUT[path]) {
      this.routes.PUT[path] = [];
    }
    this.routes.PUT[path].push(handler);
    return this;
  }

  patch(path, handler) {
    console.log(`Registering PATCH ${path}`);
    if (!this.routes.PATCH[path]) {
      this.routes.PATCH[path] = [];
    }
    this.routes.PATCH[path].push(handler);
    return this;
  }

  delete(path, handler) {
    console.log(`Registering DELETE ${path}`);
    if (!this.routes.DELETE[path]) {
      this.routes.DELETE[path] = [];
    }
    this.routes.DELETE[path].push(handler);
    return this;
  }

  async _parseBody(req) {
    return new Promise((resolve) => {
      if (req.method === 'GET' || req.method === 'HEAD') {
        req.body = {};
        return resolve();
      }

      let body = '';
      req.on('data', chunk => {
        body += chunk.toString();
      });

      req.on('end', () => {
        try {
          const contentType = req.headers['content-type'] || '';
          if (contentType.includes('application/json')) {
            req.body = JSON.parse(body || '{}');
          } else if (contentType.includes('application/x-www-form-urlencoded')) {
            req.body = querystring.parse(body);
          } else {
            req.body = body;
          }
        } catch (error) {
          req.body = {};
        }
        resolve();
      });
    });
  }

  async _runMiddleware(req, res) {
    for (const mw of this.middleware) {
      await new Promise((resolve, reject) => {
        const next = (err) => {
          if (err) reject(err);
          else resolve();
        };
        mw(req, res, next);
      });
    }
  }

  _findDynamicRoute(pathname, methodRoutes) {
    const routePaths = Object.keys(methodRoutes);
    
    for (const routePath of routePaths) {
      if (routePath.includes(':')) {
        const routeParts = routePath.split('/');
        const pathParts = pathname.split('/');
        
        if (routeParts.length !== pathParts.length) {
          continue;
        }
        
        const params = {};
        let match = true;
        
        for (let i = 0; i < routeParts.length; i++) {
          if (routeParts[i].startsWith(':')) {
            const paramName = routeParts[i].substring(1);
            params[paramName] = decodeURIComponent(pathParts[i]);
          } else if (routeParts[i] !== pathParts[i]) {
            match = false;
            break;
          }
        }
        
        if (match) {
          console.log(`Found dynamic route: ${routePath} -> ${pathname}`);
          return {
            handlers: methodRoutes[routePath],
            params
          };
        }
      }
    }
    
    return null;
  }

  _decorateResponse(res) {
    res.status = function(code) {
      this.statusCode = code;
      return this;
    };
    
    res.json = function(data) {
      this.setHeader('Content-Type', 'application/json');
      this.end(JSON.stringify(data));
    };
    
    res.send = function(data) {
      if (typeof data === 'object') {
        return this.json(data);
      }
      this.setHeader('Content-Type', 'text/plain');
      this.end(data);
    };
  }

  async _handleRequest(req, res) {
    console.log(`\nREQUEST: ${req.method} ${req.url}`);
    
    this._decorateResponse(res);
    
    const parsedUrl = url.parse(req.url, true);
    req.pathname = parsedUrl.pathname.replace(/\/+/g, '/');
    req.query = parsedUrl.query;
    req.params = {};
    req.body = {};
    
    console.log(`Pathname: ${req.pathname}`);
    
    try {
      await this._runMiddleware(req, res);
      
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        await this._parseBody(req);
      }
      
      const methodRoutes = this.routes[req.method];
      if (!methodRoutes) {
        console.log(`No routes for method: ${req.method}`);
        return res.status(405).json({ error: 'Method not allowed' });
      }
      
      let handlers = null;
      let params = {};
      
      handlers = methodRoutes[req.pathname];
      
      if (!handlers) {
        const matchedRoute = this._findDynamicRoute(req.pathname, methodRoutes);
        if (matchedRoute) {
          handlers = matchedRoute.handlers;
          params = matchedRoute.params;
          req.params = params;
        }
      }
      
      if (handlers) {
        console.log(`Found ${handlers.length} handler(s) for ${req.pathname}`);
        console.log(`Params:`, params);
        for (const handler of handlers) {
          await handler(req, res);
        }
      } else {
        console.log(`No handlers for path: ${req.pathname}`);
        console.log(`Available paths: ${Object.keys(methodRoutes).join(', ')}`);
        res.status(404).json({ error: 'Маршрут не найден' });
      }
    } catch (error) {
      console.error('Error:', error);
      res.status(500).json({ 
        error: 'Internal Server Error',
        message: error.message 
      });
    }
  }

  listen(port, callback) {
    const server = http.createServer((req, res) => {
      this._handleRequest(req, res);
    });
    
    server.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
      if (callback) callback();
    });
    
    return server;
  }
}

module.exports = () => new Framework();
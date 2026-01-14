const createFramework = require('./Framework');
const { FileManager, RandomGenerator } = require('./services'); 

console.log('Framework loaded');
console.log('FileManager:', typeof FileManager);
console.log('RandomGenerator:', typeof RandomGenerator);

const app = createFramework(); 
console.log('App created');

app.use((req, res, next) => {
  console.log(`${new Date().toLocaleTimeString()} ${req.method} ${req.url}`);
  next();
});

app.get('/test', (req, res) => {
  res.json({ works: true });
});

app.get('/ping', (req, res) => {
  res.json({ message: 'pong' });
});

app.get('/check', async (req, res) => {
  try {
    const labs = await FileManager.readJSON('./laboratories.json');
    res.json({ 
      success: true, 
      file: 'laboratories.json',
      count: labs.length,
      data: labs 
    });
  } catch (error) {
    res.json({ error: error.message });
  }
});

const labTypes = {
  name: 'string',
  department: 'string',
  capacity: 'number',
  isAvailable: 'boolean',
  equipment: 'array',
  lastMaintenance: 'date',
  location: 'string'
};

const experimentTypes = {
  title: 'string',
  researcher: 'string',
  durationMonths: 'number',
  isCompleted: 'boolean',
  samples: 'array',
  startDate: 'date',
  budget: 'number'
};

app.get('/laboratories', async (req, res) => {
  try {
    const labs = await FileManager.readJSON('./laboratories.json');
    res.json(labs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/laboratories/:id', async (req, res) => {
  try {
    const lab = await FileManager.findById('./laboratories.json', req.params.id);
    if (lab) {
      res.json(lab);
    } else {
      res.status(404).json({ error: 'Laboratory not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/laboratories', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(labTypes);
    
    const newLab = await FileManager.create('./laboratories.json', data);
    res.status(201).json(newLab);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/laboratories/:id', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(labTypes);
    
    const updated = await FileManager.update('./laboratories.json', req.params.id, data, true);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Laboratory not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/laboratories/:id', async (req, res) => {
  try {
    const updates = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(labTypes); 
    updates.patchCount = (updates.patchCount || 0) + 1;
    
    const updated = await FileManager.update('./laboratories.json', req.params.id, updates, false);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Laboratory not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/laboratories/:id', async (req, res) => {
  try {
    const deleted = await FileManager.delete('./laboratories.json', req.params.id);
    if (deleted) {
      res.json({ message: 'Laboratory deleted', data: deleted });
    } else {
      res.status(404).json({ error: 'Laboratory not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/experiments', async (req, res) => {
  try {
    const experiments = await FileManager.readJSON('./experiments.json');
    res.json(experiments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/experiments/:id', async (req, res) => {
  try {
    const experiment = await FileManager.findById('./experiments.json', req.params.id);
    if (experiment) {
      res.json(experiment);
    } else {
      res.status(404).json({ error: 'Experiment not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/experiments', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(experimentTypes);
    
    const newExperiment = await FileManager.create('./experiments.json', data);
    res.status(201).json(newExperiment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/experiments/:id', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(experimentTypes);
    
    const updated = await FileManager.update('./experiments.json', req.params.id, data, true);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Experiment not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/experiments/:id', async (req, res) => {
  try {
    const updates = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(experimentTypes);
    
    updates.patchCount = (updates.patchCount || 0) + 1;
    const updated = await FileManager.update('./experiments.json', req.params.id, updates, false);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Experiment not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/experiments/:id', async (req, res) => {
  try {
    const deleted = await FileManager.delete('./experiments.json', req.params.id);
    if (deleted) {
      res.json({ message: 'Experiment deleted', data: deleted });
    } else {
      res.status(404).json({ error: 'Experiment not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/philosophers', async (req, res) => {
  try {
    const philosophers = await FileManager.readJSON('./philosophers.json');
    res.json(philosophers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/philosophers/:id', async (req, res) => {
  try {
    const philosopher = await FileManager.findById('./philosophers.json', req.params.id);
    if (philosopher) {
      res.json(philosopher);
    } else {
      res.status(404).json({ error: 'Philosopher not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/philosophers', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes({
          name: 'string',
          school: 'string',
          yearsActive: 'number',
          isAncient: 'boolean',
          works: 'array',
          birthDate: 'date',
          influence: 'number'
        });
    
    const newPhilosopher = await FileManager.create('./philosophers.json', data);
    res.status(201).json(newPhilosopher);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/philosophers/:id', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes({
          name: 'string',
          school: 'string',
          yearsActive: 'number',
          isAncient: 'boolean',
          works: 'array',
          birthDate: 'date',
          influence: 'number'
        });
    
    const updated = await FileManager.update('./philosophers.json', req.params.id, data, true);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Philosopher not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/philosophers/:id', async (req, res) => {
  try {
    const updates = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes({
          name: 'string',
          school: 'string',
          yearsActive: 'number',
          isAncient: 'boolean',
          works: 'array',
          birthDate: 'date',
          influence: 'number'
        });
    
    updates.patchCount = (updates.patchCount || 0) + 1;
    const updated = await FileManager.update('./philosophers.json', req.params.id, updates, false);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Philosopher not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/philosophers/:id', async (req, res) => {
  try {
    const deleted = await FileManager.delete('./philosophers.json', req.params.id);
    if (deleted) {
      res.json({ message: 'Philosopher deleted', data: deleted });
    } else {
      res.status(404).json({ error: 'Philosopher not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/books', async (req, res) => {
  try {
    const books = await FileManager.readJSON('./books.json');
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/books/:id', async (req, res) => {
  try {
    const book = await FileManager.findById('./books.json', req.params.id);
    if (book) {
      res.json(book);
    } else {
      res.status(404).json({ error: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/books', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes({
          title: 'string',
          author: 'string',
          year: 'number',
          isTranslated: 'boolean',
          themes: 'array',
          publicationDate: 'date',
          pages: 'number'
        });
    
    const newBook = await FileManager.create('./books.json', data);
    res.status(201).json(newBook);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/books/:id', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes({
          title: 'string',
          author: 'string',
          year: 'number',
          isTranslated: 'boolean',
          themes: 'array',
          publicationDate: 'date',
          pages: 'number'
        });
    
    const updated = await FileManager.update('./books.json', req.params.id, data, true);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/books/:id', async (req, res) => {
  try {
    const updates = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes({
          title: 'string',
          author: 'string',
          year: 'number',
          isTranslated: 'boolean',
          themes: 'array',
          publicationDate: 'date',
          pages: 'number'
        });
    
    updates.patchCount = (updates.patchCount || 0) + 1;
    const updated = await FileManager.update('./books.json', req.params.id, updates, false);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/books/:id', async (req, res) => {
  try {
    const deleted = await FileManager.delete('./books.json', req.params.id);
    if (deleted) {
      res.json({ message: 'Book deleted', data: deleted });
    } else {
      res.status(404).json({ error: 'Book not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('GET    /test');
  console.log('GET    /ping');
  console.log('GET    /check');
  console.log('GET    /laboratories');
  console.log('GET    /laboratories/:id');
  console.log('POST   /laboratories');
  console.log('PUT    /laboratories/:id');
  console.log('PATCH  /laboratories/:id');
  console.log('DELETE /laboratories/:id');
  console.log('GET    /experiments');
  console.log('GET    /experiments/:id');
  console.log('POST   /experiments');
  console.log('PUT    /experiments/:id');
  console.log('PATCH  /experiments/:id');
  console.log('DELETE /experiments/:id');
  console.log('GET    /philosophers');
  console.log('GET    /philosophers/:id');
  console.log('POST   /philosophers');
  console.log('PUT    /philosophers/:id');
  console.log('PATCH  /philosophers/:id');
  console.log('DELETE /philosophers/:id');
  console.log('GET    /books');
  console.log('GET    /books/:id');
  console.log('POST   /books');
  console.log('PUT    /books/:id');
  console.log('PATCH  /books/:id');
  console.log('DELETE /books/:id');})
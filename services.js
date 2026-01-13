const fs = require('fs').promises;

class FileManager {
  static async readJSON(filename) {
    try {
      const data = await fs.readFile(filename, 'utf8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  static async writeJSON(filename, data) {
    await fs.writeFile(filename, JSON.stringify(data, null, 2), 'utf8');
  }

  static async findById(filename, id) {
    const items = await this.readJSON(filename);
    return items.find(item => item.id == id);
  }

  static async create(filename, item) {
    const items = await this.readJSON(filename);
    const newItem = {
      id: Date.now().toString(),
      ...item,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    items.push(newItem);
    await this.writeJSON(filename, items);
    return newItem;
  }

  static async update(filename, id, updates, fullReplace = false) {
    const items = await this.readJSON(filename);
    const index = items.findIndex(item => item.id == id);
    
    if (index === -1) return null;
    
    if (fullReplace) {
      items[index] = {
        id,
        ...updates,
        createdAt: items[index].createdAt || new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    } else {
      items[index] = {
        ...items[index],
        ...updates,
        updatedAt: new Date().toISOString()
      };
    }
    
    await this.writeJSON(filename, items);
    return items[index];
  }

  static async delete(filename, id) {
    const items = await this.readJSON(filename);
    const index = items.findIndex(item => item.id == id);
    
    if (index === -1) return null;
    
    const [deleted] = items.splice(index, 1);
    await this.writeJSON(filename, items);
    return deleted;
  }
}

class RandomGenerator {
  static randomString() {
    return Math.random().toString(36).substring(7);
  }

  static randomNumber() {
    return Math.floor(Math.random() * 1000);
  }

  static randomBoolean() {
    return Math.random() > 0.5;
  }

  static randomDate() {
    return new Date().toISOString();
  }

  static randomArray() {
    return [this.randomString(), this.randomString(), this.randomString()];
  }

  static generateByTypes(types) {
    const result = {};
    for (const [key, type] of Object.entries(types)) {
      switch (type) {
        case 'string': result[key] = this.randomString(); break;
        case 'number': result[key] = this.randomNumber(); break;
        case 'boolean': result[key] = this.randomBoolean(); break;
        case 'date': result[key] = this.randomDate(); break;
        case 'array': result[key] = this.randomArray(); break;
        default: result[key] = null;
      }
    }
    return result;
  }
}

module.exports = { FileManager, RandomGenerator };
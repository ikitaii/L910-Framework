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

const concertTypes = {
  eventId: 'string',
  title: 'string',
  date: 'date',
  time: 'string',
  durationMinutes: 'number',
  venue: 'string',
  performerId: 'string',
  status: 'string',
  ticketsAvailable: 'number',
  priceRange: 'object',
  ageRestriction: 'number',
  notes: 'array'
};

const artistTypes = {
  performerId: 'string',
  name: 'string',
  type: 'string',
  genre: 'string',
  upcomingShows: 'array',
  pastShows: 'array',
  schedule: 'array',
  contact: 'object'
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

app.get('/concerts', async (req, res) => {
  try {
    const concerts = await FileManager.readJSON('./concerts.json');
    res.json(concerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/concerts/:id', async (req, res) => {
  try {
    const concert = await FileManager.findById('./concerts.json', req.params.id);
    if (concert) {
      res.json(concert);
    } else {
      res.status(404).json({ error: 'Concert not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/concerts', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(concertTypes);
    
    const newConcert = await FileManager.create('./concerts.json', data);
    res.status(201).json(newConcert);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/concerts/:id', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(concertTypes);
    
    const updated = await FileManager.update('./concerts.json', req.params.id, data, true);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Concert not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.patch('/concerts/:id', async (req, res) => {
  try {
    const updates = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(concertTypes);
    
    updates.patchCount = (updates.patchCount || 0) + 1;
    const updated = await FileManager.update('./concerts.json', req.params.id, updates, false);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Concert not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/concerts/:id', async (req, res) => {
  try {
    const deleted = await FileManager.delete('./concerts.json', req.params.id);
    if (deleted) {
      res.json({ message: 'Concert deleted', data: deleted });
    } else {
      res.status(404).json({ error: 'Concert not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/concerts/date/:date', async (req, res) => {
  try {
    const concerts = await FileManager.readJSON('./concerts.json');
    const filtered = concerts.filter(item => item.date.startsWith(req.params.date));
    res.json(filtered);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/concerts/available', async (req, res) => {
  try {
    const concerts = await FileManager.readJSON('./concerts.json');
    const available = concerts.filter(item => item.ticketsAvailable > 0 && item.status !== 'распродано');
    res.json(available);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/concerts/:id/status', async (req, res) => {
  try {
    const concert = await FileManager.findById('./concerts.json', req.params.id);
    if (concert) {
      res.json({ 
        id: concert.id,
        status: concert.status,
        ticketsAvailable: concert.ticketsAvailable,
        date: concert.date
      });
    } else {
      res.status(404).json({ error: 'Concert not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/artists', async (req, res) => {
  try {
    const artists = await FileManager.readJSON('./artists.json');
    res.json(artists);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/artists/:id', async (req, res) => {
  try {
    const artist = await FileManager.findById('./artists.json', req.params.id);
    if (artist) {
      res.json(artist);
    } else {
      res.status(404).json({ error: 'Artist not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.post('/artists', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(artistTypes);
    
    const newArtist = await FileManager.create('./artists.json', data);
    res.status(201).json(newArtist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.put('/artists/:id', async (req, res) => {
  try {
    const data = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(artistTypes);
    
    const updated = await FileManager.update('./artists.json', req.params.id, data, true);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Artist not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.patch('/artists/:id', async (req, res) => {
  try {
    const updates = req.body && Object.keys(req.body).length > 0 
      ? req.body 
      : RandomGenerator.generateByTypes(artistTypes);
    updates.patchCount = (updates.patchCount || 0) + 1;
    const updated = await FileManager.update('./artists.json', req.params.id, updates, false);
    if (updated) {
      res.json(updated);
    } else {
      res.status(404).json({ error: 'Artist not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.delete('/artists/:id', async (req, res) => {
  try {
    const deleted = await FileManager.delete('./artists.json', req.params.id);
    if (deleted) {
      res.json({ message: 'Artist deleted', data: deleted });
    } else {
      res.status(404).json({ error: 'Artist not found' });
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
  console.log('GET    /concerts');
  console.log('GET    /concerts/:id');
  console.log('POST   /concerts');
  console.log('PUT    /concerts/:id');
  console.log('PATCH  /concerts/:id');
  console.log('DELETE /concerts/:id');
  console.log('GET    /concerts/date/:date');
  console.log('GET    /concerts/available');
  console.log('GET    /concerts/:id/status');
  console.log('GET    /artists');
  console.log('GET    /artists/:id');
  console.log('POST   /artists');
  console.log('PUT    /artists/:id');
  console.log('PATCH  /artists/:id');
  console.log('DELETE /artists/:id');
});
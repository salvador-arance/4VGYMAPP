const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toLocaleTimeString()}  ${req.method} ${req.originalUrl}`);
  next();
});

app.use('/activity-types', require('./routes/activity-types'));
app.use('/monitors', require('./routes/monitors'));
app.use('/activities', require('./routes/activities'));

app.get('/', (req, res) => {
  res.send('Mock API de 4VGYM funcionando');
});

app.use((req, res) => {
  res.status(404).json({ code: 404, description: `Route ${req.method} ${req.originalUrl} not found` });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ code: 2, description: 'The body is not valid JSON' });
  }
  console.error(err);
  res.status(500).json({ code: 500, description: 'Unexpected error in the mock API' });
});

app.listen(PORT, () => {
  console.log(`Mock API 4VGYM levantada en http://localhost:${PORT}`);
});

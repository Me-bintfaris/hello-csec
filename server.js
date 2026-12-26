const express = require('express');
const studentRoutes = require('./routes/students');
const app = express();
const PORT = 4000;
app.use(express.json());
app.use('/students', studentRoutes);
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

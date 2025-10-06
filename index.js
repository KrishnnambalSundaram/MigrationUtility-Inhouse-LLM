const express = require('express');
const app = express();
const PORT = process.env.PORT || 8000;

const uploadRoutes = require('./routes/uploads');

app.use('/api', uploadRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'Working!!!' });
});

app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
const express = require('express');
const cors = require('cors');
const queryRouter = require('./routes/query');
const solutionRouter = require('./routes/solution');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/query', queryRouter);
app.use('/api/solution', solutionRouter);

app.listen(PORT, () => {
  console.log(`Backend API running on port ${PORT}`);
});

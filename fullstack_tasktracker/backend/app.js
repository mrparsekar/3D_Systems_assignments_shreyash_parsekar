const express = require('express');
const cors = require('cors');
require('dotenv').config();

const tasksRouter = require('./routes/tasks');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/tasks', tasksRouter);

app.get('/', (req, res) => res.send('Task Tracker API running'));

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT | 3000;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('PLANT TRACKER SERVER IS RUNNING')
})

app.listen(port, () => {
  console.log(`PLANT TRACKER app listening on port ${port}`)
})

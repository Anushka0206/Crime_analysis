const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/crimes',      require('./routes/crimes'));
app.use('/api/officers',    require('./routes/officers'));
app.use('/api/suspects',    require('./routes/suspects'));
app.use('/api/victims',     require('./routes/victims'));
app.use('/api/witnesses',   require('./routes/witnesses'));
app.use('/api/locations',   require('./routes/locations'));
app.use('/api/categories',  require('./routes/categories'));
app.use('/api/stations',    require('./routes/stations'));
app.use('/api/laws',        require('./routes/laws'));
app.use('/api/assignments', require('./routes/assignments'));


app.get('/', (req, res) => {
  res.send('Server is running');
});

app.listen(3000, () => console.log('🚔 Crime DB API running on http://localhost:3000'));
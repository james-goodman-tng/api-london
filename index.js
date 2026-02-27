const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

app.get('/time', (req, res) => {
  const now = new Date();
  const londonTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).format(now);
  
  const londonDate = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(now);

  res.json({
    timezone: 'Europe/London',
    city: 'London',
    time: londonTime,
    date: londonDate,
    timestamp: now.toISOString()
  });
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', service: 'api-london' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`London API running on port ${PORT}`);
});
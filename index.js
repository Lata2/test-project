import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_, res) => {
  res.json({
    success: true,
    status: 'OK'
  });
});

app.get('/', (_, res) => {
  res.send('Hello, World!');
});

app.post('/data', (req, res) => {
  res.json({
    success: true,
    data: req.body
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
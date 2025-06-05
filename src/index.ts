import express from 'express';

export const app = express();
const PORT = 3000;

app.get('/', (_, res) => {
  res.send('Test');
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

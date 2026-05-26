import express from 'express';
import cors from 'cors';
import pokemonRouter from './routes/pokemon';

const app = express();
const PORT = process.env.PORT ?? 3001;

app.use(cors());
app.use(express.json());

app.use('/api/pokemon', pokemonRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

import express from 'express';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  dateStrings: true,
  allowPublicKeyRetrieval: true,
});

const app = express();
app.use(express.json());

app.get('/api/tasks', async (req, res) => {
 const [rows] = await pool.query('SELECT * from tasks order by date');
  res.json(rows);});

app.post('/api/tasks', async (req, res) => {
 const { title, date } = req.body ?? {};

  if (!title || !date) {
    return res.sendStatus(400);
  }

  const [result] = await pool.execute(
  'INSERT INTO tasks (title, date) VALUES (?, ?)',
  [title, date]); 

  res.status(201).json({ id: result.insertId, title, date, status: 'todo' });});

app.patch('/api/tasks/:id', async (req, res) => {
  const { status, date } = req.body ?? {};

  if (status === undefined && date === undefined) {
    return res.sendStatus(400);
  }

  if (status !== undefined && !['todo', 'done', 'postponed'].includes(status)) {
    return res.sendStatus(400);
  }

  if (date !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.sendStatus(400);
  }

  const [result] = await pool.execute(
    'UPDATE tasks SET status = COALESCE(?, status), date = COALESCE(?, date) WHERE id = ?',
    [status ?? null, date ?? null, req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.sendStatus(404);
  }

  res.sendStatus(204);
})

;
app.delete('/api/tasks/:id', async (req, res) => {
  const [result] = await pool.execute(
    'DELETE FROM tasks WHERE id = ?',
    [req.params.id]
  );

  if (result.affectedRows === 0) {
    return res.sendStatus(404);
  }

  res.sendStatus(204);
});
app.listen(3000, () => console.log('API listening on port 3000'));

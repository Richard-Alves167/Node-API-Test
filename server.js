import express from 'express';

const app = express();

let users = [];

app.post('/usuarios', (req, res) => {
    users.push(req.body);

    res.status(201).json({ message: 'Usuario adicionado com sucesso!' });
});

app.get('/usuarios', (req, res) => {
  res.status(200).json(users);
});

app.listen(3000);
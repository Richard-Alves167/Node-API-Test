import express from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const app = express();

app.post('/usuarios', async (req, res) => {

    await prisma.user.create({
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    });
    res.status(201).json({ message: 'Usuario adicionado com sucesso!' });

});

app.get('/usuarios', async (req, res) => {
    let users = [];

    if (req.query) {
        await prisma.user.findMany({
            where: {
                name: req.query.name,
            }
        });
    } else {
        users = await prisma.user.findMany();
    }
    res.status(200).json(users);

});

app.put('/usuarios/:id', async (req, res) => {

    await prisma.user.update({
        where: {
            id: req.body.id
        },
        data: {
            name: req.body.name,
            email: req.body.email,
            age: req.body.age
        }
    });
    res.status(201).json({ message: 'Usuario atualizado com sucesso!' });

});

app.delete('/usuarios/:id', async (req, res) => {
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    });
    res.status(200).json({ message: 'Usuario removido com sucesso!' });
});

app.listen(3000);
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const Pokemon = require('./models/Pokemon');

const app = express();
const PORT = 3000;

mongoose.connect('mongodb://localhost:27017/pokemon', { useNewUrlParser: true, useUnifiedTopology: true });

app.use(bodyParser.json());
app.use(express.static('public'));
app.use(cors());

// Menyimpan Pokémon
app.post('/catch', async (req, res) => {
    const { id, name, image } = req.body;
    const newPokemon = new Pokemon({ id, name, image });
    await newPokemon.save();
    res.status(201).send('Pokemon saved');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

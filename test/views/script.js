const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect('YOUR_MONGODB_CONNECTION_STRING', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.log(err));

// Define a Pokémon schema
const pokemonSchema = new mongoose.Schema({
    name: String,
    number: Number,
    imageUrl: String
});
const Pokemon = mongoose.model('Pokemon', pokemonSchema);

// Route to get all Pokémon
app.get('/api/pokemon', async (req, res) => {
    const pokemons = await Pokemon.find();
    res.json(pokemons);
});

// Route to add a Pokémon
app.post('/api/pokemon', async (req, res) => {
    const newPokemon = new Pokemon(req.body);
    await newPokemon.save();
    res.status(201).json(newPokemon);
});

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

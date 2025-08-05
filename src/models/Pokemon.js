    const mongoose = require('mongoose');

const PokemonSchema = new mongoose.Schema({
    id: String,
    name: String,
    image: String,
});

module.exports = mongoose.model('Pokemon', PokemonSchema);

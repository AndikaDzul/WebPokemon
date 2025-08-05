import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Pokemon, PokemonDocument } from './pokemon.model';
import axios from 'axios';

@Injectable()
export class PokemonService {
        constructor(
    @InjectModel(Pokemon.name)
      private readonly pokemonModel: Model<PokemonDocument>,
  ) {}

  // A  mbil semua pokemon dari database
        async getAllPokemons(): Promise<Pokemon[]> {
    return this.pokemonModel.find().exec();
  }

  //       amabiil detail pokemon berdasarkan ID
       async getPokemonDetails(id: string): Promise<Pokemon | null> {
    return this.pokemonModel.findById(id).exec();
  }

  //       Menangap pokemon dari API ke dtbse
  async catchPokemon(name: string): Promise<Pokemon> {
    const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${name.toLowerCase()}`);

    const newPokemon = new this.pokemonModel({
      name: response.data.name,
      image: response.data.sprites.other['official-artwork'].front_default, // <- simpan gambar
      details: {
        height: response.data.height,
        weight: response.data.weight,
        types: response.data.types.map((t) => t.type.name),
        abilities: response.data.abilities.map((a) => a.ability.name),
        baseStats: {
          hp: response.data.stats.find(s => s.stat.name === 'hp')?.base_stat,
          attack: response.data.stats.find(s => s.stat.name === 'attack')?.base_stat,
          defense: response.data.stats.find(s => s.stat.name === 'defense')?.base_stat,
          specialAttack: response.data.stats.find(s => s.stat.name === 'special-attack')?.base_stat,
          specialDefense: response.data.stats.find(s => s.stat.name === 'special-defense')?.base_stat,
          speed: response.data.stats.find(s => s.stat.name === 'speed')?.base_stat,
        },
      },
    });

    return newPokemon.save();
  }

// melepaskan dan hapus pokemon denggn id
  async releasePokemon(id: string): Promise<Pokemon | null> {
    const result = await this.pokemonModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Pokemon dengan ID ${id} tidak ditemukan`);
    }
    return result;
  }
}

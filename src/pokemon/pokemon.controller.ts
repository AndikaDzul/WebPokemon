// src/pokemon/pokemon.controller.ts
import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  NotFoundException,
  Render,
} from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { Pokemon } from './pokemon.model';

@Controller('pokemon')
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

   
  @Get('view')
  @Render('pokemon-list') 
  async getAllView() {
    const pokemons = await this.pokemonService.getAllPokemons();
    return { pokemons };
  }

  
  @Get('view/:id')
  @Render('pokemon-detail') 
  async getDetailView(@Param('id') id: string) {
    const pokemon = await this.pokemonService.getPokemonDetails(id);
    if (!pokemon) {
      throw new NotFoundException('Pokemon tidak ditemukan');
    }
    return { pokemon };
  }

  //  GET UNTK POKMON
  @Get()
  getAllPokemons(): Promise<Pokemon[]> {
    return this.pokemonService.getAllPokemons();
  }

  //  GEET DTAIL POKEMON
  @Get(':id')
  async getPokemonDetails(@Param('id') id: string): Promise<Pokemon> {
    const pokemon = await this.pokemonService.getPokemonDetails(id);
    if (!pokemon) {
      throw new NotFoundException(`Pokemon with ID ${id} not found`);
    }
    return pokemon;
  }

  //  post menangkap pokemon
  @Post('catch')
  catchPokemon(@Body('name') name: string): Promise<Pokemon> {
    return this.pokemonService.catchPokemon(name);
  }

  //  Melepaskan pokemon berdasarkan idddddddd
  @Delete('release/:id')
  async releasePokemon(@Param('id') id: string): Promise<Pokemon> {
    const pokemon = await this.pokemonService.releasePokemon(id);
    if (!pokemon) {
      throw new NotFoundException(`Pokemon with ID ${id} not found`);
    }
    return pokemon;
  }
}

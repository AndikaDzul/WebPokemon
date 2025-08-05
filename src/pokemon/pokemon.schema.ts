// src/pokemon/pokemon.model.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PokemonDocument = Pokemon & Document;

@Schema()
export class Pokemon {
  @Prop({ required: true })
  name: string;

  @Prop({ type: Object }) 
  details: any; 
}

export const PokemonSchema = SchemaFactory.createForClass(Pokemon);

// src/app.module.ts

import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PokemonModule } from './pokemon/pokemon.module'; // Pastikan path ini benar

@Module({
  imports: [
    // bca env
    ConfigModule.forRoot({ isGlobal: true }),

    // 2. Koenksi monggoDB
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGODB_URI'), // 
        dbName: 'pokedex',                      // 
      }),
    }),

    // 3. Import PokemonModule
    PokemonModule,
  ],
})
export class AppModule {}

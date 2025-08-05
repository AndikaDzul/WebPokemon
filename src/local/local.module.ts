import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { LocalSchema } from './local.schema'; // ganti sesuai skema kamu

@Module({
  imports: [
    MongooseModule.forFeature(
      [{ name: 'LocalData', schema: LocalSchema }],
      'localConnection', // nama koneksi harus cocok
    ),
  ],
})
export class LocalModule {}

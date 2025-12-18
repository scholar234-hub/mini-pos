import { DataSource } from 'typeorm'
import { DailyPrice, Material, Material_Category } from '../entities/material'

export const createDataSource = (databasePath: string): DataSource =>
  new DataSource({
    type: 'better-sqlite3',
    database: databasePath,
    synchronize: true,
    logging: false,
    entities: [Material, Material_Category , DailyPrice],
    migrations: [],
    subscribers: []
  })

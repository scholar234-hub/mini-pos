import { DataSource } from 'typeorm'
import { Material } from '../entities/material'
import { Material_Category } from '../entities/material_category'

export const createDataSource = (databasePath: string): DataSource =>
  new DataSource({
    type: 'better-sqlite3',
    database: databasePath,
    synchronize: false,
    logging: false,
    entities: [Material, Material_Category],
    migrations: [],
    subscribers: []
  })

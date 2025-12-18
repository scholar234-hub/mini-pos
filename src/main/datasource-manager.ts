import { DataSource } from 'typeorm';

export let AppDataSource: DataSource;

export const setDataSource = (dataSource: DataSource) => {
  AppDataSource = dataSource;
}

export const getDataSource = (): DataSource => {
  if (!AppDataSource || !AppDataSource.isInitialized) {
    throw new Error('Data source not initialized');
  }
  return AppDataSource;
}

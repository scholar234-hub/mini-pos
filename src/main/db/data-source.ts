import { Sequelize } from 'sequelize'
import { initModels } from '../entities/material'

export let sequelize: Sequelize;

export const createSequelize = (databasePath: string): Sequelize => {
  const instance = new Sequelize({
    dialect: 'sqlite',
    storage: databasePath,
    logging: false,
  });

  initModels(instance);
  sequelize = instance;

  return instance;
}

export const setSequelize = (instance: Sequelize) => {
  sequelize = instance;
}

export const getSequelize = (): Sequelize => {
  if (!sequelize) {
    throw new Error('Sequelize not initialized');
  }
  return sequelize;
}

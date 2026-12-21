import { DataTypes } from 'sequelize';
import { type Migration } from '../utils/db.ts';
// .ts instead of .js to accommodate Vitest

import { EQUIPMENT_MAXIMUM_WEIGHT_TYPES } from '@strength-inventory/schemas';

const up: Migration = async ({ context: queryInterface }) => {
  await queryInterface.changeColumn('equipment', 'maximum_weight_type', {
    type: DataTypes.ENUM(...EQUIPMENT_MAXIMUM_WEIGHT_TYPES),
    defaultValue: 'load',
    validate: {
      isIn: [EQUIPMENT_MAXIMUM_WEIGHT_TYPES]
    }
  });
};

const down: Migration = async ({ context: queryInterface }) => {
  await queryInterface.changeColumn('equipment', 'maximum_weight_type', {
    type: DataTypes.ENUM(...EQUIPMENT_MAXIMUM_WEIGHT_TYPES),
    validate: {
      isIn: [EQUIPMENT_MAXIMUM_WEIGHT_TYPES]
    }
  });
};

export { up, down };

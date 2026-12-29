import { type Migration } from '../utils/db.ts';
// .ts instead of .js to accommodate Vitest

const up: Migration = async ({ context: queryInterface }) => {
  await queryInterface.renameColumn(
    'gyms',
    'equipment_visible',
    'facilities_visible'
  );
};

const down: Migration = async ({ context: queryInterface }) => {
  await queryInterface.renameColumn(
    'gyms',
    'facilities_visible',
    'equipment_visible'
  );
};

export { up, down };

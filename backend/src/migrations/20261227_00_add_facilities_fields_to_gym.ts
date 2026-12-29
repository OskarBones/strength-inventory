import { DataTypes } from 'sequelize';
import { type Migration } from '../utils/db.ts';
// .ts instead of .js to accommodate Vitest

const up: Migration = async ({ context: queryInterface }) => {
  await queryInterface.addColumn('gyms', 'squat_positions', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET squat_positions = 0"
  );

  await queryInterface.changeColumn('gyms', 'squat_positions', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'bench_presses', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET bench_presses = 0"
  );

  await queryInterface.changeColumn('gyms', 'bench_presses', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'smiths', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET smiths = 0"
  );

  await queryInterface.changeColumn('gyms', 'smiths', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'trap_bars', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET trap_bars = 0"
  );

  await queryInterface.changeColumn('gyms', 'trap_bars', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'strength_machines', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET strength_machines = 0"
  );

  await queryInterface.changeColumn('gyms', 'strength_machines', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'adjustable_cable_stations', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET adjustable_cable_stations = 0"
  );

  await queryInterface.changeColumn('gyms', 'adjustable_cable_stations', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'fixed_cable_stations', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET fixed_cable_stations = 0"
  );

  await queryInterface.changeColumn('gyms', 'fixed_cable_stations', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'very_light_plates', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET very_light_plates = 'f'"
  );

  await queryInterface.changeColumn('gyms', 'very_light_plates', {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  });

  await queryInterface.addColumn('gyms', 'cardio_machines', {
    type: DataTypes.INTEGER,
    defaultValue: 0
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET cardio_machines = 0"
  );

  await queryInterface.changeColumn('gyms', 'cardio_machines', {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  });

  await queryInterface.addColumn('gyms', 'group_classes', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET group_classes = 'f'"
  );

  await queryInterface.changeColumn('gyms', 'group_classes', {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  });

  await queryInterface.addColumn('gyms', 'built_in_locks_in_lockers', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET built_in_locks_in_lockers = 'f'"
  );

  await queryInterface.changeColumn('gyms', 'built_in_locks_in_lockers', {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  });

  await queryInterface.addColumn('gyms', 'coffee', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET coffee = 'f'"
  );

  await queryInterface.changeColumn('gyms', 'coffee', {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  });

  await queryInterface.addColumn('gyms', 'snacks', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET snacks = 'f'"
  );

  await queryInterface.changeColumn('gyms', 'snacks', {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  });

  await queryInterface.addColumn('gyms', 'massage_chair', {
    type: DataTypes.BOOLEAN,
    defaultValue: false
  });

  await queryInterface.sequelize.query(
    // eslint-disable-next-line @stylistic/quotes
    "UPDATE gyms SET massage_chair = 'f'"
  );

  await queryInterface.changeColumn('gyms', 'massage_chair', {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  });
};

const down: Migration = async ({ context: queryInterface }) => {
  await queryInterface.removeColumn('gyms', 'squat_positions');
  await queryInterface.removeColumn('gyms', 'bench_presses');
  await queryInterface.removeColumn('gyms', 'smiths');
  await queryInterface.removeColumn('gyms', 'trap_bars');
  await queryInterface.removeColumn('gyms', 'strength_machines');
  await queryInterface.removeColumn('gyms', 'adjustable_cable_stations');
  await queryInterface.removeColumn('gyms', 'fixed_cable_stations');
  await queryInterface.removeColumn('gyms', 'very_light_plates');
  await queryInterface.removeColumn('gyms', 'cardio_machines');
  await queryInterface.removeColumn('gyms', 'group_classes');
  await queryInterface.removeColumn('gyms', 'built_in_locks_in_lockers');
  await queryInterface.removeColumn('gyms', 'coffee');
  await queryInterface.removeColumn('gyms', 'snacks');
  await queryInterface.removeColumn('gyms', 'massage_chair');
};

export { up, down };

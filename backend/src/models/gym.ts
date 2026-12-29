/* eslint-disable @stylistic/lines-between-class-members */
import {
  type BelongsToManyAddAssociationMixin,
  type BelongsToManyGetAssociationsMixin,
  type BelongsToManyRemoveAssociationMixin,
  type CreationOptional,
  DataTypes,
  type InferAttributes,
  type InferCreationAttributes,
  Model
} from 'sequelize';

import { adjustUserRole } from '../utils/middleware.ts';

import {
  COUNTRY_MAX_LEN,
  GYM_LOCATION_MAX_LEN,
  type Hours,
  type HoursExceptions,
  LOCATION_MAX_LEN,
  STREET_NO_MAX_LEN,
  STRING_DEFAULT_LEN
} from '@strength-inventory/schemas';

import { sequelize } from '../utils/db.js';

import { Equipment, Membership, User } from './index.ts';

class Gym extends Model<InferAttributes<Gym>, InferCreationAttributes<Gym>> {
  declare id: CreationOptional<string>;
  declare visible: CreationOptional<boolean>;
  declare name: string;
  declare chain: string | null;
  declare street: string;
  declare streetNumber: string;
  declare district: string;
  declare city: string;
  declare country: string;
  declare latitude: number;
  declare longitude: number;
  declare squatPositions: CreationOptional<number>;
  declare benchPresses: CreationOptional<number>;
  declare smiths: CreationOptional<number>;
  declare trapBars: CreationOptional<number>;
  declare strengthMachines: CreationOptional<number>;
  declare adjustableCableStations: CreationOptional<number>;
  declare fixedCableStations: CreationOptional<number>;
  declare veryLightPlates: CreationOptional<boolean>;
  declare cardioMachines: CreationOptional<number>;
  declare groupClasses: CreationOptional<boolean>;
  declare builtInLocksInLockers: CreationOptional<boolean>;
  declare coffee: CreationOptional<boolean>;
  declare snacks: CreationOptional<boolean>;
  declare massageChair: CreationOptional<boolean>;
  declare openingHoursEveryone: CreationOptional<Hours>;
  declare openingHoursMembers: CreationOptional<Hours>;
  declare openingHoursExceptions: CreationOptional<HoursExceptions>;
  declare url: string | null;
  declare location: string;
  declare facilitiesVisible: CreationOptional<boolean>;
  declare membershipsVisible: CreationOptional<boolean>;
  declare openingHoursVisible: CreationOptional<boolean>;
  declare notes: string | null;
  declare createdAt: CreationOptional<Date>;
  declare updatedAt: CreationOptional<Date>;

  declare getManagers: BelongsToManyGetAssociationsMixin<User>;
  declare getMemberships: BelongsToManyGetAssociationsMixin<Membership>;
  declare addMembership: BelongsToManyAddAssociationMixin<Membership, string>;
  declare removeMembership:
    BelongsToManyRemoveAssociationMixin<Membership, string>;
  declare getEquipment: BelongsToManyGetAssociationsMixin<Equipment>;
  declare addEquipment: BelongsToManyAddAssociationMixin<Equipment, string>;
  declare removeEquipment:
    BelongsToManyRemoveAssociationMixin<Equipment, string>;
}

Gym.init({
  id: {
    type: DataTypes.UUID,  // CHAR(36) for MySQL
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
    validate: {
      isUUID: 4
    }
  },
  visible: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [1, STRING_DEFAULT_LEN]
    }
  },
  chain: {
    type: DataTypes.STRING,
    validate: {
      len: [1, STRING_DEFAULT_LEN]
    }
  },
  street: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [1, LOCATION_MAX_LEN]
    }
  },
  streetNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [1, STREET_NO_MAX_LEN]
    }
  },
  district: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [1, LOCATION_MAX_LEN]
    }
  },
  city: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [1, LOCATION_MAX_LEN]
    }
  },
  country: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [1, COUNTRY_MAX_LEN]
    }
  },
  latitude: {
    type: DataTypes.DECIMAL(8, 5),
    allowNull: false,
    validate: {
      max: 90,
      min: -90
    }
  },
  longitude: {
    type: DataTypes.DECIMAL(8, 5),
    allowNull: false,
    validate: {
      max: 180,
      min: -180
    }
  },
  squatPositions: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  benchPresses: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  smiths: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  trapBars: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  strengthMachines: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  adjustableCableStations: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  fixedCableStations: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  veryLightPlates: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  cardioMachines: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0
    }
  },
  groupClasses: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  builtInLocksInLockers: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  coffee: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  snacks: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  massageChair: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  openingHoursEveryone: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: {
      MO: [null, null],
      TU: [null, null],
      WE: [null, null],
      TH: [null, null],
      FR: [null, null],
      SA: [null, null],
      SU: [null, null]
    }
  },
  openingHoursMembers: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: {
      MO: [null, null],
      TU: [null, null],
      WE: [null, null],
      TH: [null, null],
      FR: [null, null],
      SA: [null, null],
      SU: [null, null]
    }
  },
  openingHoursExceptions: {
    type: DataTypes.JSON,
    allowNull: false,
    defaultValue: { data: [] }
  },
  url: {
    type: DataTypes.STRING,
    validate: {
      isUrl: true,
      len: [1, STRING_DEFAULT_LEN]
    }
  },
  location: {
    type: DataTypes.STRING(GYM_LOCATION_MAX_LEN),
    allowNull: false,
    validate: {
      isUrl: true,
      len: [1, GYM_LOCATION_MAX_LEN]
    }
  },
  facilitiesVisible: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  membershipsVisible: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  openingHoursVisible: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false
  },
  notes: {
    type: DataTypes.STRING,
    validate: {
      len: [1, STRING_DEFAULT_LEN]
    }
  },
  createdAt: DataTypes.DATE,  // automatically managed by Sequelize
  updatedAt: DataTypes.DATE  // automatically managed by Sequelize
}, {
  hooks: {
    beforeDestroy: async (gym) => {  // Turn gym-less managers into gym-goers.
      const managers = await gym.getManagers();
      for (const manager of managers) {
        await adjustUserRole(
          manager.id,
          1  // emptyLength = 1 because this is run before .destroy()
        );
      }
    }
  },
  sequelize,
  underscored: true,
  modelName: 'gym'
});

export default Gym;

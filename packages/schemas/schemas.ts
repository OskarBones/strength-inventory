import 'zod/compile';
import { z } from 'zod';

/* NOTE ABOUT STRINGS
z.string().min(1) = emptry strings not accepted
z.string() = empty strings accepted */


// shared utils

export const VERSION = '1.9.0';

export const STRING_DEFAULT_LEN = 255;

const TimeSchema = z.tuple([
  z.iso.time().nullable(),
  z.iso.time().nullable()
]).refine(([openTime, closeTime]) => {
  if (!openTime || !closeTime) return true;
  return openTime < closeTime;
}, { error: 'opening time must be earlier than closing time' })

export const HoursSchema = z.object({
  MO: TimeSchema,
  TU: TimeSchema,
  WE: TimeSchema,
  TH: TimeSchema,
  FR: TimeSchema,
  SA: TimeSchema,
  SU: TimeSchema
});
export type Hours = z.infer<typeof HoursSchema>;

export const COUNTRY_MAX_LEN = 40
const CountrySchema = z.string().min(1).max(COUNTRY_MAX_LEN)

export const LOCATION_MAX_LEN = 60
const SubLocationNameSchema = z.string().min(1).max(LOCATION_MAX_LEN)

export const LatitudeSchema = z.number().gte(-90).lte(90)
export const LongitudeSchema = z.number().gte(-180).lte(180)


// membership

export const CURRENCIES = ['DKK', 'EUR', 'ISK', 'NOK', 'SEK']

export const MEMBERSHIP_TIME_UNITS = ['year', 'month', 'week', 'day', 'hour']
export const MembershipTimeUnitEnum = z.enum(MEMBERSHIP_TIME_UNITS);
export type MembershipTimeUnit = z.infer<typeof MembershipTimeUnitEnum>;

export const MembershipAvailabilitySchema = z.object({
  Desk: z.boolean(),
  Web: z.boolean(),
  App: z.boolean(),
  Other: z.boolean()
})
export type MembershipAvailability = z.infer<typeof MembershipAvailabilitySchema>;

export const MembershipBaseSchema = z.object({
  id: z.uuidv4(),
  visible: z.boolean(),
  name: z.string().min(1),
  initiationFee: z.number().nullable(),
  membershipFee: z.number(),
  feeCurrency: z.enum(CURRENCIES),  // z.currencyCode() could be used in the future
  visits: z.int().positive().nullable(),
  validity: z.int().positive(),
  validityUnit: MembershipTimeUnitEnum,
  autoRenewal: z.boolean(),
  availability: MembershipAvailabilitySchema,
  url: z.url().max(STRING_DEFAULT_LEN).nullable(),
  notes: z.string().min(1).max(STRING_DEFAULT_LEN).nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

export const MembershipWithChainSchema = z.object({
  chain: z.string().min(1),
  country: z.string().min(1).max(COUNTRY_MAX_LEN)
})

const MembershipWithoutChainSchema = z.object({
  chain: z.null(),
  country: z.null()
})

const MembershipChainSchema = z.union([
  MembershipWithChainSchema, MembershipWithoutChainSchema
])

const MembershipWithCommitmentSchema = z.object({
  commitmentUnit: MembershipTimeUnitEnum,
  commitment: z.int().positive()
})

const MembershipWithoutCommitmentSchema = z.object({
  commitmentUnit: z.null(),
  commitment: z.null('select a commitment unit to add commitment')
})

const MembershipCommitmentSchema = z.discriminatedUnion('commitmentUnit', [
  MembershipWithCommitmentSchema, MembershipWithoutCommitmentSchema
])

const MembershipUnions = z.intersection(MembershipChainSchema, MembershipCommitmentSchema)

export const MembershipSchema = z.intersection(MembershipBaseSchema, MembershipUnions)
export type Membership = z.infer<typeof MembershipSchema>;

export const MembershipPostSchema = z.intersection(MembershipBaseSchema
  .omit({
    createdAt: true,
    updatedAt: true
  })
  .exactPartial({
    id: true,
    visible: true,
    initiationFee: true,
    visits: true,
    availability: true,
    url: true,
    notes: true
  }), MembershipUnions)
export type MembershipPost = z.infer<typeof MembershipPostSchema>

/* With the contents of .extend, the two union schemas
are disregarded at the schema level and
validation of the resulting object as a whole
is left on the shoulders of the ORM and DB.
This is done to facilitate PUT requests with
a freely selected set of fields. */
export const MembershipPutSchema = MembershipBaseSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
}).extend({
  chain: z.string().min(1).nullable(),
  country: z.string().min(1).max(COUNTRY_MAX_LEN).nullable(),
  commitmentUnit: MembershipTimeUnitEnum.nullable(),
  commitment: z.int().nullable()
}).exactPartial()
export type MembershipPut = z.infer<typeof MembershipPutSchema>


// gymmanagers

export const GymManagerSchema = z.object({
  id: z.uuidv4(),
  userId: z.uuidv4(),
  gymId: z.uuidv4(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});
export type GymManager = z.infer<typeof GymManagerSchema>;

export const GymManagerPostAndDeleteSchema = GymManagerSchema.pick({
  userId: true,
  gymId: true
});
export type GymManagerPostAndDelete = z.infer<typeof GymManagerPostAndDeleteSchema>;


// equipment

export const EQUIPMENT_WEIGHT_UNITS = ['kg', 'lbs']

export const EQUIPMENT_MAXIMUM_WEIGHT_TYPES = ['load', 'weight']

/* upon changing EQUIPMENT_CATEGORIES,
make sure to update customValidator() in models/equipment */
export const EQUIPMENT_CATEGORIES = ['accessoryOrTool', 'barOrPlate', 'cardio', 'freeWeight', 'handleAttachment', 'strengthMachine', 'system']

export const EquipmentCategoryEnum = z.enum(EQUIPMENT_CATEGORIES);
export type EquipmentCategory = z.infer<typeof EquipmentCategoryEnum>;

/* NOTE: the word 'plate' shall only be used in BARS_AND_PLATES
subcategories for loadable plates, because the frontend does
piece.subcategory.includes('plate') to identify them */

export const ACCESSORIES_AND_TOOLS = [
  'step platform',
  'plyo box',
  'lifting belt',
  'dip belt',
  'powerlifting mat',
  'squat ramp',
  'wearable strap / wrap / grip',
  'suspension strap',
  'hanging strap',
  'bar grip',
  'training stick',
  'exercise mat',
  'ab wheel',
  'ab mat',
  'resistance band/tube',
  'roller or arch',
  'inflated ball',
  'medicine ball',
  'yoga block',
  'jump rope',
  'balance trainer',
  'push-up grip pair',
  'hand gripper',
  'head harness',
  'sled strap',
  'boxing gloves',
  'gymnastics equipment',
  'other'
];
export const AccessoryOrToolCategorySchema = z.enum(ACCESSORIES_AND_TOOLS)
export type AccessoryOrToolCategory = z.infer<typeof AccessoryOrToolCategorySchema>

export const BARS_AND_PLATES = [
  '25 kg barbell',
  '20 kg barbell',
  '15 kg barbell',
  '10 kg barbell',
  'trap bar',
  'safety squat bar',
  'swiss bar',
  'other barbell',
  'EZ bar',
  'tricep bar',
  'strongman log',
  'barbell rowing handle',
  'deadlift jack',
  'barbell pad',
  'collar pair',
  'other',
  '50 kg plate',
  '40 kg plate',
  '25 kg plate',
  '20 kg plate',
  '15 kg plate',
  '10 kg plate',
  '5 kg plate',
  '2.5 kg plate',
  '2 kg plate',
  '1.5 kg plate',
  '1.25 kg plate',
  '1 kg plate',
  '0.5 kg plate',
  '0.25 kg plate'
];
export const BarOrPlateCategorySchema = z.enum(BARS_AND_PLATES)
export type BarOrPlateCategory = z.infer<typeof BarOrPlateCategorySchema>

export const CARDIO = [
  'stair climbing machine',
  'spin bike',
  'upright bike',
  'recumbent bike',
  'elliptical',
  'rower',
  'treadmill',
  'skiing machine',
  'stepper',
  'punching bag',
  'other'
];
export const CardioCategorySchema = z.enum(CARDIO)
export type CardioCategory = z.infer<typeof CardioCategorySchema>

export const FREE_WEIGHTS = [
  'dumbbell',
  'fixed barbell',
  'kettlebell',
  'sandbag',
  'other'
];
export const FreeWeightCategorySchema = z.enum(FREE_WEIGHTS)
export type FreeWeightCategory = z.infer<typeof FreeWeightCategorySchema>

export const HANDLE_ATTACHMENTS = [
  'stirrup handle',
  'rope',
  'rowing handle',
  'pulldown bar',
  'curved bar',
  'arms handle',
  'ab crunch handle',
  'arm strap',
  'ankle strap',
  'other'
];
export const HandleAttachmentCategorySchema = z.enum(HANDLE_ATTACHMENTS)
export type handleAttachmentCategory = z.infer<typeof HandleAttachmentCategorySchema>

export const STRENGTH_MACHINES = [
  'squat',
  'leg press',
  'glute machine',
  'leg extension + leg curl',
  'leg extension',
  'leg curl',
  'dip + pull-up',
  'dip',
  'pull-up',
  'row',
  'pulldown',
  'pullover',
  'rear delts machine + pec deck',
  'rear delts machine',
  'pec deck',
  'chest press',
  'shoulder press',
  'lateral raise',
  'tricep extension',
  'biceps curl',
  'abdominal crunch + back extension',
  'abdominal crunch',
  'back extension',
  'torso rotation',
  'calf machine',
  'forearm machine',
  'hip abduction + hip adduction',
  'hip abduction',
  'hip adduction',
  'weight stack add on',
  'other'
];
export const StrengthMachineCategorySchema = z.enum(STRENGTH_MACHINES)
export type StrengthMachineCategory = z.infer<typeof StrengthMachineCategorySchema>

export const SYSTEMS = [
  'rack or rig',
  'adjustable crossover cable station',
  'high/low crossover cable station',
  'high/low duplex cable station',
  'adjustable cable station',
  'high cable station',
  'low cable station',
  'smith machine',
  'split squat stand',
  'flat bench press',
  'incline bench press',
  'decline bench press',
  'shoulder press bench',
  'adjustable bench',
  'fixed bench',
  'incline biceps curl',
  'rowing cable station',
  'pulldown cable station',
  'seal row',
  'landmine',
  'dip station',
  'hip thrust pad',
  'back extension',
  'abs bench',
  'stall bars',
  'safety arm',
  'platform',
  'other'
];
export const SystemCategorySchema = z.enum(SYSTEMS)
export type SystemCategory = z.infer<typeof SystemCategorySchema>

const CategorySchema = z.enum(EQUIPMENT_CATEGORIES)
const SubcategorySchema = z.enum(ACCESSORIES_AND_TOOLS.concat(BARS_AND_PLATES, CARDIO, FREE_WEIGHTS, HANDLE_ATTACHMENTS, STRENGTH_MACHINES, SYSTEMS))

export const EquipmentWeightUnitEnum = z.enum(EQUIPMENT_WEIGHT_UNITS)
export type EquipmentWeightUnit = z.infer<typeof EquipmentWeightUnitEnum>;

export const EquipmentMaximumWeightTypeEnum = z.enum(EQUIPMENT_MAXIMUM_WEIGHT_TYPES)
export type EquipmentMaximumWeightType = z.infer<typeof EquipmentMaximumWeightTypeEnum>;

export const EquipmentBaseSchema = z.object({
  id: z.uuidv4(),
  visible: z.boolean(),
  name: z.string().min(1).max(STRING_DEFAULT_LEN),
  generic: z.boolean(),
  manufacturer: z.string().min(1).max(STRING_DEFAULT_LEN),
  code: z.string().min(1).max(STRING_DEFAULT_LEN),
  maximumWeightType: EquipmentMaximumWeightTypeEnum,
  outOfProduction: z.boolean(),
  url: z.url().max(STRING_DEFAULT_LEN).nullable(),
  notes: z.string().min(1).max(STRING_DEFAULT_LEN).nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

// global variable that corresponds to defined database limitations
export const MAX_WEIGHT: number = 999;

const SystemSchema = z.object({
  category: z.literal('system'),
  subcategory: SystemCategorySchema
})
const SystemPostSchema = z.object({
  category: z.literal('system'),
  subcategory: SystemCategorySchema.exactOptional()
})

const BarOrPlateSchema = z.object({
  category: z.literal('barOrPlate'),
  subcategory: BarOrPlateCategorySchema
})
const BarOrPlatePostSchema = z.object({
  category: z.literal('barOrPlate'),
  subcategory: BarOrPlateCategorySchema.exactOptional()
})

const FreeWeightSchema = z.object({
  category: z.literal('freeWeight'),
  subcategory: FreeWeightCategorySchema
})
const FreeWeightPostSchema = z.object({
  category: z.literal('freeWeight'),
  subcategory: FreeWeightCategorySchema.exactOptional()
})

const HandleAttachmentSchema = z.object({
  category: z.literal('handleAttachment'),
  subcategory: HandleAttachmentCategorySchema
})
const HandleAttachmentPostSchema = z.object({
  category: z.literal('handleAttachment'),
  subcategory: HandleAttachmentCategorySchema.exactOptional()
})

const StrengthMachineSchema = z.object({
  category: z.literal('strengthMachine'),
  subcategory: StrengthMachineCategorySchema
})
const StrengthMachinePostSchema = z.object({
  category: z.literal('strengthMachine'),
  subcategory: StrengthMachineCategorySchema.exactOptional()
})

const AccessoryOrToolSchema = z.object({
  category: z.literal('accessoryOrTool'),
  subcategory: AccessoryOrToolCategorySchema
})
const AccessoryOrToolPostSchema = z.object({
  category: z.literal('accessoryOrTool'),
  subcategory: AccessoryOrToolCategorySchema.exactOptional()
})

const CardioSchema = z.object({
  category: z.literal('cardio'),
  subcategory: CardioCategorySchema
})
const CardioPostSchema = z.object({
  category: z.literal('cardio'),
  subcategory: CardioCategorySchema.exactOptional()
})

export const EquipmentCategorySchema = z.discriminatedUnion('category', [
  SystemSchema,
  BarOrPlateSchema,
  FreeWeightSchema,
  HandleAttachmentSchema,
  StrengthMachineSchema,
  AccessoryOrToolSchema,
  CardioSchema
])
export const EquipmentCategoryPostSchema = z.discriminatedUnion('category', [
  SystemPostSchema,
  BarOrPlatePostSchema,
  FreeWeightPostSchema,
  HandleAttachmentPostSchema,
  StrengthMachinePostSchema,
  AccessoryOrToolPostSchema,
  CardioPostSchema
])

export const WeightSchema = z.number().positive().lte(MAX_WEIGHT)

export const EquipmentWithWeightsSchema = z
.object({
  weightUnit: EquipmentWeightUnitEnum,
  weight: WeightSchema.nullable(),
  startingWeight: WeightSchema.nullable(),
  availableWeights: z.array(WeightSchema),
  maximumWeight: WeightSchema.nullable(),
})
.refine((data) => {
  if (data.startingWeight && data.maximumWeight) {
    return data.startingWeight < data.maximumWeight
  } else {
    return true;
  }
}, { error: 'starting weight cannot be more than maximum weight' })
.refine((data) => {
  if (data.availableWeights.length > 0 && data.startingWeight) {
    return Math.min(...data.availableWeights) === data.startingWeight
  } else {
    return true
  }
}, { error: 'smallest available weight must equal starting weight' })
.refine((data) => {
  if (data.availableWeights.length > 0 && data.maximumWeight) {
    return Math.max(...data.availableWeights) === data.maximumWeight
  } else {
    return true
  }
}, { error: 'highest available weight must equal maximum weight' })

export const EquipmentWithoutWeightsSchema = z.object({
  weightUnit: z.null(),
  weight: z.null('select a weight unit to use weights'),
  startingWeight: z.null('select a weight unit to use weights'),
  availableWeights: z.array(z.number()).length(0, 'select a weight unit to use weights'),
  maximumWeight: z.null('select a weight unit to use weights')
})

const EquipmentWeightsSchema = z.discriminatedUnion('weightUnit', [
  EquipmentWithWeightsSchema, EquipmentWithoutWeightsSchema
])

const EquipmentUnions = z.intersection(EquipmentCategorySchema, EquipmentWeightsSchema)
const EquipmentPostUnions = z.intersection(EquipmentCategoryPostSchema, EquipmentWeightsSchema)

export const EquipmentSchema = z.intersection(EquipmentBaseSchema, EquipmentUnions)
export type Equipment = z.infer<typeof EquipmentSchema>;

export const EquipmentBasePostSchema = EquipmentBaseSchema
  .omit({
    createdAt: true,
    updatedAt: true
  })
  .exactPartial({
    id: true,
    visible: true,
    maximumWeightType: true,
    url: true,
    notes: true
  })

export const EquipmentPostSchema = z.intersection(EquipmentBasePostSchema, EquipmentPostUnions)
export type EquipmentPost = z.infer<typeof EquipmentPostSchema>

/* .extend() disregards the two union schemas of Equipment.
Consequentially, the complete validation of the resulting object
is left on the shoulders of the ORM and DB.
This is done so that .exactPartial() can facilitate PUT requests
with an arbitrary set of fields. */
export const EquipmentPutSchema = EquipmentBaseSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
}).extend({
  category: CategorySchema,
  subcategory: SubcategorySchema,
  weightUnit: EquipmentWeightUnitEnum.nullable(),
  weight: WeightSchema.nullable(),
  startingWeight: WeightSchema.nullable(),
  availableWeights: z.array(WeightSchema),
  maximumWeight: WeightSchema.nullable()
}).exactPartial()
export type EquipmentPut = z.infer<typeof EquipmentPutSchema>


// gymequipment

export const GymEquipmentSchema = z.object({
  id: z.uuidv4(),
  gymId: z.uuidv4(),
  equipmentId: z.uuidv4(),
  count: z.int().min(1),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});
export type GymEquipment = z.infer<typeof GymEquipmentSchema>;

export const GymEquipmentPostSchema = GymEquipmentSchema.pick({
  equipmentId: true
}).extend({
  count: z.int().min(1).optional()
});
export type GymEquipmentPost = z.infer<typeof GymEquipmentPostSchema>;

export const GymEquipmentDeleteSchema = GymEquipmentSchema.pick({
  equipmentId: true
})
export type GymEquipmentDelete = z.infer<typeof GymEquipmentDeleteSchema>;


// gymmemberships

export const GymMembershipSchema = z.object({
  id: z.uuidv4(),
  gymId: z.uuidv4(),
  membershipId: z.uuidv4(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});
export type GymMembership = z.infer<typeof GymMembershipSchema>;

export const GymMembershipPostAndDeleteSchema = GymMembershipSchema.pick({
  membershipId: true
});
export type GymMembershipPostAndDelete = z.infer<typeof GymMembershipPostAndDeleteSchema>;


// gym

export const OpeningHoursExceptionSchema = z.object({
  id: z.uuidv4(),
  /* Frontend's gym form handles deleting old exceptions upon opening the form.
  Since old exceptions can, in theory, be as old as the website itself,
  Zod only enforces date to be any date to avoid having
  separate schemas for GET and POST/PUT requests only for exceptions. */
  date: z.coerce.date(),
  hours: TimeSchema,
  reason: z.string().min(1),
  concerns: z.enum(['everyone', 'non-members', 'members'])
})
export type OpeningHoursException = z.infer<typeof OpeningHoursExceptionSchema>;

export const HoursExceptionsSchema = z.object({
    data: z.array(OpeningHoursExceptionSchema)
  })
export type HoursExceptions = z.infer<typeof HoursExceptionsSchema>;

export const STREET_NO_MAX_LEN = 20
export const GYM_LOCATION_MAX_LEN = 510
export const GymSchema = z.object({
  id: z.uuidv4(),
  visible: z.boolean(),
  name: z.string().min(1).max(STRING_DEFAULT_LEN),
  chain: z.string().min(1).max(STRING_DEFAULT_LEN).nullable(),
  street: SubLocationNameSchema,
  streetNumber: z.string().min(1).max(STREET_NO_MAX_LEN),
  district: SubLocationNameSchema,
  city: SubLocationNameSchema,
  country: CountrySchema,
  latitude: LatitudeSchema,
  longitude: LongitudeSchema,
  squatPositions: z.int().nonnegative(),
  benchPresses: z.int().nonnegative(),
  smiths: z.int().nonnegative(),
  trapBars: z.int().nonnegative(),
  strengthMachines: z.int().nonnegative(),
  adjustableCableStations: z.int().nonnegative(),
  fixedCableStations: z.int().nonnegative(),
  veryLightPlates: z.boolean(),
  cardioMachines: z.int().nonnegative(),
  groupClasses: z.boolean(),
  builtInLocksInLockers: z.boolean(),
  coffee: z.boolean(),
  snacks: z.boolean(),
  massageChair: z.boolean(),
  openingHoursEveryone: HoursSchema,
  openingHoursMembers: HoursSchema,
  openingHoursExceptions: HoursExceptionsSchema,
  url: z.url().max(STRING_DEFAULT_LEN).nullable(),
  location: z.url().max(GYM_LOCATION_MAX_LEN),
  facilitiesVisible: z.boolean(),
  membershipsVisible: z.boolean(),
  openingHoursVisible: z.boolean(),
  notes: z.string().min(1).max(STRING_DEFAULT_LEN).nullable(),
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});
export type Gym = z.infer<typeof GymSchema>;

export const GymPostSchema = GymSchema
.omit({
  createdAt: true,
  updatedAt: true
})
.exactPartial({
  id: true,
  visible: true,
  chain: true,
  squatPositions: true,
  benchPresses: true,
  smiths: true,
  trapBars: true,
  strengthMachines: true,
  adjustableCableStations: true,
  fixedCableStations: true,
  veryLightPlates: true,
  cardioMachines: true,
  groupClasses: true,
  builtInLocksInLockers: true,
  coffee: true,
  snacks: true,
  massageChair: true,
  openingHoursEveryone: true,
  openingHoursMembers: true,
  openingHoursExceptions: true,
  facilitiesVisible: true,
  membershipsVisible: true,
  openingHoursVisible: true,
  url: true,
  notes: true
})
export type GymPost = z.infer<typeof GymPostSchema>;

export const GymPutSchema = GymSchema
.omit({
  id: true,
  createdAt: true,
  updatedAt: true
}).exactPartial();
export type GymPut = z.infer<typeof GymPutSchema>;


// city ad district

export const REF_POINT_MAX_LEN = 23;

const LocationBaseSchema = z.object({
  id: z.uuidv4(),
  visible: z.boolean(),
  name: SubLocationNameSchema,
  referencePoint: z.string().min(1).max(REF_POINT_MAX_LEN),
  latitude: LatitudeSchema,
  longitude: LongitudeSchema,
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
})

export const CitySchema = LocationBaseSchema.extend({
  country: CountrySchema
})
export type City = z.infer<typeof CitySchema>;

export const CityPostSchema = CitySchema.omit({
  createdAt: true,
  updatedAt: true
}).exactPartial({
  id: true,
  visible: true
})
export type CityPost = z.infer<typeof CityPostSchema>

export const CityPutSchema = CitySchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
}).exactPartial();
export type CityPut = z.infer<typeof CityPutSchema>

export const DistrictSchema = LocationBaseSchema.extend({
  cityId: z.uuidv4()
})
export type District = z.infer<typeof DistrictSchema>;

export const DistrictPostSchema = DistrictSchema.omit({
  createdAt: true,
  updatedAt: true
}).exactPartial({
  id: true,
  visible: true
})
export type DistrictPost = z.infer<typeof DistrictPostSchema>

export const DistrictPutSchema = DistrictSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true
}).exactPartial()
export type DistrictPut = z.infer<typeof DistrictPutSchema>


// user

export const PasswordSchema = z
  .string()
  .min(15)  // without MFA, shorter than 15 is considered weak (NIST SP800-63B)
  .max(100);  // upper limit prevents extremely long passwords that would take too long to hash (NIST SP800-63B)

export const USER_ROLES = ['SUPERUSER', 'ADMIN', 'MANAGER', 'GYM-GOER']

export const UserRoleEnum = z.enum(USER_ROLES);
export type UserRole = z.infer<typeof UserRoleEnum>;

export const USERNAME_MAX_LEN = 30
export const USERS_NAME_MAX_LEN = 100
export const UserSchema = z.object({
  id: z.uuidv4(),
  username: z.string().min(1).max(USERNAME_MAX_LEN),
  email: z.email().max(STRING_DEFAULT_LEN),
  emailVerified: z.boolean(),
  passwordHash: z.string().min(1).max(STRING_DEFAULT_LEN),
  name: z.string().min(1).max(USERS_NAME_MAX_LEN),
  role: UserRoleEnum,
  createdAt: z.coerce.date(),
  updatedAt: z.coerce.date()
});
export type User = z.infer<typeof UserSchema>;

export const UserPostSchema = UserSchema
  .omit({
    emailVerified: true,
    passwordHash: true,
    createdAt: true,
    updatedAt: true
  })
  .extend({ password: PasswordSchema })
  .exactPartial({
    id: true,
    role: true
  })
export type UserPost = z.infer<typeof UserPostSchema>;

export const UserPutSchema = UserSchema
  .omit({
    id: true,
    passwordHash: true,
    createdAt: true,
    updatedAt: true
  }).extend({
    password: PasswordSchema
  }).exactPartial()
export type UserPut = z.infer<typeof UserPutSchema>;

export const UserTokenPayloadSchema = UserSchema.pick({
  id: true,
  username: true
}).extend({
  userContext: z.string().min(1)
});
export type UserTokenPayload = z.infer<typeof UserTokenPayloadSchema>;

export const UserNamesSchema = UserSchema.pick({
  username: true,
  name: true
});

export const UserFrontendQuerySchema = UserSchema.pick({
  id: true,
  username: true,
  email: true,
  emailVerified: true,
  name: true,
  role: true
})
const UserFrontendSchema = UserFrontendQuerySchema.nullable()
export type UserFrontend = z.infer<typeof UserFrontendSchema>


// login

// Auth types for the frontend's AuthContext and root route
export interface AuthState {
  isAuthenticated: boolean
  user: UserFrontend
  login: (username: string, password: string) => Promise<void>
  refresh: () => Promise<string>
  logout: () => Promise<void>
}

export const LoginRequestSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1)
});
export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const LoginResponseSchema = UserSchema.pick({
  id: true,
  username: true,
  email: true,
  emailVerified: true,
  name: true,
  role: true,
}).extend({
  token: z.string().min(1)
})
export type LoginResponse = z.infer<typeof LoginResponseSchema>;

export const LoginRefreshResponseSchema = z.object({
  token: z.jwt()
})
export type LoginRefreshResponse = z.infer<typeof LoginRefreshResponseSchema>;
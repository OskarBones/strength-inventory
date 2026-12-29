import type { Hours } from '@strength-inventory/schemas';

export const exampleDistrictPunavuori = {
  id: 'cc8b3dd4-6344-406f-8765-b166aced7efe',
  visible: true,
  name: 'Punavuori',
  referencePoint: 'Mikael Agricola Church',
  latitude: 60.15820,
  longitude: 24.93925,
  cityId: '43517bf3-ba3b-4406-a61e-b632b3782bb9',
  createdAt: new Date('2026-11-04T11:00:00.942Z'),
  updatedAt: new Date('2026-11-04T11:30:00.942Z'),
}

export const exampleCityHEL = {
  id: '43517bf3-ba3b-4406-a61e-b632b3782bb9',
  visible: true,
  name: 'Helsinki',
  referencePoint: 'Central Railway Station',
  latitude: 60.17087,
  longitude: 24.94151,
  country: 'FIN',
  createdAt: new Date('2026-11-04T10:00:00.942Z'),
  updatedAt: new Date('2026-11-04T10:30:00.942Z'),
  districts: [exampleDistrictPunavuori]
}

export const exampleCityCPH = {
  id: '5a0a9e5f-0fdd-4ff0-b853-9f0890d4aecd',
  visible: true,
  name: 'Copenhagen',
  referencePoint: 'Kongens Nytorv',
  latitude: 55.68052,
  longitude: 12.58595,
  country: 'DEN',
  createdAt: new Date('2026-11-04T11:00:00.942Z'),
  updatedAt: new Date('2026-11-04T11:30:00.942Z'),
  districts: []
}

export const emptyOpeningHours: Hours = {
  MO: [null, null],
  TU: [null, null],
  WE: [null, null],
  TH: [null, null],
  FR: [null, null],
  SA: [null, null],
  SU: [null, null]
};

export const aroundTheClockOpeningHours: Hours = {
  MO: ['00:00', '23:59'],
  TU: ['00:00', '23:59'],
  WE: ['00:00', '23:59'],
  TH: ['00:00', '23:59'],
  FR: ['00:00', '23:59'],
  SA: ['00:00', '23:59'],
  SU: ['00:00', '23:59']
};

export const exampleGymF24S = {
  name: 'Fitness24Seven Helsinki Punavuori',
  chain: 'Fitness24Seven',
  street: 'Albertinkatu',
  streetNumber: '29',
  district: 'Punavuori',
  city: 'Helsinki',
  country: 'FIN',
  latitude: 60.16478,
  longitude: 24.93285,
  url: 'https://fi.fitness24seven.com/kuntokeskuksemme/etsi-salisi/helsinki-punavuori',
  location: 'https://www.google.com/maps/place/Fitness24Seven+Helsinki+Punavuori/@60.1647969,24.9326237,19.01z/data=!4m6!3m5!1s0x46920bcaeb2bc167:0xbedf5caef2f05ba3!8m2!3d60.1647997!4d24.9328236!16s%2Fg%2F1pv1c151d?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D',
  openingHoursMembers: aroundTheClockOpeningHours as Hours,
  facilitiesVisible: true,
  membershipsVisible: true,
  openingHoursVisible: true,
  notes: 'Membership required to get in.'
}

export const exampleGymELIXIA = {
  name: 'ELIXIA Kamppi',
  chain: 'ELIXIA',
  street: 'Fredrikinkatu',
  streetNumber: '48',
  district: 'Kamppi',
  city: 'Helsinki',
  country: 'FIN',
  latitude: 60.16933,
  longitude: 24.92966,
  url: 'https://www.elixia.fi/kuntosali/helsinki/kamppi?clubId=727&utm_source=google&utm_medium=organic_location&utm_campaign=pinmeto&utm_id=728',
  location: 'https://www.google.com/maps/place/ELIXIA+Kamppi/@60.1694856,24.9268664,17z/data=!3m1!4b1!4m6!3m5!1s0x46920a3485cc265d:0xace8b112832c5729!8m2!3d60.169483!4d24.929436!16s%2Fg%2F1q67ml5y5?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D',
  openingHoursEveryone: {
    MO: ['06:00', '22:00'],
    TU: ['06:00', '22:00'],
    WE: ['06:00', '22:00'],
    TH: ['06:00', '22:00'],
    FR: ['06:00', '21:00'],
    SA: ['08:00', '20:00'],
    SU: ['08:00', '20:00']
  } as Hours,
  facilitiesVisible: true,
  membershipsVisible: true,
  openingHoursVisible: true,
  notes: 'A lot of natural light.'
}

export const exampleEquipmentPress = {
  visible: true,
  name: 'Hammer Strength Iso-Lateral Incline Press',
  generic: false,
  category: 'strengthMachine',
  subcategory: 'chest press',
  manufacturer: 'Life Fitness',
  code: 'IL-IP',
  weightUnit: 'kg',
  weight: 148,
  startingWeight: 3.6,
  maximumWeightType: 'load',
  outOfProduction: false,
  url: 'https://www.lifefitness.com/en-eu/catalog/strength-training/plate-loaded/plate-loaded-iso-lateral-incline-press'
}

export const exampleEquipmentBar = {
  visible: true,
  name: 'Eleiko XF Bar 20 kg',
  generic: false,
  category: 'barOrPlate',
  subcategory: '20 kg barbell',
  manufacturer: 'Eleiko',
  code: 'unknown',
  weightUnit: 'kg',
  weight: 20,
  maximumWeightType: 'load',
  outOfProduction: true
}

export const exampleUserAdmin = {
  username: 'TheAdmin',
  password: 'ThereIsOnlyWeightAndThoseTooWeakToLiftIt',
  email: 'admin@strengthinventory.eu',
  name: 'The Admin',
  role: 'ADMIN'
}

export const exampleUserManager = {
  username: 'TheGymOwner',
  password: 'YourBodyIsTheOnlyPlaceYouHaveToLive',
  email: 'manager@thebestgym.me',
  name: 'The Gym Owner',
  role: 'MANAGER'
}

export const exampleUserGymGoer = {
  username: 'LashaTalakhadze',
  password: 'ILiftThereforeIAm',
  email: 'lasha@talakhadze.ge',
  name: 'Lasha Talakhadze',
  role: 'GYM-GOER'
}
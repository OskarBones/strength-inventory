import 'zod/compile'
import { z } from 'zod'

import {
  EquipmentBasePostSchema,
  EquipmentCategoryPostSchema,
  EquipmentWithWeightsSchema,
  EquipmentWithoutWeightsSchema
} from './schemas.js'

const EquipmentWithoutWeightsPostSchema = EquipmentWithoutWeightsSchema.exactPartial()

const EquipmentWeightsPostSchema = z.discriminatedUnion('weightUnit', [
  EquipmentWithWeightsSchema, EquipmentWithoutWeightsPostSchema
])

const EquipmentUnions = z.intersection(EquipmentCategoryPostSchema, EquipmentWeightsPostSchema)

export const EquipmentBackendPostSchema = z.intersection(EquipmentBasePostSchema, EquipmentUnions)
export type EquipmentBackendPost = z.infer<typeof EquipmentBackendPostSchema>

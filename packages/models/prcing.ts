import { z } from 'zod'

export const DailyPriceSchema = z.object({
    id : z.uuidv7(),
    materialId : z.uuidv7(),
    priceDate :z.ZodISODate,

    standardPrice : z.number().min(0),
    preferredPrice : z.number().min(0),
    vipPrice : z.number().min(0),

    createdByUserId : z.uuidv7()
})

export type DailyPrice = z.infer<typeof DailyPriceSchema>
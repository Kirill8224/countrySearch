import {z} from "zod"
export const citySchema=z.object({city: z.string().min(2).max(51)})
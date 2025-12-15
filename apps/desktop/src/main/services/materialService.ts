// Material service: Zod-validated operations against TypeORM repositories in the main process
import { z } from 'zod'
import { getDataSource } from '..'
import { Material } from '../entities/material'
// Local schema to avoid cross-package runtime import in main process
const MaterialCreateSchema = z.object({
  name: z.string().min(1),
  sku: z.string().optional(),
  unit: z.string().min(1),
  categoryId: z.string().min(1)
})

// API input type inferred from Zod schema
export type MaterialCreateInput = z.infer<typeof MaterialCreateSchema>

export async function listMaterials() {
  // Returns all materials including their category relation
  const ds = getDataSource()
  return ds.getRepository(Material).find({ relations: ['category'] })
}

export async function createMaterial(input: MaterialCreateInput) {
  // Validate request shape with Zod before writing to DB
  const parsed = MaterialCreateSchema.parse(input)
  const ds = getDataSource()
  const repo = ds.getRepository(Material)
  // Map foreign key to relation; entity hook generates UUIDv7 id on insert
  const entity = repo.create({
    name: parsed.name,
    sku: parsed.sku,
    unit: parsed.unit,
    category: { id: parsed.categoryId } as any
  })
  return repo.save(entity)
}

export async function getMaterial(id: string) {
  const ds = getDataSource()
  return ds.getRepository(Material).findOne({ where: { id }, relations: ['category'] })
}


// Material service: Zod-validated operations against TypeORM repositories in the main process
import { z } from 'zod'
import { getDataSource } from '..'
import { Material } from '../entities/material'
import { Material_Category } from '../entities/material_category'
// Local schema to avoid cross-package runtime import in main process
const MaterialCreateSchema = z.object({
  name: z.string().min(1),
  sku: z.string().optional(),
  unit: z.string().min(1),
  categoryId: z.string().min(1)
})

// API input type inferred from Zod schema
export type MaterialCreateInput = z.infer<typeof MaterialCreateSchema>

export async function listMaterials(): Promise<Material[]> {
  // Returns all materials including their category relation
  const ds = getDataSource()
  return ds.getRepository(Material).find({ relations: ['category'] })
}

export async function listMaterialCategories(): Promise<Material_Category[]> {
  const ds = getDataSource()
  return ds.getRepository(Material_Category).find()
}

export async function createMaterial(input: MaterialCreateInput): Promise<Material> {
  // Validate request shape with Zod before writing to DB
  const parsed = MaterialCreateSchema.parse(input)
  const ds = getDataSource()
  const repo = ds.getRepository(Material)
  // Map foreign key to relation; entity hook generates UUIDv7 id on insert
  const entity = repo.create({
    name: parsed.name,
    sku: parsed.sku,
    unit: parsed.unit,
    category: { id: parsed.categoryId } as Material_Category
  })
  return repo.save(entity)
}

export async function updateMaterial(
  id: string,
  input: Partial<MaterialCreateInput>
): Promise<Material> {
  // Validate request shape with Zod before writing to DB
  const parsed = MaterialCreateSchema.parse(input)
  const ds = getDataSource()
  const repo = ds.getRepository(Material)

  const existingMaterial = await repo.findOne({ where: { id }, relations: ['category'] })

  if (!existingMaterial) throw new Error('Material not found')
  // Map foreign key to relation; entity hook generates UUIDv7 id on insert
  if (input.name !== undefined) existingMaterial.name = parsed.name
  if (input.sku !== undefined) existingMaterial.sku = parsed.sku
  if (input.unit !== undefined) existingMaterial.unit = parsed.unit
  if (input.categoryId !== undefined)
    existingMaterial.category = {
      id: parsed.categoryId
    } as Material_Category

  await repo.save(existingMaterial)
  return repo.findOne({ where: { id }, relations: ['category'] }) as Promise<Material>
}

export async function getMaterial(id: string): Promise<Material | null> {
  const ds = getDataSource()
  return ds.getRepository(Material).findOne({ where: { id }, relations: ['category'] })
}

export async function deleteSingleMaterial(id: string): Promise<Material> {
  const ds = getDataSource()
  const repo = ds.getRepository(Material)
  const existing = await repo.findOne({ where: { id }, relations: ['category'] })
  if (!existing) throw new Error('Material not found')
  await repo.remove(existing)
  return existing
}

export async function deleteManyMaterials(ids: string[]): Promise<string[]> {
  const ds = getDataSource()
  const repo = ds.getRepository(Material)
  await repo.delete(ids)
  return ids
}

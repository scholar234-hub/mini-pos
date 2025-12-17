import { DataSource } from 'typeorm'
import seedData from '../../../resources/seed.json'
import { Material } from '../entities/material'
import { Material_Category } from '../entities/material_category'
type MaterialCategorySeed = { name: string; description?: string | null }
type MaterialSeed = { name: string; unit: string; sku?: string | null; category: string; price?: number; currency?: string }

// Dev-only seed types above; no runtime validation
export async function seedFromJson(ds: DataSource): Promise<void> {
  const { materialCategories = [], materials = [] } = seedData as {
    materialCategories?: MaterialCategorySeed[]
    materials?: MaterialSeed[]
  }
  const catRepo = ds.getRepository(Material_Category)
  const matRepo = ds.getRepository(Material)
  for (const c of materialCategories) {
    const existing = await catRepo.findOne({ where: { name: c.name } })
    if (!existing) {
      const entity = catRepo.create({ name: c.name, description: c.description ?? null })
      await catRepo.save(entity)
    }
  }
  for (const m of materials) {
    const category = await catRepo.findOne({ where: { name: m.category } })
    if (!category) continue
    let existing: Material | null = null
    if (m.sku) {
      existing = await matRepo.findOne({ where: { sku: m.sku } })
    }
    if (!existing) {
      existing = await matRepo
        .createQueryBuilder('material')
        .leftJoin('material.category', 'category')
        .where('material.name = :name AND material.unit = :unit AND category.id = :cid', {
          name: m.name,
          unit: m.unit,
          cid: category.id
        })
        .getOne()
    }
    if (!existing) {
      const base: Partial<Material> = { name: m.name, unit: m.unit, category, price: m.price ?? 0, currency: m.currency ?? 'MMK' }
      const entity = matRepo.create({ ...base, sku: m.sku ?? undefined })
      await matRepo.save(entity)
    }
  }
}

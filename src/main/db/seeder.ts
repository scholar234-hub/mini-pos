import { DataSource } from 'typeorm'
import seedData from '../../../resources/seed.json'
import { Material, Material_Category, DailyPrice } from '../entities/material'
// Updated types to match the new JSON structure
type MaterialCategorySeed = { 
  name: string; 
  description?: string | null; 
  skuPrefix: string 
}

type MaterialSeed = { 
  name: string; 
  unit: string; 
  sku: string; 
  category: string; 
  prices: { 
    INDIVIDUAL: number; 
    COLLECTOR: number; 
    WHOLESALER: number 
  } 
}

export async function seedFromJson(ds: DataSource): Promise<void> {
  const { materialCategories = [], materials = [] } = seedData as {
    materialCategories?: MaterialCategorySeed[]
    materials?: MaterialSeed[]
  }

  const catRepo = ds.getRepository(Material_Category)
  const matRepo = ds.getRepository(Material)
  const priceRepo = ds.getRepository(DailyPrice)

  // 1. Seed Categories
  for (const c of materialCategories) {
    const existing = await catRepo.findOne({ where: { name: c.name } })
    if (!existing) {
      const entity = catRepo.create({ 
        name: c.name, 
        skuPrefix: c.skuPrefix,
        description: c.description ?? null 
      })
      await catRepo.save(entity)
    }
  }

  // 2. Seed Materials and their Daily Prices
  for (const m of materials) {
    const category = await catRepo.findOne({ where: { name: m.category } })
    if (!category) continue

    // Check if material exists by SKU
    let material = await matRepo.findOne({ where: { sku: m.sku } })

    if (!material) {
      // Create the Material first
      const newMaterial = matRepo.create({
        name: m.name,
        unit: m.unit,
        sku: m.sku,
        category: category,
        currentStock: 0 // Initial stock is always 0
      })
      material = await matRepo.save(newMaterial)

      // 3. Create the 3 Price Matrix entries for this material
      const priceEntries = Object.entries(m.prices).map(([type, amount]) => {
        return priceRepo.create({
          materialId: material!.id,
          sellerType: type, // 'INDIVIDUAL', 'COLLECTOR', or 'WHOLESALER'
          pricePerUnit: amount,
          currency: 'MMK'
        })
      })

      await priceRepo.save(priceEntries)
    }
  }
}
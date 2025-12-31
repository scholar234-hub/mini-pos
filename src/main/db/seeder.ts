import { Sequelize } from 'sequelize'
import seedData from '../../../resources/seed.json'
import { Material, Material_Category, CustomerType, MaterialPricing } from '../entities/material'

type CustomerTypeSeed = {
  name: string
  description?: string
  defaultMarkup: number
}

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

export async function seedFromJson(_sequelize: Sequelize): Promise<void> {
  const { customerTypes = [], materialCategories = [], materials = [] } = seedData as {
    customerTypes?: CustomerTypeSeed[]
    materialCategories?: MaterialCategorySeed[]
    materials?: MaterialSeed[]
  }

  // 1. Seed Customer Types
  const customerTypeMap = new Map<string, any>()
  for (const ct of customerTypes) {
    let type = await CustomerType.findOne({ where: { name: ct.name } })
    if (!type) {
      type = await CustomerType.create({
        name: ct.name,
        description: ct.description,
        defaultMarkup: ct.defaultMarkup
      })
    }
    customerTypeMap.set(ct.name, type)
  }

  // 2. Seed Categories
  for (const c of materialCategories) {
    const existing = await Material_Category.findOne({ where: { name: c.name } })
    if (!existing) {
      await Material_Category.create({ 
        name: c.name, 
        skuPrefix: c.skuPrefix,
        description: c.description ?? null 
      })
    }
  }

  // 3. Seed Materials and Pricing
  for (const m of materials) {
    const category = await Material_Category.findOne({ where: { name: m.category } })
    if (!category) continue

    // Check if material exists by SKU
    let material = await Material.findOne({ where: { sku: m.sku } })

    if (!material) {
      // Create the Material first
      // Use INDIVIDUAL price as basePrice
      const basePrice = m.prices?.INDIVIDUAL ?? 0;
      
      material = await Material.create({
        name: m.name,
        unit: m.unit,
        sku: m.sku,
        categoryId: category.id,
        currentStock: 0, // Initial stock is always 0
        basePrice: basePrice
      })

      // Create Pricing entries for other types
      // We assume INDIVIDUAL is the base price (0% markup relative to base)
      // So we only create entries for others if they differ or just create for all to be explicit
      
      // Calculate markups for COLLECTOR and WHOLESALER
      // Markup = ((Price - BasePrice) / BasePrice) * 100
      
      const pricingEntries: any[] = []
      
      if (customerTypeMap.has('COLLECTOR') && m.prices.COLLECTOR) {
        const price = m.prices.COLLECTOR
        const markup = basePrice > 0 ? ((price - basePrice) / basePrice) * 100 : 0
        pricingEntries.push({
          materialId: material.id,
          customerTypeId: customerTypeMap.get('COLLECTOR')!.id,
          markupPercentage: Number(markup.toFixed(2))
        })
      }

      if (customerTypeMap.has('WHOLESALER') && m.prices.WHOLESALER) {
        const price = m.prices.WHOLESALER
        const markup = basePrice > 0 ? ((price - basePrice) / basePrice) * 100 : 0
        pricingEntries.push({
          materialId: material.id,
          customerTypeId: customerTypeMap.get('WHOLESALER')!.id,
          markupPercentage: Number(markup.toFixed(2))
        })
      }

      for (const entry of pricingEntries) {
        await MaterialPricing.create(entry as any) // Cast to any or CreationAttributes if needed
      }
    }
  }
}

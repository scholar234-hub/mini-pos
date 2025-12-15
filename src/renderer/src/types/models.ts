export type MaterialCategory = {
  id: string
  name: string
  description?: string | null
}

export type Material = {
  id: string
  name: string
  unit: string
  sku?: string | null
  category: MaterialCategory
}

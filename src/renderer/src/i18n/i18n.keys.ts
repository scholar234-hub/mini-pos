export type TranslationKeys = {
  header: {
    title: string
    subtitle: string
  }
  sidebar: {
    dashboard: string
    products: string
    purchase_orders: string
    shipments: string
    reports: string
    settings: string
    logout: string
  }
  status: {
    cash_drawer_open: string
  }
  language: {
    label: string
  }
  materials?: {
    materials?: string
    titles?: {
      list?: string
    }
  }
  products: {
    fields: {
      no: string
      name: string
      price: string
      unit: string
      sku: string
      actions: string
      category: string
      currency: string
      individual: string
      collector: string
      whole_sale: string
      stock: string
      currentStock: string
    }
    actions: {
      create: string
      edit: string
      delete: string
      cancel: string
      save: string
      bulk_delete: string
    }
    placeholders: {
      search: string
      all_categories: string
      name: string
      unit: string
      sku: string
      price: string
      currency: string
    }
    dialogs: {
      create: {
        title: string
        subtitle: string
        success: string
        success_desc: string
        error: string
        error_desc: string
      }
      edit: {
        title: string
        subtitle: string
        success: string
        success_desc: string
        error: string
        error_desc: string
      }
      delete: {
        title: string
        bulk_title: string
        success: string
        success_desc: string
      }
    }
  }
}

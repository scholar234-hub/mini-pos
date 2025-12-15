import type { DataProvider } from '@refinedev/core'

// Calls a main-process IPC handler by name and returns its Promise result
function ipcInvoke<T = any>(channel: string, payload?: any): Promise<T> {
  return (window as any).electron.ipcRenderer.invoke(channel, payload)
}

export const electronDataProvider: DataProvider = {
  getList: async ({ resource, filters, pagination, sorters, meta }) => {
    switch (resource) {
      case 'materials': {
        const payload = { filters, pagination, sorters, meta }
        const { data, total } = await ipcInvoke('materials:list', payload)
        return { data, total: total ?? (Array.isArray(data) ? data.length : 0) }
      }
      default:
        throw new Error(`Resource not supported: ${resource}`)
    }
  },
  getOne: async ({ resource, id }) => {
    switch (resource) {
      case 'materials': {
        const data = await ipcInvoke('materials:getOne', id)
        return { data }
      }
      default:
        throw new Error(`Resource not supported: ${resource}`)
    }
  },
  create: async ({ resource, variables }) => {
    switch (resource) {
      case 'materials': {
        const data = await ipcInvoke('materials:create', variables)
        return { data }
      }
      default:
        throw new Error(`Resource not supported: ${resource}`)
    }
  },
  update: async () => {
    throw new Error('Not implemented')
  },
  deleteOne: async () => {
    throw new Error('Not implemented')
  },
  getApiUrl: () => '',
  getMany: async () => ({ data: [] }),
  createMany: async () => ({ data: [] }),
  deleteMany: async () => ({ data: [] }),
  updateMany: async () => ({ data: [] })
}

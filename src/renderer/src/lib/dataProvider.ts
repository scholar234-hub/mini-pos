import type {
  DataProvider,
  BaseRecord,
  GetListParams,
  GetListResponse,
  GetOneParams,
  GetOneResponse,
  CreateParams,
  CreateResponse
} from '@refinedev/core'

function ipcInvoke<T = unknown>(channel: string, payload?: unknown): Promise<T> {
  return window.electron.ipcRenderer.invoke<T>(channel, payload as unknown)
}

export const electronDataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource
  }: GetListParams): Promise<GetListResponse<TData>> => {
    switch (resource) {
      case 'materials': {
        const data = await ipcInvoke<TData[]>('materials:list')
        return { data, total: Array.isArray(data) ? data.length : 0 }
      }
      case 'material-category': {
        const data = await ipcInvoke<TData[]>('material_category:list')
        return { data, total: Array.isArray(data) ? data.length : 0 }
      }
      default:
        throw new Error(`Resource not supported: ${resource}`)
    }
  },
  getOne: async <TData extends BaseRecord = BaseRecord>({
    resource,
    id
  }: GetOneParams): Promise<GetOneResponse<TData>> => {
    switch (resource) {
      case 'materials': {
        const data = await ipcInvoke<TData>('materials:getOne', id)
        return { data }
      }
      default:
        throw new Error(`Resource not supported: ${resource}`)
    }
  },
  create: async <TData extends BaseRecord = BaseRecord, TVariables = unknown>({
    resource,
    variables
  }: CreateParams<TVariables>): Promise<CreateResponse<TData>> => {
    switch (resource) {
      case 'materials': {
        const data = await ipcInvoke<TData>('materials:create', variables)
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

import {
  BaseRecord,
  CreateParams,
  CreateResponse,
  DataProvider,
  DeleteOneParams,
  DeleteOneResponse,
  GetListParams,
  GetListResponse,
  GetOneParams,
  GetOneResponse,
  UpdateParams,
  UpdateResponse,
} from "@refinedev/core";
import { client } from "../render";
import { MaterialVariables } from "../types/trpc";

export const electronDataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
    pagination,
    filters
  }: GetListParams): Promise<GetListResponse<TData>> => {
    const offset = (pagination?.currentPage! - 1) * pagination?.pageSize!;

    let searchTerm : string | undefined;
    filters?.forEach((filter)=> {
      if('field' in filter && filter.field === 'name'){
        searchTerm = filter.value as string
      }
    })


    switch (resource) {
      case "materials": {
        const response = await client.materials.list.query({
          pagination: {
            offset,
            limit: pagination?.pageSize || 10,
          },
          search : searchTerm
        });
        return {
          data: response.materials as unknown as TData[],
          total: response.total,
        } as GetListResponse<TData>;
      }
      case "material-category": {
        const response = await client.category.list.query();
        return {
          data: response.categories as unknown as TData[],
          total: response.total,
        } as GetListResponse<TData>;
      }
      default:
        // Fallback for unknown resources
        return {
          data: [] as unknown as TData[],
          total: 0,
        } as GetListResponse<TData>;
    }
  },

  // Required methods by DataProvider interface
  getOne: async <TData extends BaseRecord = BaseRecord>({ resource, id }: GetOneParams): Promise<GetOneResponse<TData>> => {
    switch (resource) {
      case "materials": {
        const result = await client.materials.findOne.query({ id: id as string });
        return { data: result as unknown as TData };
      } 
      default:
        throw new Error("getOne not implemented for this resource");
    }
  },

  create: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    variables,
  }: CreateParams<TVariables>): Promise<CreateResponse<TData>> => {
    switch (resource) {
      case "materials": {
        const result = await client.materials.create.mutate(variables as unknown as MaterialVariables);
        return {
          data: result as unknown as TData,
        };
      }
      default:
        throw new Error("create not implemented for this resource");
    }
  },

  update: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({ resource, id, variables }: UpdateParams<TVariables>): Promise<UpdateResponse<TData>> => {
    throw new Error("update not implemented");
  },

  deleteOne: async <TData extends BaseRecord = BaseRecord>({ resource, id }: DeleteOneParams): Promise<DeleteOneResponse<TData>> => {
    throw new Error("deleteOne not implemented");
  },

  getApiUrl: () => "electron://trpc",
};

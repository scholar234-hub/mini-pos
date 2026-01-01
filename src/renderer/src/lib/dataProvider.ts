import {
  BaseRecord,
  CreateManyParams,
  CreateManyResponse,
  CreateParams,
  CreateResponse,
  DataProvider,
  DeleteManyParams,
  DeleteManyResponse,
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
import { MaterialVariables, MaterialUpdateVariables, MaterialCreateManyVariables } from "../types/trpc";

export const electronDataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
    pagination,
    filters,
    sorters
  }: GetListParams): Promise<GetListResponse<TData>> => {
    const current = (pagination as any)?.current ?? (pagination as any)?.currentPage ?? 1;
    const pageSize = pagination?.pageSize ?? 10;
    const offset = (current - 1) * pageSize;

    let searchTerm : string | undefined;
    let categoryId : string | undefined;

    filters?.forEach((filter)=> {
      if('field' in filter && filter.field === 'name'){
        searchTerm = filter.value as string
      }
      if('field' in filter && filter.field === 'categoryId'){
        categoryId = filter.value as string
      }
    })

    let sortBy : { field: string, order: 'asc' | 'desc' } | undefined;
    if (sorters && sorters.length > 0) {
      sortBy = {
        field: sorters[0].field,
        order: sorters[0].order
      };
    }

    switch (resource) {
      case "materials": {
        const response = await client.materials.list.query({
          pagination: {
            offset,
            limit: pageSize,
          },
          search : searchTerm,
          categoryId,
          sortBy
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
      case "customerType": {
        const response = await client.customerType.list.query();
        return {
          data: response as unknown as TData[],
          total: response.length,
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

  createMany: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({
    resource,
    variables,
  }: CreateManyParams<TVariables>): Promise<CreateManyResponse<TData>> => {
    switch (resource) {
      case "materials": {
        const result = await client.materials.createMany.mutate(
          variables as unknown as MaterialCreateManyVariables,
        );
        return {
          data: result as unknown as TData[],
        };
      }
      default:
        throw new Error("createMany not implemented for this resource");
    }
  },

  update: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({ resource, id, variables }: UpdateParams<TVariables>): Promise<UpdateResponse<TData>> => {
    switch (resource) {
      case "materials": {
        const result = await client.materials.update.mutate({
          id: id as string,
          ...(variables as any)
        } as MaterialUpdateVariables);
        return {
          data: result as unknown as TData,
        };
      }
      default:
        throw new Error("update not implemented for this resource");
    }
  },

  deleteOne: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({ resource, id }: DeleteOneParams<TVariables>): Promise<DeleteOneResponse<TData>> => {
    switch (resource) {
      case "materials": {
        await client.materials.delete.mutate({ id: id as string });
        return { data: { id } as unknown as TData };
      }
      default:
        throw new Error("deleteOne not implemented for this resource");
    }
  },

  deleteMany: async <TData extends BaseRecord = BaseRecord, TVariables = {}>({ resource, ids }: DeleteManyParams<TVariables>): Promise<DeleteManyResponse<TData>> => {
    switch (resource) {
      case "materials": {
        await client.materials.deleteMany.mutate({ ids: ids.map(String) });
        return { data: ids.map(id => ({ id })) as unknown as TData[] };
      }
      default:
        throw new Error("deleteMany not implemented for this resource");
    }
  },

  getApiUrl: () => "electron://trpc",
};

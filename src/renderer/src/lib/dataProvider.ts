import {
  BaseRecord,
  DataProvider,
  GetListParams,
  GetListResponse,
} from "@refinedev/core";
import { client } from "@renderer/render";
import { MaterialVariables } from "@renderer/types/trpc";

export const electronDataProvider: DataProvider = {
  getList: async <TData extends BaseRecord = BaseRecord>({
    resource,
    pagination,
  }: GetListParams): Promise<GetListResponse<TData>> => {
    const offset = (pagination?.currentPage! - 1) * pagination?.pageSize!;
    switch (resource) {
      case "materials": {
        const response = await client.materials.list.query({
          pagination: {
            offset,
            limit: pagination?.pageSize || 10
          },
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

  // Required methods by DataProvider interface (stubs for now)
  getOne: async ({ resource, id }: { resource: string; id: string }) => {
    switch (resource) {
      case "materials": {
        const result = await client.materials.findOne.query({ id });
        return { data: result };
      }
      default:
        throw new Error("getOne not implemented for this resource");
    }
  },

  create: async ({
    resource,
    variables,
  }: {
    resource: string;
    variables: MaterialVariables;
  }) => {
    switch (resource) {
      case "materials": {
        const result = await client.materials.create.mutate(variables);
        return {
          data: result, // cast if needed: as TData
        };
      }
    }
  },

  update: async ({ resource, id, variables }) => {
    throw new Error("update not implemented");
  },

  deleteOne: async ({ resource, id }) => {
    throw new Error("deleteOne not implemented");
  },

  getApiUrl: () => "electron://trpc",
};

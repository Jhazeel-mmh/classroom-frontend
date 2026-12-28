import { BACKEND_BASE_URL } from "@/constants";
import { ListResponse } from "@/types";
import type { HttpError } from "@refinedev/core";
import { createDataProvider, CreateDataProviderOptions } from "@refinedev/rest";

// The API answers errors as { error: "message" }.
const toHttpError = async (response: Response): Promise<HttpError> => {
  const body = await response.clone().json().catch(() => null);
  return { message: body?.error ?? `Request failed (${response.status})`, statusCode: response.status };
};

const readJson = async <T>(response: Response): Promise<T> => {
  if (!response.ok) throw await toHttpError(response);
  return (await response.clone().json()) as T;
};

// Which query parameter each table filter turns into, per resource.
const FILTERS: Record<string, Record<string, string>> = {
  subjects: { department: "department", name: "search" },
  departments: { name: "search" },
  classes: { name: "search", status: "status", mine: "mine" },
  users: { name: "search", role: "role" },
};

const options: CreateDataProviderOptions = {
  getList: {
    getEndpoint: ({ resource }) => resource,
    buildQueryParams: async ({ resource, pagination, filters }) => {
      const params: Record<string, string | number> = {
        page: pagination?.currentPage ?? 1,
        limit: pagination?.pageSize ?? 10,
      };

      filters?.forEach((filter) => {
        if (!("field" in filter)) return;
        const param = FILTERS[resource]?.[filter.field];
        if (param && filter.value !== undefined && filter.value !== "") params[param] = String(filter.value);
      });

      return params;
    },
    mapResponse: async (response) => (await readJson<ListResponse>(response)).data ?? [],
    getTotalCount: async (response) => {
      const payload = await readJson<ListResponse>(response);
      return payload.pagination?.total ?? payload.data?.length ?? 0;
    },
  },
  getOne: {
    // "stats" is a single document, so it has no id in the URL.
    getEndpoint: ({ resource, id }) => (resource === "stats" ? resource : `${resource}/${id}`),
    mapResponse: async (response) => (await readJson<{ data: Record<string, unknown> }>(response)).data,
  },
  create: {
    getEndpoint: ({ resource }) => resource,
    mapResponse: async (response) => (await readJson<{ data: Record<string, unknown> }>(response)).data,
    transformError: (response) => toHttpError(response),
  },
};

// The session lives in a cookie set by the API, so every request must send it.
const { dataProvider } = createDataProvider(BACKEND_BASE_URL, options, { credentials: "include" });

export { dataProvider };

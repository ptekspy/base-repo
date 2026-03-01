import {
  createNumber,
  deleteNumber,
  getNumberById,
  getNumbers,
  updateNumber,
  type CreateNumberInput,
  type UpdateNumberInput,
} from "@stratum-index/api/number";
import { mutationOptions, queryOptions } from "@tanstack/react-query";

const baseNumberQueryKey = ["number"] as const;

export const numberQueryKeys = {
  all: baseNumberQueryKey,
  list: () => [...baseNumberQueryKey, "list"] as const,
  detail: (id: string) => [...baseNumberQueryKey, "detail", id] as const,
  create: () => [...baseNumberQueryKey, "create"] as const,
  update: () => [...baseNumberQueryKey, "update"] as const,
  remove: () => [...baseNumberQueryKey, "remove"] as const,
};

// GET
export const getNumbersQueryOptions = () =>
  queryOptions({
    queryKey: numberQueryKeys.list(),
    queryFn: () => getNumbers(),
  });

// GET
export const getNumberByIdQueryOptions = (id: string) =>
  queryOptions({
    queryKey: numberQueryKeys.detail(id),
    queryFn: () => getNumberById(id),
  });

// POST
export const createNumberMutationOptions = () =>
  mutationOptions({
    mutationKey: numberQueryKeys.create(),
    mutationFn: (input: CreateNumberInput) => createNumber(input),
  });

// PUT
export const updateNumberMutationOptions = () =>
  mutationOptions({
    mutationKey: numberQueryKeys.update(),
    mutationFn: (input: UpdateNumberInput) => updateNumber(input),
  });

// DELETE
export const deleteNumberMutationOptions = () =>
  mutationOptions({
    mutationKey: numberQueryKeys.remove(),
    mutationFn: (id: string) => deleteNumber(id),
  });

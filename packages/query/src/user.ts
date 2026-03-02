import {
  getInternalUsers,
  type GetInternalUsersInput,
} from "@stratum-index/api/user";
import { queryOptions } from "@tanstack/react-query";

const baseUserQueryKey = ["user"] as const;

export const userQueryKeys = {
  all: baseUserQueryKey,
  list: (input: Required<GetInternalUsersInput>) =>
    [...baseUserQueryKey, "list", input] as const,
};

const normalizeUserListInput = (
  input: GetInternalUsersInput = {},
): Required<GetInternalUsersInput> => ({
  limit: input.limit ?? 10,
  offset: input.offset ?? 0,
  search: input.search?.trim() ?? "",
});

// GET
export const getInternalUsersQueryOptions = (input: GetInternalUsersInput = {}) => {
  const normalizedInput = normalizeUserListInput(input);

  return queryOptions({
    queryKey: userQueryKeys.list(normalizedInput),
    queryFn: () => getInternalUsers(normalizedInput),
  });
};

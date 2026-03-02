import {
  banInternalUser,
  getInternalUsers,
  type GetInternalUsersInput,
  removeInternalUser,
  setInternalUserRole,
  unbanInternalUser,
  type BanInternalUserInput,
  type RemoveInternalUserInput,
  type SetInternalUserRoleInput,
  type UnbanInternalUserInput,
} from "@stratum-index/api/user";
import { mutationOptions, queryOptions } from "@tanstack/react-query";

const baseUserQueryKey = ["user"] as const;

export const userQueryKeys = {
  all: baseUserQueryKey,
  list: (input: Required<GetInternalUsersInput>) =>
    [...baseUserQueryKey, "list", input] as const,
};

export const userMutationKeys = {
  all: [...baseUserQueryKey, "mutation"] as const,
  setRole: () => [...baseUserQueryKey, "mutation", "set-role"] as const,
  ban: () => [...baseUserQueryKey, "mutation", "ban"] as const,
  unban: () => [...baseUserQueryKey, "mutation", "unban"] as const,
  remove: () => [...baseUserQueryKey, "mutation", "remove"] as const,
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

// POST
export const setInternalUserRoleMutationOptions = () =>
  mutationOptions({
    mutationKey: userMutationKeys.setRole(),
    mutationFn: (input: SetInternalUserRoleInput) => setInternalUserRole(input),
  });

// POST
export const banInternalUserMutationOptions = () =>
  mutationOptions({
    mutationKey: userMutationKeys.ban(),
    mutationFn: (input: BanInternalUserInput) => banInternalUser(input),
  });

// POST
export const unbanInternalUserMutationOptions = () =>
  mutationOptions({
    mutationKey: userMutationKeys.unban(),
    mutationFn: (input: UnbanInternalUserInput) => unbanInternalUser(input),
  });

// POST
export const removeInternalUserMutationOptions = () =>
  mutationOptions({
    mutationKey: userMutationKeys.remove(),
    mutationFn: (input: RemoveInternalUserInput) => removeInternalUser(input),
  });

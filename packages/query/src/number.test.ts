import { beforeEach, describe, expect, it } from "vitest";

import {
  createNumber,
  getNumbers,
  resetNumbersForTesting,
} from "@stratum-index/api/number";

import {
  createNumberMutationOptions,
  deleteNumberMutationOptions,
  getNumberByIdQueryOptions,
  getNumbersQueryOptions,
  numberQueryKeys,
  updateNumberMutationOptions,
} from "./number";

describe("number query", () => {
  beforeEach(() => {
    resetNumbersForTesting();
  });

  it("builds deterministic keys", () => {
    expect(numberQueryKeys.all).toEqual(["number"]);
    expect(numberQueryKeys.list()).toEqual(["number", "list"]);
    expect(numberQueryKeys.detail("7")).toEqual(["number", "detail", "7"]);
    expect(numberQueryKeys.create()).toEqual(["number", "create"]);
    expect(numberQueryKeys.update()).toEqual(["number", "update"]);
    expect(numberQueryKeys.remove()).toEqual(["number", "remove"]);
  });

  it("returns list query options backed by the api package", async () => {
    const options = getNumbersQueryOptions();

    expect(options.queryKey).toEqual(["number", "list"]);
    expect(options.queryFn).toBeDefined();

    const data = await options.queryFn!({
      client: undefined as never,
      queryKey: options.queryKey,
      meta: undefined,
      signal: new AbortController().signal,
    });

    expect(data).toHaveLength(2);
    expect(data[0]?.value).toBe(2);
  });

  it("returns detail query options backed by the api package", async () => {
    const [firstRecord] = await getNumbers();
    const options = getNumberByIdQueryOptions(firstRecord!.id);

    expect(options.queryKey).toEqual(["number", "detail", firstRecord!.id]);
    expect(options.queryFn).toBeDefined();

    const data = await options.queryFn!({
      client: undefined as never,
      queryKey: options.queryKey,
      meta: undefined,
      signal: new AbortController().signal,
    });

    expect(data?.id).toBe(firstRecord!.id);
  });

  it("creates numbers through mutation options", async () => {
    const options = createNumberMutationOptions();
    expect(options.mutationFn).toBeDefined();

    const created = await options.mutationFn!(
      { value: 14, note: "created" },
      {} as never,
    );

    expect(options.mutationKey).toEqual(["number", "create"]);
    expect(created.value).toBe(14);
    expect(created.note).toBe("created");
  });

  it("updates numbers through mutation options", async () => {
    const [firstRecord] = await getNumbers();
    const options = updateNumberMutationOptions();
    expect(options.mutationFn).toBeDefined();

    const updated = await options.mutationFn!(
      {
        id: firstRecord!.id,
        value: 23,
      },
      {} as never,
    );

    expect(options.mutationKey).toEqual(["number", "update"]);
    expect(updated?.value).toBe(23);

    await expect(
      options.mutationFn!({ id: "404", value: 1 }, {} as never),
    ).resolves.toBeNull();
  });

  it("deletes numbers through mutation options", async () => {
    const created = await createNumber({ value: 30, note: "to-delete" });
    const options = deleteNumberMutationOptions();
    expect(options.mutationFn).toBeDefined();

    expect(options.mutationKey).toEqual(["number", "remove"]);
    await expect(options.mutationFn!(created.id, {} as never)).resolves.toBe(
      true,
    );
    await expect(options.mutationFn!("404", {} as never)).resolves.toBe(false);
  });
});

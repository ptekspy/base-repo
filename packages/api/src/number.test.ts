import { beforeEach, describe, expect, it } from "vitest";

import {
  createNumber,
  deleteNumber,
  getNumberById,
  getNumbers,
  resetNumbersForTesting,
  updateNumber,
} from "./number";

describe("number api", () => {
  beforeEach(() => {
    resetNumbersForTesting();
  });

  it("returns cloned seed records", async () => {
    const firstResult = await getNumbers();
    expect(firstResult).toHaveLength(2);
    expect(firstResult.map((record) => record.value)).toEqual([2, 3]);

    firstResult[0]!.value = 999;

    const secondResult = await getNumbers();
    expect(secondResult[0]!.value).toBe(2);
  });

  it("returns a number by id or null when missing", async () => {
    const [seedRecord] = await getNumbers();
    const fetchedRecord = await getNumberById(seedRecord!.id);

    expect(fetchedRecord).not.toBeNull();
    expect(fetchedRecord?.id).toBe(seedRecord!.id);

    await expect(getNumberById("404")).resolves.toBeNull();
  });

  it("creates numbers and normalizes empty notes", async () => {
    const createdRecord = await createNumber({ value: 10, note: "   " });

    expect(createdRecord.id).toBe("3");
    expect(createdRecord.note).toBeNull();

    const fetchedRecord = await getNumberById(createdRecord.id);
    expect(fetchedRecord?.value).toBe(10);
    expect(fetchedRecord?.note).toBeNull();
  });

  it("updates numbers while preserving note when note is omitted", async () => {
    const [seedRecord] = await getNumbers();

    const updatedWithoutNote = await updateNumber({
      id: seedRecord!.id,
      value: 22,
    });

    expect(updatedWithoutNote?.value).toBe(22);
    expect(updatedWithoutNote?.note).toBe(seedRecord!.note);

    const updatedWithBlankNote = await updateNumber({
      id: seedRecord!.id,
      note: "   ",
    });

    expect(updatedWithBlankNote?.note).toBeNull();
  });

  it("returns null when update target is missing", async () => {
    await expect(updateNumber({ id: "404", value: 12 })).resolves.toBeNull();
  });

  it("deletes existing records and returns false for missing ids", async () => {
    const [seedRecord] = await getNumbers();

    await expect(deleteNumber(seedRecord!.id)).resolves.toBe(true);
    await expect(getNumberById(seedRecord!.id)).resolves.toBeNull();
    await expect(deleteNumber("404")).resolves.toBe(false);
  });
});

"use server";

export interface NumberRecord {
  id: string;
  value: number;
  note: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface CreateNumberInput {
  value: number;
  note?: string | null;
}

export interface UpdateNumberInput {
  id: string;
  value?: number;
  note?: string | null;
}

const numberStore = new Map<string, NumberRecord>();
let nextNumberId = 1;

const nowIso = (): string => new Date().toISOString();

const cloneRecord = (record: NumberRecord): NumberRecord => ({ ...record });

const normalizeNote = (note: string | null | undefined): string | null => {
  if (note === undefined || note === null) {
    return null;
  }

  const trimmed = note.trim();
  return trimmed.length === 0 ? null : trimmed;
};

const createRecord = (input: CreateNumberInput): NumberRecord => {
  const timestamp = nowIso();

  return {
    id: String(nextNumberId++),
    value: input.value,
    note: normalizeNote(input.note),
    createdAt: timestamp,
    updatedAt: timestamp,
  };
};

const ensureSeedData = (): void => {
  if (numberStore.size > 0) {
    return;
  }

  const evenRecord = createRecord({ value: 2, note: "seed-even" });
  const oddRecord = createRecord({ value: 3, note: "seed-odd" });

  numberStore.set(evenRecord.id, evenRecord);
  numberStore.set(oddRecord.id, oddRecord);
};

// GET
export const getNumbers = async (): Promise<NumberRecord[]> => {
  ensureSeedData();

  return Array.from(numberStore.values(), cloneRecord);
};

// GET
export const getNumberById = async (
  id: string,
): Promise<NumberRecord | null> => {
  ensureSeedData();

  const record = numberStore.get(id);
  return record ? cloneRecord(record) : null;
};

// POST
export const createNumber = async (
  input: CreateNumberInput,
): Promise<NumberRecord> => {
  ensureSeedData();

  const record = createRecord(input);
  numberStore.set(record.id, record);

  return cloneRecord(record);
};

// PUT
export const updateNumber = async (
  input: UpdateNumberInput,
): Promise<NumberRecord | null> => {
  ensureSeedData();

  const existingRecord = numberStore.get(input.id);
  if (!existingRecord) {
    return null;
  }

  const hasNextNote = input.note !== undefined;
  const updatedRecord: NumberRecord = {
    ...existingRecord,
    value: input.value ?? existingRecord.value,
    note: hasNextNote ? normalizeNote(input.note) : existingRecord.note,
    updatedAt: nowIso(),
  };

  numberStore.set(updatedRecord.id, updatedRecord);

  return cloneRecord(updatedRecord);
};

// DELETE
export const deleteNumber = async (id: string): Promise<boolean> => {
  ensureSeedData();

  return numberStore.delete(id);
};

export const resetNumbersForTesting = (): void => {
  numberStore.clear();
  nextNumberId = 1;
};

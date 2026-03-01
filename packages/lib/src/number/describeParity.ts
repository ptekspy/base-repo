import { isEven } from "@stratum-index/utils/number/isEven";

export const describeParity = (value: number): string =>
  isEven(value) ? `${value} is even` : `${value} is odd`;

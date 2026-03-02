"use client";

import { Button } from "./button";

export interface PaginationProps {
  total: number;
  limit: number;
  offset: number;
  isPending?: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export const Pagination = ({
  total,
  limit,
  offset,
  isPending = false,
  onPrevious,
  onNext,
}: PaginationProps) => {
  const safeLimit = Math.max(limit, 1);
  const currentPage = Math.floor(offset / safeLimit) + 1;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const canGoPrevious = offset > 0 && !isPending;
  const canGoNext = offset + safeLimit < total && !isPending;

  return (
    <div className="flex flex-col gap-3 rounded-md border border-border bg-surface-2 px-4 py-3 md:flex-row md:items-center md:justify-between">
      <p className="text-sm font-medium text-muted">
        Page {currentPage} of {totalPages}
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={onPrevious}
          disabled={!canGoPrevious}
          aria-label="Go to previous page"
        >
          Previous
        </Button>

        <Button
          variant="secondary"
          size="sm"
          onClick={onNext}
          disabled={!canGoNext}
          aria-label="Go to next page"
        >
          Next
        </Button>
      </div>
    </div>
  );
};

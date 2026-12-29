"use client";

import { Button } from "@/src/components/ui/button";

export function FeaturedProductsSkeleton() {
  return (
    <div className="flex gap-6 overflow-hidden pb-6 pt-2">
      {Array.from({ length: 4 }).map((_, idx) => (
        <div
          key={idx}
          className="flex w-[min(100%,340px)] flex-none flex-col overflow-hidden rounded-t-full bg-surface lg:w-[calc(25%-18px)]"
        >
          <div className="aspect-[4/5] w-full bg-surface-muted motion-safe:animate-pulse" />
          <div className="space-y-3 p-6">
            <div className="h-3 w-28 animate-pulse rounded bg-accent/10" />
            <div className="h-7 w-3/4 animate-pulse rounded bg-accent/10" />
            <div className="h-10 w-full animate-pulse rounded bg-accent/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface FeaturedProductsEmptyProps {
  hasError: boolean;
  onRetry: () => void;
}

export function FeaturedProductsEmpty({
  hasError,
  onRetry,
}: FeaturedProductsEmptyProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-16 text-center">
      <p className="text-sm text-[var(--secondary)]">
        {hasError
          ? "Unable to load featured products right now."
          : "No featured products available at the moment."}
      </p>
      {hasError && (
        <Button
          type="button"
          variant="outline"
          onClick={onRetry}
          className="mt-4 rounded-full text-xs uppercase tracking-wider"
        >
          Retry
        </Button>
      )}
    </div>
  );
}
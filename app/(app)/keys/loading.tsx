import { Skeleton } from "@/components/ui/skeleton";

export default function KeysLoading() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <Skeleton className="h-9 w-[140px] mb-2" />
          <Skeleton className="h-5 w-[340px]" />
        </div>
        <Skeleton className="h-10 w-[130px] rounded-md" />
      </div>

      {/* Table */}
      <div className="mt-8 rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
        {/* Table header */}
        <div className="bg-zinc-50 dark:bg-zinc-900 px-4 py-3 flex gap-4">
          <Skeleton className="h-4 w-[120px]" />
          <Skeleton className="h-4 w-[160px]" />
          <Skeleton className="h-4 w-[80px]" />
          <Skeleton className="h-4 w-[80px]" />
          <Skeleton className="h-4 w-[100px]" />
        </div>
        {/* Table rows */}
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="px-4 py-4 flex gap-4 border-t border-zinc-100 dark:border-zinc-800"
          >
            <Skeleton className="h-4 w-[120px]" />
            <Skeleton className="h-4 w-[160px]" />
            <Skeleton className="h-4 w-[80px]" />
            <Skeleton className="h-4 w-[80px]" />
            <Skeleton className="h-4 w-[100px]" />
          </div>
        ))}
      </div>
    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";

export default function TeamSettingsLoading() {
  return (
    <div className="space-y-6">
      <div>
        <Skeleton className="h-7 w-[200px] mb-2" />
        <Skeleton className="h-5 w-[340px]" />
      </div>

      {/* Clerk widget placeholder */}
      <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 p-6">
        <div className="space-y-4">
          <Skeleton className="h-6 w-[160px]" />
          <Skeleton className="h-px w-full" />
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <div className="flex-1 space-y-1">
                <Skeleton className="h-4 w-[180px]" />
                <Skeleton className="h-3 w-[220px]" />
              </div>
              <Skeleton className="h-8 w-[80px] rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

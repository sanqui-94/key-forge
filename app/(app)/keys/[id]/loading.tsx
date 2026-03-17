import { Skeleton } from "@/components/ui/skeleton";

export default function KeyDetailLoading() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Back + title */}
      <div className="flex items-center space-x-4">
        <Skeleton className="h-10 w-10 rounded-md" />
        <div>
          <Skeleton className="h-7 w-[200px] mb-2" />
          <Skeleton className="h-4 w-[260px]" />
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <div className="md:col-span-1 space-y-6">
          {/* Key Properties card */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
            <Skeleton className="h-4 w-[120px] mb-4" />
            <div className="space-y-4">
              <div>
                <Skeleton className="h-3 w-[50px] mb-2" />
                <Skeleton className="h-8 w-full rounded" />
              </div>
              <div>
                <Skeleton className="h-3 w-[40px] mb-2" />
                <Skeleton className="h-8 w-full rounded" />
              </div>
              <div>
                <Skeleton className="h-3 w-[50px] mb-2" />
                <div className="flex gap-1">
                  <Skeleton className="h-6 w-[50px] rounded" />
                  <Skeleton className="h-6 w-[50px] rounded" />
                </div>
              </div>
            </div>
          </div>

          {/* Timeline card */}
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
            <Skeleton className="h-4 w-[80px] mb-4" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex justify-between items-center">
                  <Skeleton className="h-4 w-[80px]" />
                  <Skeleton className="h-4 w-[90px]" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Usage logs */}
        <div className="md:col-span-2">
          <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
              <Skeleton className="h-4 w-[140px]" />
              <Skeleton className="h-3 w-[120px]" />
            </div>
            <div className="space-y-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 dark:border-zinc-800"
                >
                  <div className="flex items-center space-x-3">
                    <Skeleton className="w-2 h-2 rounded-full" />
                    <div className="space-y-1">
                      <Skeleton className="h-4 w-[180px]" />
                      <Skeleton className="h-3 w-[80px]" />
                    </div>
                  </div>
                  <Skeleton className="h-3 w-[120px]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

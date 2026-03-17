import { KeyIcon, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function KeyNotFound() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="max-w-md w-full text-center px-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 mb-6">
          <KeyIcon className="h-8 w-8 text-zinc-400" />
        </div>

        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
          Key not found
        </h2>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-8">
          The API key you&apos;re looking for doesn&apos;t exist or you
          don&apos;t have permission to view it.
        </p>

        <Button variant="outline" asChild>
          <Link href="/keys">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to API Keys
          </Link>
        </Button>
      </div>
    </div>
  );
}

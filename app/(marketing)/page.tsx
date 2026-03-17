import Link from "next/link";
import { Button } from "@/components/ui/button";
import { auth } from "@clerk/nextjs/server";
import {
  KeyIcon,
  Shield,
  Users,
  BarChart3,
  Zap,
  ArrowRight,
  Lock,
  Eye,
  Rocket,
} from "lucide-react";

export default async function LandingPage() {
  const { userId } = await auth();
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-teal-50 dark:from-indigo-950/30 dark:via-zinc-950 dark:to-teal-950/20" />
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-indigo-200/40 to-transparent rounded-full blur-3xl dark:from-indigo-500/10" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-teal-200/30 to-transparent rounded-full blur-3xl dark:from-teal-500/10" />
        </div>

        <div className="max-w-6xl mx-auto px-6 pt-24 pb-20 sm:pt-32 sm:pb-28 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800 bg-indigo-50/80 dark:bg-indigo-950/50 text-xs font-medium text-indigo-700 dark:text-indigo-300 mb-6">
            <Lock className="h-3 w-3" />
            Enterprise-grade API key management
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 max-w-3xl mx-auto leading-[1.1]">
            Secure API keys,{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-teal-400 bg-clip-text text-transparent">
              built for teams
            </span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Create, manage, and monitor your API keys with built-in team
            collaboration, real-time usage analytics, and granular access
            controls.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {!userId ? (
              <>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-600 hover:to-teal-500 text-white border-0 shadow-lg shadow-indigo-500/25 px-8 text-base"
                  asChild
                >
                  <Link href="/sign-up">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="px-8 text-base" asChild>
                  <Link href="/sign-in">Sign In</Link>
                </Button>
              </>
            ) : (
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-600 hover:to-teal-500 text-white border-0 shadow-lg shadow-indigo-500/25 px-8 text-base"
                asChild
              >
                <Link href="/dashboard">
                  Go to Dashboard
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            )}
          </div>

          <p className="mt-4 text-xs text-zinc-500">
            No credit card required · Set up in under 2 minutes
          </p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-28 bg-white dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Everything you need to manage API keys
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              From key creation to usage monitoring, Key Forge gives your team
              complete control.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Shield,
                title: "Secure by Default",
                description:
                  "Keys are SHA-256 hashed at creation. The raw key is shown once and never stored.",
                gradient: "from-indigo-500 to-indigo-600",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description:
                  "Organization support with role-based access — owners, admins, and members.",
                gradient: "from-violet-500 to-purple-600",
              },
              {
                icon: BarChart3,
                title: "Usage Analytics",
                description:
                  "Real-time dashboards with request counts, error rates, and usage trends.",
                gradient: "from-teal-500 to-emerald-600",
              },
              {
                icon: Zap,
                title: "Rate Limiting",
                description:
                  "Built-in rate limiting powered by Upstash Redis to protect your endpoints.",
                gradient: "from-amber-500 to-orange-600",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/50 p-6 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
              >
                <div
                  className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-md mb-4`}
                >
                  <feature.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="py-20 sm:py-28 bg-zinc-50 dark:bg-zinc-900/30 border-y border-zinc-200/60 dark:border-zinc-800/60"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Up and running in minutes
            </h2>
            <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Three simple steps to secure your API infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {[
              {
                step: "01",
                icon: Rocket,
                title: "Create your account",
                description:
                  "Sign up in seconds. Create an organization and invite your team members.",
              },
              {
                step: "02",
                icon: KeyIcon,
                title: "Generate API keys",
                description:
                  "Create keys with granular scopes (read, write, admin). Set expiration dates for added security.",
              },
              {
                step: "03",
                icon: Eye,
                title: "Monitor & manage",
                description:
                  "Track usage in real-time, revoke compromised keys instantly, and audit access patterns.",
              },
            ].map((item, i) => (
              <div key={item.step} className="relative text-center">
                {/* Connector line */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-px bg-gradient-to-r from-zinc-300 to-zinc-200 dark:from-zinc-700 dark:to-zinc-800" />
                )}
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 shadow-sm mb-5 relative">
                  <item.icon className="h-7 w-7 text-indigo-500 dark:text-indigo-400" />
                  <span className="absolute -top-2 -right-2 flex items-center justify-center w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-teal-400 text-[10px] font-bold text-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xs mx-auto">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-28 bg-white dark:bg-zinc-950">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="rounded-3xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-indigo-50/50 via-white to-teal-50/50 dark:from-indigo-950/20 dark:via-zinc-900 dark:to-teal-950/20 p-10 sm:p-14 shadow-xl shadow-zinc-200/50 dark:shadow-zinc-900/50">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Start managing your API keys today
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
              Join teams who trust Key Forge to secure their API infrastructure
              with enterprise-grade key management.
            </p>
            <div className="mt-8">
              {!userId ? (
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-600 hover:to-teal-500 text-white border-0 shadow-lg shadow-indigo-500/25 px-10 text-base"
                  asChild
                >
                  <Link href="/sign-up">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-indigo-500 to-teal-400 hover:from-indigo-600 hover:to-teal-500 text-white border-0 shadow-lg shadow-indigo-500/25 px-10 text-base"
                  asChild
                >
                  <Link href="/dashboard">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { OrganizationProfile } from "@clerk/nextjs";

export default function TeamSettingsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Team Management</h1>
                <p className="text-zinc-500 dark:text-zinc-400">
                    Invite members, assign roles, and manage your organization.
                </p>
            </div>

            <OrganizationProfile
                routing="hash"
                appearance={{
                    elements: {
                        rootBox: "w-full",
                        cardBox: "shadow-none w-full",
                        card: "shadow-none border border-zinc-200 dark:border-zinc-800 w-full",
                    },
                }}
            />
        </div>
    );
}

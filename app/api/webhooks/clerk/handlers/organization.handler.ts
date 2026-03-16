import { OrganizationWebhookEvent } from '@clerk/nextjs/server'
import {
    upsertOrganization,
    deleteOrganization,
} from '@/lib/services/organization.service'

export async function handleOrganizationCreatedOrUpdated(
    evt: OrganizationWebhookEvent
): Promise<Response | null> {
    if (evt.type === 'organization.deleted') {
        return null
    }

    const { id, name, slug } = evt.data

    await upsertOrganization({
        id,
        name,
        slug: slug || null,
    })

    console.log(`Organization ${id} was ${evt.type}`)
    return null
}

export async function handleOrganizationDeleted(
    evt: OrganizationWebhookEvent
): Promise<Response | null> {
    const { id } = evt.data

    if (id) {
        await deleteOrganization(id)
        console.log(`Organization ${id} was deleted`)
    }

    return null
}

import { OrganizationMembershipWebhookEvent } from '@clerk/nextjs/server'
import {
    upsertOrganizationMember,
    deleteOrganizationMember,
} from '@/lib/services/organization.service'

export async function handleMembershipCreatedOrUpdated(
    evt: OrganizationMembershipWebhookEvent
): Promise<Response | null> {
    const { organization, public_user_data, role } = evt.data

    if (organization && public_user_data && role) {
        await upsertOrganizationMember({
            organizationId: organization.id,
            userId: public_user_data.user_id,
            role,
        })
        console.log(
            `Membership for User ${public_user_data.user_id} in Org ${organization.id} was ${evt.type}`
        )
    }

    return null
}

export async function handleMembershipDeleted(
    evt: OrganizationMembershipWebhookEvent
): Promise<Response | null> {
    const { organization, public_user_data } = evt.data

    if (organization && public_user_data) {
        await deleteOrganizationMember(organization.id, public_user_data.user_id)
        console.log(
            `Membership for User ${public_user_data.user_id} in Org ${organization.id} was deleted`
        )
    }

    return null
}

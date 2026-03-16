import { UserWebhookEvent } from '@clerk/nextjs/server'
import { upsertUser } from '@/lib/services/user.service'

export async function handleUserEvent(evt: UserWebhookEvent): Promise<Response | null> {
    if (evt.type === 'user.deleted') {
        // We don't delete users from our DB; handle if needed in future
        return null
    }

    const { id, email_addresses, primary_email_address_id } = evt.data
    const primaryEmail = email_addresses.find(
        (email: { id: string }) => email.id === primary_email_address_id
    )

    if (!primaryEmail) {
        return new Response('Error: no primary email found', { status: 400 })
    }

    await upsertUser({
        id,
        email: primaryEmail.email_address,
    })

    console.log(`User ${id} was ${evt.type}`)
    return null
}

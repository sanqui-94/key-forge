import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import { handleUserEvent } from './handlers/user.handler'
import {
    handleOrganizationCreatedOrUpdated,
    handleOrganizationDeleted,
} from './handlers/organization.handler'
import {
    handleMembershipCreatedOrUpdated,
    handleMembershipDeleted,
} from './handlers/membership.handler'

export async function POST(req: Request) {
    const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

    if (!WEBHOOK_SECRET) {
        throw new Error(
            'Please add CLERK_WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local'
        )
    }

    // Verify Svix headers
    const headerPayload = await headers()
    const svix_id = headerPayload.get('svix-id')
    const svix_timestamp = headerPayload.get('svix-timestamp')
    const svix_signature = headerPayload.get('svix-signature')

    if (!svix_id || !svix_timestamp || !svix_signature) {
        return new Response('Error occured -- no svix headers', { status: 400 })
    }

    // Verify payload
    const payload = await req.json()
    const body = JSON.stringify(payload)
    const wh = new Webhook(WEBHOOK_SECRET)

    let evt: WebhookEvent

    try {
        evt = wh.verify(body, {
            'svix-id': svix_id,
            'svix-timestamp': svix_timestamp,
            'svix-signature': svix_signature,
        }) as WebhookEvent
    } catch (err) {
        console.error('Error verifying webhook:', err)
        return new Response('Error occured', { status: 400 })
    }

    // Dispatch to handler
    try {
        const result = await dispatch(evt)
        if (result) return result
    } catch (error) {
        console.error(`Error handling webhook ${evt.type}:`, error)
        return new Response('Error updating database', { status: 500 })
    }

    return new Response('', { status: 200 })
}

async function dispatch(evt: WebhookEvent): Promise<Response | null> {
    switch (evt.type) {
        case 'user.created':
        case 'user.updated':
            return handleUserEvent(evt)

        case 'organization.created':
        case 'organization.updated':
            return handleOrganizationCreatedOrUpdated(evt)

        case 'organization.deleted':
            return handleOrganizationDeleted(evt)

        case 'organizationMembership.created':
        case 'organizationMembership.updated':
            return handleMembershipCreatedOrUpdated(evt)

        case 'organizationMembership.deleted':
            return handleMembershipDeleted(evt)

        default:
            console.log(`Unhandled webhook event: ${evt.type}`)
            return null
    }
}

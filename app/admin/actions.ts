'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export async function loginAdmin(prevState: any, formData: FormData) {
    const password = formData.get('password') as string
    const masterPassword = process.env.ADMIN_PASSWORD

    // Simple hardcoded check against env var
    if (password === masterPassword) {
        const cookieStore = await cookies()
        // Set cookie
        await cookieStore.set('admin_session', 'true', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 60 * 60 * 24 * 7, // 1 week
        })
    } else {
        return { error: 'Senha incorreta' }
    }

    // Redirect must be outside try/catch/if block in Server Actions if it throws? 
    // Actually redirect throws NEXT_REDIRECT error, so it should be last.
    redirect('/admin/dashboard')
}

export async function logoutAdmin() {
    const cookieStore = await cookies()
    cookieStore.delete('admin_session')
    redirect('/admin/login')
}

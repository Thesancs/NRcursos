'use client'

import { useActionState } from 'react'
import { loginAdmin } from '../actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card'
import { Lock } from 'lucide-react'

const initialState = {
    error: '',
}

export default function AdminLogin() {
    const [state, formAction, isPending] = useActionState(loginAdmin, initialState)

    return (
        <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-destructive/5 via-background to-background" />

            <Card className="w-full max-w-sm border-destructive/20 shadow-2xl shadow-destructive/5 z-10">
                <CardHeader className="text-center">
                    <div className="mx-auto w-12 h-12 bg-destructive/10 rounded-xl flex items-center justify-center mb-4 ring-1 ring-destructive/20">
                        <Lock className="w-6 h-6 text-destructive" />
                    </div>
                    <CardTitle className="text-2xl">Acesso Admin</CardTitle>
                    <CardDescription>Esta área é restrita.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form action={formAction} className="space-y-4">
                        <div className="space-y-2">
                            <Input
                                name="password"
                                type="password"
                                placeholder="Senha Mestra"
                                required
                                className="bg-secondary/50 focus:bg-background border-transparent placeholder:text-muted-foreground/50"
                            />
                        </div>
                        {state?.error && (
                            <p className="text-sm text-destructive text-center font-medium bg-destructive/10 p-2 rounded animate-in fade-in slide-in-from-top-1">
                                {state.error}
                            </p>
                        )}
                        <Button type="submit" className="w-full bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg shadow-destructive/20" disabled={isPending}>
                            {isPending ? "Verificando..." : "Acessar Painel"}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}

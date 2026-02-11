"use client"

import { useState } from "react"
import { createSupabaseClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Loader2, Mail, GraduationCap } from "lucide-react"
import Link from "next/link"
import { getURL } from "@/lib/utils"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [fullName, setFullName] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const supabase = createSupabaseClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        shouldCreateUser: true,
        data: {
          full_name: fullName,
        },
        emailRedirectTo: `${getURL()}auth/callback?next=/dashboard`,
      },
    })

    if (error) {
      alert(error.message)
    } else {
      setSent(true)
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-background">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full bg-background -z-10" />
      <div className="absolute -top-[10%] -left-[10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px]" />
      <div className="absolute -bottom-[10%] -right-[10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-[440px] p-6 animate-in fade-in slide-in-from-bottom-12 duration-1000">
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 border-2 border-primary/20 mb-6 relative group bg-card">
            <div className="absolute -inset-1 bg-primary/20 blur opacity-0 group-hover:opacity-100 transition-opacity" />
            <GraduationCap className="w-8 h-8 text-primary relative" />
          </div>
          <h1 className="text-5xl font-heading font-black tracking-tighter mb-2 uppercase italic text-white">
            NR<span className="text-primary NOT-italic">.</span>PLATFORM
          </h1>
          <div className="h-1 w-20 bg-primary mx-auto" />
        </div>

        <Card className="border-l-4 border-primary bg-card/40 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
          <CardHeader className="space-y-1">
            <CardTitle className="text-3xl font-heading font-bold uppercase tracking-tight">Acesso</CardTitle>
            <CardDescription className="text-sm uppercase tracking-widest text-muted-foreground/60">
              {sent ? "Protocolo enviado" : "Identifique-se para proceder"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {sent ? (
              <div className="text-center space-y-8 py-6 animate-in zoom-in-95 duration-500">
                <div className="w-24 h-24 border border-primary/30 flex items-center justify-center mx-auto relative">
                  <div className="absolute inset-2 border border-primary/10" />
                  <Mail className="w-10 h-10 text-primary animate-pulse" />
                </div>
                <div className="space-y-3">
                  <p className="text-white font-bold text-xl uppercase tracking-tight">Verifique seu E-mail</p>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Um link seguro foi enviado para <br /><strong className="text-primary">{email}</strong>.
                  </p>
                </div>
                <Button variant="outline" onClick={() => setSent(false)} className="w-full h-14">
                  TENTAR NOVAMENTE
                </Button>
              </div>
            ) : (
              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">Nome Completo</label>
                    <div className="relative group">
                      <Input
                        placeholder="EX: JOÃO SILVA"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value.toUpperCase())}
                        className="h-14 bg-secondary/30 border-none focus:ring-1 focus:ring-primary text-white font-bold tracking-tight rounded-none"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground ml-1">E-mail Corporativo</label>
                    <div className="relative group">
                      <Input
                        type="email"
                        placeholder="EX: NOME@EMPRESA.COM"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-14 bg-secondary/30 border-none focus:ring-1 focus:ring-primary text-white font-bold tracking-tight rounded-none"
                        required
                      />
                    </div>
                  </div>
                </div>
                <Button type="submit" className="w-full h-14 text-sm font-black shadow-2xl transition-all hover:tracking-[0.1em]" disabled={loading}>
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "INICIAR SESSÃO"}
                </Button>
              </form>
            )}
          </CardContent>
          {!sent && (
            <CardFooter className="flex-col gap-6 text-center pb-8 border-t border-white/5 pt-6">
              <Link href="/admin/login" className="group flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors">
                <div className="w-4 h-[1px] bg-muted-foreground group-hover:bg-primary transition-colors" />
                Terminal Administrativo
              </Link>
            </CardFooter>
          )}
        </Card>
      </div>
    </div>
  )
}

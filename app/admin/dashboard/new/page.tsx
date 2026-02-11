"use client"

import { useState } from "react"
import { createCourse } from "../actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, BookPlus, Loader2, Cpu, Zap, HardHat, Search, Flame, ShieldCheck, Truck } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { cn } from "@/lib/utils"

const CATEGORIES = [
    { name: 'Segurança Elétrica', icon: <Zap className="w-4 h-4" /> },
    { name: 'Trabalho em Altura', icon: <HardHat className="w-4 h-4" /> },
    { name: 'Espaços Confinados', icon: <Search className="w-4 h-4" /> },
    { name: 'Máquinas e Equipamentos', icon: <Cpu className="w-4 h-4" /> },
    { name: 'Combate a Incêndio', icon: <Flame className="w-4 h-4" /> },
    { name: 'EPIs', icon: <ShieldCheck className="w-4 h-4" /> },
    { name: 'Transporte e Movimentação', icon: <Truck className="w-4 h-4" /> },
    { name: 'Geral', icon: <BookPlus className="w-4 h-4" /> },
]

export default function NewCoursePage() {
    const [loading, setLoading] = useState(false)
    const [selectedCategory, setSelectedCategory] = useState("Geral")
    const router = useRouter()

    async function handleSubmit(formData: FormData) {
        setLoading(true)
        // Add category explicitly to formData since we're using a custom selector
        formData.append('category', selectedCategory)

        try {
            await createCourse(formData)
            router.push('/admin/dashboard')
        } catch (error: any) {
            alert(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-background p-6 md:p-12">
            <div className="max-w-[800px] mx-auto space-y-12">
                <Link href="/admin/dashboard" className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-primary transition-all">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Terminal
                </Link>

                <div className="space-y-2 border-l-2 border-primary/20 pl-8">
                    <h1 className="text-5xl font-heading font-black uppercase tracking-tighter text-white">Criar <span className="text-primary italic">Protocolo</span></h1>
                    <p className="text-muted-foreground font-medium">Inicialize um novo módulo formativo no banco de dados central.</p>
                </div>

                <form action={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    <div className="lg:col-span-2 space-y-8">
                        <Card className="border-white/5 bg-card/60 backdrop-blur-3xl">
                            <CardHeader className="border-b border-white/5 pb-8">
                                <CardTitle className="text-xl uppercase tracking-widest font-black">Configurazione Base</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-8 space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Título do Curso</label>
                                    <Input
                                        name="title"
                                        placeholder="EX: NR10 - SISTEMA DE SEGURANÇA"
                                        required
                                        className="h-14 bg-secondary/30 focus:bg-background border-none text-white font-bold tracking-tight text-lg rounded-none"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Visibilidade Inicial</label>
                                    <div className="flex items-center space-x-4 p-6 bg-secondary/20 border border-white/5 group hover:border-primary/20 transition-all cursor-pointer">
                                        <input
                                            type="checkbox"
                                            name="is_published"
                                            id="is_published"
                                            className="w-6 h-6 bg-background border-white/10 text-primary focus:ring-primary accent-primary cursor-pointer shrink-0"
                                        />
                                        <label
                                            htmlFor="is_published"
                                            className="text-sm font-bold leading-tight cursor-pointer uppercase tracking-tight"
                                        >
                                            Publicação Imediata
                                            <p className="text-[10px] text-muted-foreground mt-1 font-medium tracking-widest opacity-60">O módulo será visível aos usuários instantaneamente.</p>
                                        </label>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <div className="flex gap-4">
                            <Button type="submit" className="flex-1 h-16 text-sm font-black shadow-2xl uppercase tracking-widest" disabled={loading}>
                                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "INIT PROTOCOL"}
                            </Button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Dipartimento</h3>
                        <div className="grid grid-cols-1 gap-2">
                            {CATEGORIES.map((cat) => (
                                <button
                                    key={cat.name}
                                    type="button"
                                    onClick={() => setSelectedCategory(cat.name)}
                                    className={cn(
                                        "flex items-center gap-3 p-4 text-[10px] font-black uppercase tracking-widest transition-all text-left",
                                        selectedCategory === cat.name
                                            ? "bg-primary text-black"
                                            : "bg-white/5 border border-white/10 text-muted-foreground hover:border-primary/50"
                                    )}
                                >
                                    {cat.icon}
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

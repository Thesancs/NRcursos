import { createSupabaseAdmin } from "@/lib/supabase/admin"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, BookOpen, Eye, EyeOff, Trash2, ArrowRight, LogOut, Terminal, Activity } from "lucide-react"
import Link from "next/link"
import { logoutAdmin } from "../actions"
import { toggleCourseVisibility, deleteCourse } from "./actions"
import { cn } from "@/lib/utils"

export default async function AdminDashboard() {
    const supabase = createSupabaseAdmin()

    const { data: courses } = await supabase
        .from('courses')
        .select('*, lessons(count)')
        .order('created_at', { ascending: false })

    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* Admin Navbar */}
            <nav className="border-b border-white/5 bg-card/80 backdrop-blur-3xl sticky top-0 z-50">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 border border-primary/20 flex items-center justify-center bg-background shadow-[0_0_15px_rgba(212,175,55,0.05)]">
                            <Terminal className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <span className="font-heading font-black text-xl tracking-tighter uppercase italic">Centro<span className="text-primary NOT-italic">.</span>De Controle</span>
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[9px] text-muted-foreground uppercase tracking-[0.2em] font-bold">Acesso Administrativo Privilegiado</span>
                            </div>
                        </div>
                    </div>
                    <form action={logoutAdmin}>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive group transition-all">
                            <LogOut className="w-4 h-4 mr-2 opacity-50 group-hover:opacity-100" />
                            ENCERRAR
                        </Button>
                    </form>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-12">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 border-l-2 border-primary/20 pl-8">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2 text-primary font-bold text-[10px] uppercase tracking-[0.3em]">
                            <Activity className="w-3 h-3" />
                            Gestão de Conteúdo
                        </div>
                        <h1 className="text-5xl font-heading font-black uppercase tracking-tighter text-white">Gestão <span className="text-primary italic">De Cursos</span></h1>
                        <p className="text-muted-foreground font-medium max-w-md">Administração centralizada do catálogo formativo e dos protocolos de segurança.</p>
                    </div>
                    <Link href="/admin/dashboard/new">
                        <Button className="h-14 px-10 shadow-[0_0_30px_rgba(212,175,55,0.15)] hover:shadow-[0_0_40px_rgba(212,175,55,0.25)]">
                            <Plus className="w-5 h-5 mr-3" />
                            NOVO PROTOCOLO
                        </Button>
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1px bg-white/5 border border-white/5 shadow-2xl overflow-hidden">
                    {courses?.map((course) => (
                        <div key={course.id} className="group bg-background relative overflow-hidden transition-all hover:z-10">
                            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none" />

                            <div className="p-8 flex flex-col h-full border-r border-b border-white/5 last:border-r-0">
                                <div className="flex justify-between items-start mb-10">
                                    <div className={cn(
                                        "px-3 py-1 text-[9px] font-black uppercase tracking-[0.2em] border",
                                        course.is_published
                                            ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/20"
                                            : "bg-yellow-500/5 text-yellow-500 border-yellow-500/20"
                                    )}>
                                        {course.is_published ? "Ativo" : "Draft"}
                                    </div>
                                    <div className="flex gap-1">
                                        <form action={async () => {
                                            'use server'
                                            await toggleCourseVisibility(course.id, course.is_published)
                                        }}>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                                                {course.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                            </Button>
                                        </form>
                                        <form action={async () => {
                                            'use server'
                                            await deleteCourse(course.id)
                                        }}>
                                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </form>
                                    </div>
                                </div>

                                <div className="mb-12 space-y-3">
                                    <h3 className="text-2xl font-heading font-black uppercase tracking-tight text-white group-hover:text-primary transition-colors leading-tight">
                                        {course.title}
                                    </h3>
                                    <div className="flex items-center gap-4 text-[10px] font-bold tracking-widest text-muted-foreground uppercase opacity-60">
                                        <BookOpen className="w-3 h-3" />
                                        <span>{course.lessons?.[0]?.count || 0} Módulos Registrados</span>
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <Link href={`/admin/dashboard/course/${course.id}`}>
                                        <Button variant="outline" className="w-full h-12 justify-between group/btn text-[10px] font-black uppercase tracking-widest border-primary/20 hover:border-primary">
                                            Gerenciar Aulas
                                            <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {(!courses || courses.length === 0) && (
                        <div className="col-span-full py-32 text-center bg-card/5 border-white/5">
                            <div className="w-20 h-20 border border-white/10 flex items-center justify-center mx-auto mb-6 opacity-20">
                                <BookOpen className="w-8 h-8 text-primary" />
                            </div>
                            <h2 className="text-xl font-heading font-black uppercase tracking-tight text-white/50">Catálogo Vazio</h2>
                            <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mt-2 mb-8 opacity-40">Inicie a configuração agora</p>
                            <Link href="/admin/dashboard/new">
                                <Button className="h-12 px-8">
                                    <Plus className="w-4 h-4 mr-2" />
                                    CRIAR PRIMEIRO
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

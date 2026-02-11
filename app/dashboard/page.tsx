import { createSupabaseServer } from "@/lib/supabase/server"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BookOpen, LogOut, PlayCircle, GraduationCap, Zap, ShieldCheck, Flame, HardHat, Truck, Cpu, Search } from "lucide-react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { cn } from "@/lib/utils"

export default async function StudentDashboard({
    searchParams
}: {
    searchParams: Promise<{ category?: string }>
}) {
    const { category: activeCategory } = await searchParams
    const supabase = await createSupabaseServer()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/')

    const { data: courses } = await supabase
        .from('courses')
        .select('*, lessons(count)')
        .eq('is_published', true)
        .order('created_at', { ascending: false })

    // Grouping and Filtering
    const categories = Array.from(new Set(courses?.map(c => c.category) || []))
    const filteredCourses = activeCategory
        ? courses?.filter(c => c.category === activeCategory)
        : courses

    const getIcon = (cat: string) => {
        const iconClasses = "w-6 h-6 icon-3d text-primary"
        switch (cat) {
            case 'Segurança Elétrica': return <Zap className={iconClasses} />
            case 'Trabalho em Altura': return <HardHat className={iconClasses} />
            case 'Espaços Confinados': return <Search className={iconClasses} />
            case 'Máquinas e Equipamentos': return <Cpu className={iconClasses} />
            case 'Combate a Incêndio': return <Flame className={iconClasses} />
            case 'EPIs': return <ShieldCheck className={iconClasses} />
            case 'Transporte e Movimentação': return <Truck className={iconClasses} />
            default: return <BookOpen className={iconClasses} />
        }
    }

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
            {/* Student Navbar */}
            <nav className="border-b border-white/5 bg-card/50 backdrop-blur-3xl sticky top-0 z-50">
                <div className="container mx-auto px-6 h-24 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <div className="w-12 h-12 border border-primary/20 flex items-center justify-center bg-card shadow-[0_0_20px_rgba(255,193,7,0.1)] group">
                            <GraduationCap className="w-6 h-6 text-primary icon-3d" />
                        </div>
                        <div className="hidden sm:block">
                            <span className="font-heading font-black text-2xl block leading-none tracking-tighter uppercase italic">
                                NR<span className="text-primary NOT-italic">.</span>HUB
                            </span>
                            <span className="text-[10px] text-muted-foreground uppercase tracking-[0.3em] font-black opacity-50">Protocolo do Aluno</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-8">
                        <div className="hidden md:flex flex-col items-end border-r border-white/10 pr-8">
                            <span className="text-[10px] uppercase tracking-widest font-black text-primary mb-1">Sessão Ativa</span>
                            <span className="text-sm font-bold text-white tracking-tight">{user.user_metadata?.full_name || user.email}</span>
                        </div>
                        <form action={async () => {
                            'use server'
                            const supabase = await createSupabaseServer()
                            await supabase.auth.signOut()
                            redirect('/')
                        }}>
                            <Button variant="ghost" size="icon" className="hover:text-destructive group transition-all">
                                <LogOut className="w-5 h-5 opacity-40 group-hover:opacity-100 transition-opacity" />
                            </Button>
                        </form>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-16">
                <div className="mb-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
                    <div className="space-y-4">
                        <div className="inline-flex items-center gap-2 px-3 py-1 border border-primary/20 bg-primary/5 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
                            <div className="w-2 h-2 bg-primary animate-pulse" />
                            Status: Operacional
                        </div>
                        <h1 className="text-6xl sm:text-7xl font-heading font-black leading-[0.9] uppercase tracking-tighter text-white italic">
                            Evolução <br />
                            <span className="text-primary NOT-italic">Profissional</span>
                        </h1>
                        <p className="text-muted-foreground max-w-lg text-lg font-medium leading-relaxed border-l-2 border-white/5 pl-6 pt-2">
                            Sistema centralizado de formação técnica e conformidade normativa. Selecione um departamento para iniciar.
                        </p>
                    </div>

                    {/* HUD de Acesso Rápido (Categorias) */}
                    <div className="space-y-6 lg:border-l lg:border-white/5 lg:pl-12">
                        <h2 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground/40">Departamentos Técnicos</h2>

                        <div className="flex flex-wrap gap-2">
                            <Link href="/dashboard">
                                <Button
                                    variant={!activeCategory ? "default" : "outline"}
                                    className={cn(
                                        "h-10 px-6 transition-all font-black text-[10px] uppercase tracking-widest border-2",
                                        !activeCategory
                                            ? "bg-primary text-black border-primary hover:bg-black hover:text-white hover:border-white/20"
                                            : "bg-white/5 text-muted-foreground border-transparent hover:border-primary hover:text-primary"
                                    )}
                                >
                                    TODOS
                                </Button>
                            </Link>
                            {categories.map((cat) => (
                                <Link key={cat} href={`/dashboard?category=${cat}`}>
                                    <Button
                                        variant={activeCategory === cat ? "default" : "outline"}
                                        className={cn(
                                            "h-10 px-6 transition-all font-black text-[10px] uppercase tracking-widest gap-2 border-2",
                                            activeCategory === cat
                                                ? "bg-primary text-black border-primary hover:bg-black hover:text-white hover:border-white/20"
                                                : "bg-white/5 text-muted-foreground border-transparent hover:border-primary hover:text-primary"
                                        )}
                                    >
                                        {cat}
                                    </Button>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Grid de Cursos */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-1px bg-white/5 border border-white/5 shadow-2xl overflow-hidden">
                    {filteredCourses?.map((course) => (
                        <div key={course.id} className="group bg-background relative overflow-hidden transition-all hover:z-10">
                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-[0.02] transition-opacity pointer-events-none" />

                            <div className="p-10 flex flex-col h-full border-r border-b border-white/5 last:border-r-0">
                                <div className="flex items-start justify-between mb-12">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 bg-white/5 border border-white/10 flex items-center justify-center relative overflow-hidden group-hover:border-primary/50 transition-all">
                                            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {getIcon(course.category)}
                                        </div>
                                        <div className="space-y-1">
                                            <span className="text-primary font-black text-[9px] uppercase tracking-[0.3em] block">DEPARTAMENTO</span>
                                            <span className="text-white font-bold text-[10px] uppercase tracking-widest">{course.category}</span>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                        <span className="text-[9px] font-black text-primary uppercase tracking-widest">Acessar</span>
                                        <PlayCircle className="w-5 h-5 text-primary icon-3d" />
                                    </div>
                                </div>

                                <div className="space-y-4 mb-16">
                                    <h3 className="text-3xl font-heading font-black leading-[1.1] uppercase tracking-tight text-white group-hover:text-primary transition-colors">
                                        {course.title.split(' - ').length > 1 ? (
                                            <>
                                                <span className="text-primary NOT-italic opacity-50 block mb-1 text-sm tracking-[0.2em]">{course.title.split(' - ')[0]}</span>
                                                {course.title.split(' - ')[1]}
                                            </>
                                        ) : (
                                            course.title
                                        )}
                                    </h3>
                                    <div className="flex items-center gap-4 text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                                        <BookOpen className="w-3 h-3 text-primary/40" />
                                        <span>{course.lessons?.[0]?.count || 0} MODULOS COMPLETOS</span>
                                    </div>
                                </div>

                                <div className="mt-auto">
                                    <Link href={`/dashboard/course/${course.id}`}>
                                        <Button className="w-full h-14 bg-primary text-black border-2 border-primary hover:bg-black hover:text-white hover:border-white/20 transition-all group/btn font-black text-xs uppercase tracking-[0.2em]">
                                            INICIAR TREINAMENTO
                                        </Button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}

                    {(!filteredCourses || filteredCourses.length === 0) && (
                        <div className="col-span-full py-32 text-center bg-card/10 border-white/5">
                            <div className="w-24 h-24 border border-dashed border-white/10 flex items-center justify-center mx-auto mb-8 opacity-20">
                                <BookOpen className="w-10 h-10 text-primary" />
                            </div>
                            <h2 className="text-2xl font-heading font-black uppercase tracking-tighter text-white opacity-50">Nenhum protocolo encontrado</h2>
                            <p className="text-muted-foreground max-w-xs mx-auto text-sm mt-4 font-medium uppercase tracking-widest opacity-40">
                                O sistema está aguardando novos dados técnicos.
                            </p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    )
}

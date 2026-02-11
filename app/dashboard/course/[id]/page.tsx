import { createSupabaseServer } from "@/lib/supabase/server"
import { Button } from "@/components/ui/button"
import { Play, ArrowLeft, List, Monitor, Download, Shield, Activity } from "lucide-react"
import Link from "next/link"
import { notFound, redirect } from "next/navigation"
import { cn } from "@/lib/utils"

interface PageProps {
    params: Promise<{ id: string }>
    searchParams: Promise<{ lesson?: string }>
}

export default async function CoursePlayerPage({ params, searchParams }: PageProps) {
    const { id: courseId } = await params
    const { lesson: activeLessonId } = await searchParams

    const supabase = await createSupabaseServer()
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/')

    // Fetch course details
    const { data: course } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .eq('is_published', true)
        .single()

    if (!course) notFound()

    // Fetch lessons
    const { data: lessons } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_id', courseId)
        .order('position', { ascending: true })

    if (!lessons || lessons.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center flex-col gap-8 bg-background">
                <div className="w-20 h-20 border border-white/5 flex items-center justify-center">
                    <Monitor className="w-10 h-10 text-primary opacity-20" />
                </div>
                <h1 className="text-xl font-bold uppercase tracking-widest text-white/50">Nenhum módulo disponível.</h1>
                <Link href="/dashboard"><Button variant="outline">ESCAPE</Button></Link>
            </div>
        )
    }

    // Determine active lesson
    const activeLesson = activeLessonId
        ? lessons.find(l => l.id === activeLessonId) || lessons[0]
        : lessons[0]

    return (
        <div className="min-h-screen bg-black text-foreground flex flex-col selection:bg-primary selection:text-black">
            {/* Cinematic Header */}
            <header className="h-24 border-b border-white/5 bg-background flex items-center px-6 md:px-12 justify-between sticky top-0 z-50">
                <div className="flex items-center gap-8 truncate">
                    <Link href="/dashboard" className="w-12 h-12 flex items-center justify-center border border-white/10 hover:border-primary transition-all group">
                        <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                    </Link>
                    <div className="truncate space-y-1">
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em]">Protocolo Ativo</span>
                        </div>
                        <h1 className="font-heading font-black text-xl uppercase tracking-tighter text-white truncate">{course.title}</h1>
                    </div>
                </div>

                <div className="hidden sm:flex items-center gap-6">
                    <div className="flex flex-col items-end">
                        <span className="text-[9px] font-black text-muted-foreground uppercase tracking-widest leading-none mb-1">Departamento</span>
                        <span className="text-sm font-bold text-white uppercase tracking-tight">{course.category}</span>
                    </div>
                    <div className="w-10 h-10 bg-primary/10 flex items-center justify-center ring-1 ring-primary/20">
                        <Shield className="w-5 h-5 text-primary" />
                    </div>
                </div>
            </header>

            <div className="flex-1 flex flex-col xl:flex-row overflow-hidden">
                {/* Main Content: Cinematic Player */}
                <main className="flex-1 overflow-y-auto bg-background flex flex-col">
                    <div className="w-full aspect-video bg-black relative shadow-[0_0_100px_rgba(0,0,0,1)] z-10">
                        <iframe
                            src={`https://www.youtube.com/embed/${activeLesson.youtube_video_id}?autoplay=0&rel=0&modestbranding=1&color=white`}
                            title={activeLesson.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full border-0"
                        />
                    </div>

                    <div className="p-8 md:p-16 max-w-5xl">
                        <div className="space-y-12">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-white/5">
                                <div className="space-y-4">
                                    <div className="inline-block px-3 py-1 bg-primary/5 border border-primary/20 text-primary text-[9px] font-black uppercase tracking-[0.3em]">
                                        Módulo {lessons.indexOf(activeLesson) + 1} // {lessons.length}
                                    </div>
                                    <h2 className="text-5xl font-heading font-black uppercase tracking-tighter text-white italic leading-none">
                                        {activeLesson.title}
                                    </h2>
                                </div>
                                <div className="flex gap-4">
                                    <Button variant="outline" className="h-14 px-8 border-white/10 hover:border-primary/50 text-[10px] font-black uppercase tracking-widest gap-2">
                                        <Download className="w-4 h-4" />
                                        Protocolo PDF
                                    </Button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                                <div className="md:col-span-2 space-y-6">
                                    <h3 className="text-[10px] font-black text-primary uppercase tracking-[0.4em]">Descrição Técnica</h3>
                                    <div className="text-muted-foreground text-lg font-medium leading-relaxed space-y-4">
                                        <p>Nesta unidade técnica de formação para <span className="text-white">{course.title}</span>, abordaremos os procedimentos de segurança padrão e requisitos normativos vigentes.</p>
                                        <p className="border-l-2 border-primary/20 pl-6 py-2 italic">A conformidade total com as instruções apresentadas neste módulo é obrigatória para a certificação operacional.</p>
                                    </div>
                                </div>
                                <div className="bg-white/5 border border-white/5 p-8 space-y-6">
                                    <h4 className="text-[9px] font-black uppercase tracking-widest text-primary">Informações do Módulo</h4>
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Tipo</span>
                                            <span className="text-[10px] uppercase font-bold text-white">Video Aula</span>
                                        </div>
                                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                                            <span className="text-[10px] uppercase font-bold text-muted-foreground">Acesso</span>
                                            <span className="text-[10px] uppercase font-bold text-emerald-500">Verificado</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Sidebar: Tactical Lesson List */}
                <aside className="w-full xl:w-[450px] border-l border-white/5 bg-background shadow-2xl z-20 overflow-y-auto">
                    <div className="p-8 border-b border-white/5 flex items-center justify-between sticky top-0 bg-background/90 backdrop-blur-md z-10">
                        <div className="flex items-center gap-3">
                            <List className="w-4 h-4 text-primary" />
                            <span className="font-black uppercase tracking-[0.2em] text-xs">Cronograma do Curso</span>
                        </div>
                        <span className="text-[10px] font-black text-muted-foreground opacity-50">{lessons.length} MÓDULOS</span>
                    </div>

                    <div className="p-4 space-y-px">
                        {lessons.map((lesson, index) => {
                            const isActive = lesson.id === activeLesson.id
                            return (
                                <Link
                                    key={lesson.id}
                                    href={`/dashboard/course/${courseId}?lesson=${lesson.id}`}
                                    className={cn(
                                        "flex items-center p-6 gap-6 transition-all group relative border border-transparent",
                                        isActive
                                            ? "bg-primary/5 border-primary/20"
                                            : "hover:bg-white/5 border-transparent"
                                    )}
                                >
                                    {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary" />}

                                    <div className={cn(
                                        "w-12 h-12 shrink-0 border flex items-center justify-center font-black text-xs transition-all",
                                        isActive
                                            ? "bg-primary text-black border-primary shadow-[0_0_15px_rgba(212,175,55,0.3)]"
                                            : "bg-background border-white/10 text-muted-foreground group-hover:border-primary group-hover:text-primary"
                                    )}>
                                        {(index + 1).toString().padStart(2, '0')}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className={cn(
                                            "font-black text-[10px] uppercase tracking-widest mb-1",
                                            isActive ? "text-primary" : "text-muted-foreground/60"
                                        )}>
                                            MÓDULO {(index + 1)}
                                        </p>
                                        <p className={cn(
                                            "font-bold text-sm tracking-tight transition-colors truncate",
                                            isActive ? "text-white" : "text-muted-foreground group-hover:text-white"
                                        )}>
                                            {lesson.title}
                                        </p>
                                    </div>

                                    {isActive ? (
                                        <div className="shrink-0">
                                            <Activity className="w-4 h-4 text-primary animate-pulse" />
                                        </div>
                                    ) : (
                                        <Play className="w-4 h-4 text-muted-foreground/20 group-hover:text-primary transition-colors shrink-0" />
                                    )}
                                </Link>
                            )
                        }
                        )}
                    </div>
                </aside>
            </div>
        </div>
    )
}

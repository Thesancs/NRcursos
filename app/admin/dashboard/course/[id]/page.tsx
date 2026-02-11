import { createSupabaseAdmin } from "@/lib/supabase/admin"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Video, Trash2, ArrowLeft, Terminal, ExternalLink, Play, Layers } from "lucide-react"
import Link from "next/link"
import { addLesson, deleteLesson } from "../../actions"
import { Input } from "@/components/ui/input"
import { notFound } from "next/navigation"

interface PageProps {
    params: Promise<{ id: string }>
}

export default async function CourseLessonsPage({ params }: PageProps) {
    const { id: courseId } = await params
    const supabase = createSupabaseAdmin()

    // Fetch course details
    const { data: course } = await supabase
        .from('courses')
        .select('*')
        .eq('id', courseId)
        .single()

    if (!course) notFound()

    // Fetch lessons for this course
    const { data: lessons } = await supabase
        .from('lessons')
        .select('*')
        .eq('course_id', courseId)
        .order('position', { ascending: true })

    return (
        <div className="min-h-screen bg-background text-foreground">
            <nav className="border-b border-white/5 bg-card/80 backdrop-blur-3xl sticky top-0 z-50">
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/admin/dashboard" className="w-10 h-10 border border-white/10 flex items-center justify-center hover:border-primary transition-all group">
                            <ArrowLeft className="w-5 h-5 text-muted-foreground group-hover:text-primary" />
                        </Link>
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 border border-primary/20 flex items-center justify-center bg-background shadow-[0_0_15px_rgba(212,175,55,0.05)]">
                                <Video className="w-5 h-5 text-primary" />
                            </div>
                            <div className="truncate max-w-[200px] md:max-w-md">
                                <span className="text-[10px] font-black text-primary uppercase tracking-[0.3em] block mb-1">Editando Protocolo</span>
                                <h1 className="font-heading font-black text-xl uppercase tracking-tighter text-white truncate">
                                    {course.title}
                                </h1>
                            </div>
                        </div>
                    </div>
                    <Link href="/admin/dashboard">
                        <Button variant="ghost" size="sm" className="hidden md:flex font-black tracking-widest text-[10px] uppercase">
                            <Terminal className="w-4 h-4 mr-2" />
                            TERMINAL
                        </Button>
                    </Link>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                    {/* Add Lesson Form */}
                    <div className="lg:col-span-1">
                        <Card className="border-l-4 border-primary bg-card/40 sticky top-32 shadow-2xl">
                            <CardHeader className="border-b border-white/5">
                                <CardTitle className="text-xl uppercase tracking-tight font-black">ADICIONAR MÓDULO</CardTitle>
                                <CardDescription className="text-[10px] font-bold uppercase tracking-widest opacity-60">Inserção de Novos Dados Tecnicos</CardDescription>
                            </CardHeader>
                            <CardContent className="pt-8">
                                <form action={addLesson} className="space-y-6">
                                    <input type="hidden" name="course_id" value={courseId} />
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">Título do Módulo</label>
                                        <Input name="title" placeholder="EX: INTRODUÇÃO NR10" required className="h-12 bg-secondary/30 border-none rounded-none text-white font-bold" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary ml-1">YouTube ID</label>
                                        <div className="relative group">
                                            <Input name="youtube_video_id" placeholder="EX: dQw4w9WgXcQ" required className="h-12 bg-secondary/30 border-none rounded-none text-white font-bold" />
                                        </div>
                                        <p className="text-[9px] text-muted-foreground uppercase tracking-widest px-1 opacity-50 font-bold">Código alfanumérico após `v=`</p>
                                    </div>
                                    <Button type="submit" className="w-full h-14 font-black uppercase tracking-widest mt-4">
                                        <Plus className="w-4 h-4 mr-3" />
                                        INJETAR MÓDULO
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Lessons List */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center justify-between border-b-2 border-primary/20 pb-4">
                            <h2 className="text-3xl font-heading font-black uppercase tracking-tighter text-white">Cronograma <span className="text-primary italic">De Módulos</span></h2>
                            <div className="px-3 py-1 bg-primary/10 border border-primary/20 text-primary text-[10px] font-black tracking-widest uppercase italic">
                                Total // {lessons?.length || 0}
                            </div>
                        </div>

                        <div className="space-y-px bg-white/5 border border-white/5 overflow-hidden shadow-2xl">
                            {lessons?.map((lesson, index) => (
                                <div key={lesson.id} className="group bg-background relative overflow-hidden transition-all hover:bg-card/20 border-b border-white/5 last:border-0 p-6 flex items-center gap-8">
                                    <div className="w-12 h-12 border border-white/10 flex items-center justify-center font-black text-xs text-muted-foreground group-hover:border-primary group-hover:text-primary transition-all">
                                        {(index + 1).toString().padStart(2, '0')}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-white uppercase tracking-tight text-lg truncate mb-1">{lesson.title}</h3>
                                        <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
                                            <span className="flex items-center gap-2">
                                                <Layers className="w-3 h-3 text-primary/40" />
                                                ID: {lesson.youtube_video_id}
                                            </span>
                                            <a
                                                href={`https://youtube.com/watch?v=${lesson.youtube_video_id}`}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="flex items-center gap-1 hover:text-primary transition-colors cursor-alias"
                                            >
                                                [ VIEW RAW ]
                                            </a>
                                        </div>
                                    </div>
                                    <form action={async () => {
                                        'use server'
                                        await deleteLesson(lesson.id, courseId)
                                    }}>
                                        <Button variant="ghost" size="icon" className="h-10 w-10 text-muted-foreground hover:text-destructive group-hover:opacity-100 transition-opacity">
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </form>
                                </div>
                            ))}

                            {(!lessons || lessons.length === 0) && (
                                <div className="text-center py-32 bg-card/5">
                                    <Video className="w-16 h-16 text-primary/10 mx-auto mb-4" />
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground opacity-40">Cronograma Vazio</p>
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </main>
        </div>
    )
}

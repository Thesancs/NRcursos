'use server'

import { createSupabaseAdmin } from '@/lib/supabase/admin'
import { revalidatePath } from 'next/cache'

/**
 * Shared error handling wrapper for database operations
 */
async function performDbOperation(operation: (supabase: any) => Promise<{ error: any }>, path?: string[]) {
    const supabase = createSupabaseAdmin()
    try {
        const { error } = await operation(supabase)
        if (error) throw new Error(error.message)

        if (path) {
            path.forEach(p => revalidatePath(p))
        }
    } catch (err: any) {
        console.error('DB_OPERATION_FAILED:', err.message)
        throw err
    }
}

export async function createCourse(formData: FormData) {
    const title = formData.get('title') as string
    const category = formData.get('category') as string || 'Geral'
    const is_published = formData.get('is_published') === 'on'

    await performDbOperation(
        (db) => db.from('courses').insert([{ title, category, is_published }]),
        ['/admin/dashboard', '/dashboard']
    )
}

export async function toggleCourseVisibility(courseId: string, currentStatus: boolean) {
    await performDbOperation(
        (db) => db.from('courses').update({ is_published: !currentStatus }).eq('id', courseId),
        ['/admin/dashboard', '/dashboard']
    )
}

export async function deleteCourse(courseId: string) {
    await performDbOperation(
        (db) => db.from('courses').delete().eq('id', courseId),
        ['/admin/dashboard', '/dashboard']
    )
}

export async function addLesson(formData: FormData) {
    const course_id = formData.get('course_id') as string
    const title = formData.get('title') as string
    const youtube_video_id = formData.get('youtube_video_id') as string

    await performDbOperation(
        (db) => db.from('lessons').insert([{ course_id, title, youtube_video_id }]),
        [`/admin/dashboard/course/${course_id}`, '/admin/dashboard', '/dashboard']
    )
}

export async function deleteLesson(lessonId: string, courseId: string) {
    await performDbOperation(
        (db) => db.from('lessons').delete().eq('id', lessonId),
        [`/admin/dashboard/course/${courseId}`, '/dashboard']
    )
}

export async function updateCourse(courseId: string, formData: FormData) {
    const title = formData.get('title') as string
    const category = formData.get('category') as string || 'Geral'
    const is_published = formData.get('is_published') === 'on'

    await performDbOperation(
        (db) => db.from('courses').update({ title, category, is_published }).eq('id', courseId),
        ['/admin/dashboard', `/admin/dashboard/course/${courseId}`, '/dashboard']
    )
}

export async function updateLesson(lessonId: string, courseId: string, formData: FormData) {
    const title = formData.get('title') as string
    const youtube_video_id = formData.get('youtube_video_id') as string

    await performDbOperation(
        (db) => db.from('lessons').update({ title, youtube_video_id }).eq('id', lessonId),
        [`/admin/dashboard/course/${courseId}`]
    )
}

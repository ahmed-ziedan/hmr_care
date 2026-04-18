import { createClient } from 'contentful'

const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID!,
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN!,
})

export interface BlogPost {
    title: string
    slug: string
    excerpt: string
    body: any
    coverImage: {
        url: string
        title: string
        width: number
        height: number
    } | null
    publishedDate: string
    author: string
    seoDescription: string
}

function mapPost(item: any): BlogPost {
    const fields = item.fields
    return {
        title: fields.title,
        slug: fields.slug,
        excerpt: fields.excerpt ?? '',
        body: fields.body,
        coverImage: fields.coverImage
            ? {
                url: 'https:' + fields.coverImage.fields.file.url,
                title: fields.coverImage.fields.title,
                width: fields.coverImage.fields.file.details.image.width,
                height: fields.coverImage.fields.file.details.image.height,
            }
            : null,
        publishedDate: fields.publishedDate,
        author: fields.author ?? '',
        seoDescription: fields.seoDescription ?? fields.excerpt ?? '',
    }
}

export async function getAllPosts(): Promise<BlogPost[]> {
    const entries = await client.getEntries({
        content_type: 'blogPost',
        order: ['-fields.publishedDate'],
        include: 2,
    })
    return entries.items.map(mapPost)
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
    const entries = await client.getEntries({
        content_type: 'blogPost',
        'fields.slug': slug,
        limit: 1,
        include: 2,
    })
    if (!entries.items.length) return null
    return mapPost(entries.items[0])
}

export async function getAllSlugs(): Promise<string[]> {
    const entries = await client.getEntries({
        content_type: 'blogPost',
        select: ['fields.slug'],
    })
    return entries.items.map((item: any) => item.fields.slug)
}
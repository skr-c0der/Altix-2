import { NextResponse } from 'next/server';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';
import dbConnect from '@/lib/mongodb';
import Blog from '@/models/Blog';

// Helper to generate slug
const generateSlug = (title) => {
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    return slug || `post-${Date.now()}`;
};

export async function GET() {
    try {
        await dbConnect();
        const blogs = await Blog.find({}).sort({ createdAt: -1 });
        console.log("Fetched blogs count:", blogs.length);
        return NextResponse.json(blogs);
    } catch (error) {
        console.error("GET Blogs Error:", error);
        return NextResponse.json({ error: 'Failed to fetch blogs' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const formData = await request.formData();
        const title = formData.get('title');
        const excerpt = formData.get('excerpt');
        const author = formData.get('author');
        const content = formData.get('content');
        const category = formData.get('category');
        const image = formData.get('coverImage');

        if (!image) {
            return NextResponse.json({ error: 'Cover image required' }, { status: 400 });
        }

        // Upload Image to public/uploads
        const buffer = Buffer.from(await image.arrayBuffer());
        const filename = Date.now() + '-' + image.name.replaceAll(" ", "_");
        const uploadDir = path.join(process.cwd(), 'public/uploads');

        // Ensure directory exists
        try {
            await mkdir(uploadDir, { recursive: true });
        } catch (err) {
            // Ignore if exists, but checking is safer
        }

        await writeFile(path.join(uploadDir, filename), buffer);
        const imageUrl = `/uploads/${filename}`;

        await dbConnect();
        const slug = generateSlug(title);

        // Create Blog in DB
        const newBlog = await Blog.create({
            title,
            slug,
            slug,
            excerpt,
            author,
            content,
            category: category || "Engineering",
            coverImage: imageUrl
        });

        return NextResponse.json({ success: true, blog: newBlog });
    } catch (error) {
        console.error("Blog Create Error:", error);
        return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
    }
}

export async function DELETE(request) {
    try {
        const { searchParams } = new URL(request.url);
        const id = searchParams.get('id');

        if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

        await dbConnect();
        await Blog.findByIdAndDelete(id);

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ error: 'Failed to delete blog' }, { status: 500 });
    }
}

export async function PUT(request) {
    try {
        const formData = await request.formData();
        const id = formData.get('id');
        const title = formData.get('title');
        const excerpt = formData.get('excerpt');
        const author = formData.get('author');
        const content = formData.get('content');
        const category = formData.get('category');
        const image = formData.get('coverImage'); // Optional on Update

        await dbConnect();

        const updateData = {
            title,
            excerpt,
            author,
            content,
            category,
        };

        if (title) {
            updateData.slug = generateSlug(title);
        }

        if (image && image instanceof File) {
            const buffer = Buffer.from(await image.arrayBuffer());
            const filename = Date.now() + '-' + image.name.replaceAll(" ", "_");
            const uploadDir = path.join(process.cwd(), 'public/uploads');

            try {
                await mkdir(uploadDir, { recursive: true });
            } catch (err) { }

            await writeFile(path.join(uploadDir, filename), buffer);
            updateData.coverImage = `/uploads/${filename}`;
        }

        const updatedBlog = await Blog.findByIdAndUpdate(id, updateData, { new: true });

        return NextResponse.json({ success: true, blog: updatedBlog });

    } catch (error) {
        return NextResponse.json({ error: 'Failed to update blog' }, { status: 500 });
    }
}

import { prisma } from "../../lib/db";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    const todos = await prisma.todo.findMany({
      orderBy: { createdAt: "desc" }, 
    });
    return NextResponse.json(todos);
  } catch (error) {
    return NextResponse.json(
      { error: "Veriler yüklenirken bir hata oluştu." },
      { status: 500 }
    );
  }
}


export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description } = body;

    
    if (!title) {
      return NextResponse.json(
        { error: "Başlık alanı zorunludur." },
        { status: 400 }
      );
    }

    const newTodo = await prisma.todo.create({
      data: {
        title,
        description: description || "",
        status: false, 
      },
    });

    return NextResponse.json(newTodo, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Ekleme işlemi başarısız oldu." },
      { status: 500 }
    );
  }
}
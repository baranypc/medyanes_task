import { prisma } from "../../../lib/db";
import { NextResponse } from "next/server";


export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  await prisma.todo.delete({ where: { id: params.id } });
  return NextResponse.json({ message: "Silindi" });
}


export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { title, description, status } = await req.json();
  const updated = await prisma.todo.update({
    where: { id: params.id },
    data: { title, description, status }
  });
  return NextResponse.json(updated);
}
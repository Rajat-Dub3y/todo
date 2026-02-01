import { connectDB } from "@/lib/db";
import Task from "@/models/Task";

export async function GET() {
  await connectDB();
  const tasks = await Task.find().sort({ createdAt: -1 });
  return Response.json(tasks);
}

export async function POST(req) {
  const body = await req.json();
  await connectDB();

  const task = await Task.create(body);
  return Response.json(task, { status: 201 });
}

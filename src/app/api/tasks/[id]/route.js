import { connectDB } from "@/lib/db";
import Task from "@/models/Task";

export async function PUT(req, { params }) {
  // 1. Unwrap params first
  const { id } = await params; 
  const body = await req.json();
  
  await connectDB();

  const updatedTask = await Task.findByIdAndUpdate(
    id, // Use the unwrapped id
    body,
    { new: true }
  );

  return Response.json(updatedTask);
}

export async function DELETE(_, { params }) {
  // 1. Unwrap params first
  const { id } = await params;

  await connectDB();
  await Task.findByIdAndDelete(id); // Use the unwrapped id

  return Response.json({ message: "Task deleted" });
}
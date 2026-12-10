import { NextResponse } from "next/server";
import User from "@/models/User";
import { dbConn } from "@/config/dbConn";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    await dbConn();
    const user = await User.findById(id);
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }
    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error("GET /api/test/[id] error:", error);
    return NextResponse.json({message: "Error fetching user"},{ status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    try {
        await dbConn();
        const user = await User.findByIdAndDelete(id);
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }
        return new NextResponse(null, { status: 204 });
    } catch (error) {
        console.error("DELETE /api/test/[id] error:", error);
        return NextResponse.json({ message: "Error deleting user" }, { status: 500 });
    }
}

export async function PUT(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    try {
        await dbConn();
        const user = await User.findByIdAndUpdate(id, { returnDocument: 'after' });
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }
        return NextResponse.json(user, { status: 200 });
    } catch (error) {
        console.error("PUT /api/test/[id] error:", error);
        return NextResponse.json({ message: "Error updating user" }, { status: 500 });
    }
}
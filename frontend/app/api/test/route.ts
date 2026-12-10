import { NextResponse } from "next/server";
import User from "@/models/User"; 
import { dbConn } from "@/config/dbConn";

// GET /api/users
export async function GET() {
  await dbConn();
  try {
    const users = await User.find();
    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    return NextResponse.json({ message: "Error fetching users", error }, { status: 500 });
  }
}

// POST /api/users
export async function POST(request: Request) {
  await dbConn();
  try {
    const body = await request.json();
    const user = await User.create(body);
    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: "Error creating the user", error }, { status: 400 });
  }
}
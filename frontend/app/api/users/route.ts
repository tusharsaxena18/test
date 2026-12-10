import { NextResponse } from "next/server";

type User = { id: number; name: string; email: string };
// eslint-disable-next-line prefer-const
let users: User[] = [{ id: 1, name: "Alice", email: "alice@example.com" }];

export async function GET() {
  return NextResponse.json(users);
}

export async function POST(req: Request) {
  const body = await req.json();
  const user = { id: Date.now(), ...body };
  users.push(user);
  return NextResponse.json(user, { status: 201 });
}
import { NextResponse } from "next/server";

// eslint-disable-next-line prefer-const
let users = [{ id: 1, name: "Alice", email: "alice@example.com" }];

export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const user = users.find((u) => u.id === Number(params.id));
  if (!user) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(user);
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const index = users.findIndex((u) => u.id === Number(params.id));
  if (index === -1) return NextResponse.json({ message: "Not found" }, { status: 404 });
  users.splice(index, 1);
  return new NextResponse(null, { status: 204 });
}
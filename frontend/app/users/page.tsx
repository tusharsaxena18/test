import Link from "next/link";

async function getUsers() {
  const res = await fetch("http://localhost:8000/api/users/findall", {
    next: { revalidate: 10 }
  });
  return res.json();
}

type User = {
  id: number;
  name: string;
  email: string;
};

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div>
      <h1>Users</h1>
      <Link href="/users/new" className="bg-blue-500 text-white p-1 rounded m-10">
        Add User
      </Link>
      <ul>
        {users.map((u: User) => (
          <li key={u.id} className="mb-2 p-2 border" >
            {u.name} — {u.email}
            <Link className="ml-2 text-blue-500 hover:underline" href={`/users/${u.id}`}>
              View
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
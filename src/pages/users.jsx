import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Sankar" },
  { id: 2, name: "Surya" }
];

export default function Users() {
  return (
    <>
      <h1>Users</h1>
      {users.map(u => (
        <div key={u.id} className="user-card">
          <Link to={`/users/${u.id}`}>{u.name}</Link>
        </div>
      ))}
    </>
  );
}

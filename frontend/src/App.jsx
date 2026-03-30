import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  email: ""
};
const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:4000"
).replace(/\/$/, "");

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");

  async function loadUsers() {
    setIsLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/users`);

      if (!response.ok) {
        throw new Error("Unable to load users.");
      }

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      setMessage(
        "Cannot reach the backend. Make sure the Express server is running on http://127.0.0.1:4000."
      );
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await fetch(`${API_BASE_URL}/users`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add user.");
      }

      setUsers((currentUsers) => [...currentUsers, data]);
      setForm(initialForm);
      setMessage("User added successfully.");
    } catch (error) {
      setMessage(
        error.message === "Failed to fetch"
          ? "Cannot reach the backend. Start the Express server on http://127.0.0.1:4000 and try again."
          : error.message
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="page">
      <section className="panel">
        <div className="heading">
          <p className="eyebrow">oneshop ai assignment</p>
          <h1>Add and view users</h1>
          <p className="subtext">
            Submit a name and email, then see the user list update instantly.
          </p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Name</span>
            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Add user"}
          </button>
        </form>

        {message ? <p className="message">{message}</p> : null}

        <section className="users">
          <div className="users-header">
            <h2>Users</h2>
            <span>{users.length} total</span>
          </div>

          {isLoading ? (
            <p className="empty-state">Loading users...</p>
          ) : users.length === 0 ? (
            <p className="empty-state">No users added yet.</p>
          ) : (
            <ul className="user-list">
              {users.map((user) => (
                <li className="user-card" key={user.id}>
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </section>
    </main>
  );
}

import React, { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error connecting to backend:", error));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !age) {
      alert("Please fill out both Name and Age!");
      return;
    }

    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, age }),
    })
      .then((response) => response.json())
      .then((newUser) => {
        setUsers([...users, newUser]);
        setName("");
        setAge("");
      })
      .catch((error) => console.error("Error creating user:", error));
  };

  const handleDelete = (id, name) => {
    const confirmed = window.confirm(`Do you want to delete ${name}?`);

    if (confirmed) {
      fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE",
      })
        .then((response) => response.json())
        .then(() => {
          const updatedList = users.filter((user) => user.id !== id);
          setUsers(updatedList);
        })
        .catch((error) => console.error("Error deleting user:", error));
    }
  };

  const startEditing = (user) => {
    setEditingId(user.id);
    setEditName(user.name);
    setEditAge(user.age);
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditName("");
    setEditAge("");
  };

  const handleUpdate = (id) => {
    if (!editName || !editAge) {
      alert("Name and age cannot be empty!");
      return;
    }

    fetch(`http://localhost:3000/users/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: editName, email: editAge }),
    })
      .then((response) => response.json())
      .then((updatedUser) => {
        // Update the user list state with the new details dynamically
        const updatedList = users.map((user) =>
          user.id === id
            ? { ...user, name: updatedUser.name, age: updatedUser.email }
            : user,
        );
        setUsers(updatedList);
        cancelEditing();
      })
      .catch((error) => console.error("Error updating user:", error));
  };

  return (
    <div
      style={{ padding: "20px", fontFamily: "sans-serif", maxWidth: "500px" }}
    >
      <h1>React Frontend</h1>
      <h2>User List from Express Backend:</h2>

      <ul>
        {users.map((user) => {
          const isEditing = editingId === user.id;

          return (
            <li
              key={user.id}
              style={{
                marginBottom: "10px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
              }}
            >
              {isEditing ? (
                <div style={{ display: "flex", gap: "5px" }}>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    style={{ width: "100px" }}
                  />
                  <input
                    type="number"
                    value={editAge}
                    onChange={(e) => setEditAge(e.target.value)}
                    style={{ width: "60px" }}
                  />
                </div>
              ) : (
                <span>
                  <strong>{user.name}</strong> (Age: {user.age || user.email})
                </span>
              )}

              <div style={{ display: "flex", gap: "5px" }}>
                {isEditing ? (
                  <>
                    <button
                      onClick={() => handleUpdate(user.id)}
                      style={{
                        backgroundColor: "#4CAF50",
                        color: "white",
                        border: "none",
                        padding: "3px 8px",
                        cursor: "pointer",
                        borderRadius: "3px",
                      }}
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      style={{
                        backgroundColor: "#aaa",
                        color: "white",
                        border: "none",
                        padding: "3px 8px",
                        cursor: "pointer",
                        borderRadius: "3px",
                      }}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => startEditing(user)}
                      style={{
                        backgroundColor: "white",
                        color: "black",
                        border: "1px solid #ccc",
                        padding: "3px 8px",
                        cursor: "pointer",
                        borderRadius: "3px",
                      }}
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(user.id, user.name)}
                      style={{
                        backgroundColor: "#ff4d4d",
                        color: "white",
                        border: "none",
                        padding: "3px 8px",
                        cursor: "pointer",
                        borderRadius: "3px",
                      }}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <hr style={{ margin: "30px 0" }} />

      <h2>Add a New User:</h2>
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: "10px" }}
      >
        <div>
          <label>Name: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
          />
        </div>
        <div>
          <label>Age: </label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="Enter age"
          />
        </div>
        <button
          type="submit"
          style={{
            width: "fit-content",
            padding: "5px 15px",
            cursor: "pointer",
          }}
        >
          Add User
        </button>
      </form>
    </div>
  );
}

export default App;

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function Users() {
  const [users, setUsers] = useState([]);
  const [rawResponse, setRawResponse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/v2/people?limit=10");
        if (!response.ok)
          throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        console.log("Full JSON:", JSON.stringify(data, null, 2));
        setRawResponse(data);

        const list = Array.isArray(data)
          ? data
          : data.results || data.result || data.data || [];

        setUsers(Array.isArray(list) ? list : [list]);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h2>Users List</h2>
      {users.length === 0 ? (
        <div>
          <p>No array found. Raw API Object:</p>
          <pre>{JSON.stringify(rawResponse, null, 2)}</pre>
        </div>
      ) : (
        <ul>
          {users.map((user, index) => {
            const id = user.uid || user.id || index + 1;
            const name =
              user.name ||
              user.properties?.name ||
              `Unknown (${JSON.stringify(user)})`;

            return (
              <li key={id}>
                <Link to={`/users/${id}`} state={{ user }}>
                  {name}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default Users;

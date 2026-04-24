import React, { useEffect, useState } from "react";
import Skeleton from "./Skeleton";

const UserCard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    setLoading(true);
    setError("");
    setUser(null);

    try {
      const response = await fetch("https://randomuser.me/api/");
      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      const data = await response.json();
      setUser(data.results[0]);
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  return (
    <div className="container">
      <h2>Random User</h2>

      {loading && <Skeleton />}

      {error && <p className="error">{error}</p>}

      {user && !loading && (
        <div className="card">
          <img
            src={user.picture.large}
            alt="user"
            className="avatar"
          />
          <h3>
            {user.name.first} {user.name.last}
          </h3>
        </div>
      )}

      <button onClick={fetchUser}>Fetch New User</button>
    </div>
  );
};

export default UserCard;
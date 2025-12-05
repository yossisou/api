import React, { useEffect, useState } from "react";
import axios from "axios";
import UserCard from "./UserCard";
const UserList = () => {
  const [users, setUsers] = useState([]);
  const fetchData = async () => {
    const response = await axios.get(
      "https://jsonplaceholder.typicode.com/users"
    );
    console.log("response", response.data);
    setUsers(response.data);
  };

  useEffect(() => {
    console.log("users Before", users);
    fetchData();
    console.log("users After", users);
  }, []);

  if (users.length === 0) return <h1> No data found</h1>;

  return (
    <div style={{ color: "red", border: "1px" }}>
      {users.map((user, index) => (
        <UserCard key={index} user={user} />
      ))}
    </div>
  );
};

export default UserList;

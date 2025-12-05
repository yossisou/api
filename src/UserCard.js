import React from "react";

const UserCard = ({ user }) => {
  console.log("el*********************", user);
  return (
    <div>
      {/* <h1> {user.id} </h1> */}
      <h1>{user.name}</h1>
    </div>
  );
};

export default UserCard;

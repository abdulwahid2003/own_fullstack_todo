import React from "react";
import { Link } from "react-router";

function Navbar() {
  return (
    <div>
      Todo App
      <ul style={{ display: "flex", gap: "10px", listStyle: "none" }}>
        <li>
          <Link to="/">List</Link>
        </li>
        <li>
          <Link to="/add">Add Task</Link>
        </li>
      </ul>
    </div>
  );
}

export default Navbar;

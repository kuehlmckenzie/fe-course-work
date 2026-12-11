import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Star Wars Character Directory</h1>
      <p>Browse characters and view their homeworlds.</p>
      <Link to="/users">View All Users →</Link>
    </div>
  );
}

export default Home;

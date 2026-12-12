import React from "react";

import Dashboard from "./Dashboard";
import TopBar from "./TopBar";

const Home = ({ user, onLogout }) => {
  return (
    <>
      <TopBar user={user} onLogout={onLogout} />
      <Dashboard user={user} />
    </>
  );
};

export default Home;

import React, { useEffect, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import ChatBot from "./Agentic AI/ChatBot";

const Dashboard = () => {
  const BASE_URL = "http://localhost:5000";
  const navigate = useNavigate();

  const [success, setSuccess] = useState(false);
  const [user, setUser] = useState();

  useEffect(() => {
    const verifyUser = async () => {
      try {
        const res = await fetch(`${BASE_URL}/api/auth/verify-user`, {
          method: "POST",
          credentials: "include",
        });

        const result = await res.json();

        console.log(result);

        if (result.success) {
          setSuccess(true);
          setUser(result.user);
        } else {
          navigate("/about");
        }
      } catch (error) {
        console.log(error);
        navigate("/login");
      }
    };

    verifyUser();
  }, [navigate]);

  return (
    <>
    <NavBar user={user} />
    <main>
      {/* <ChatBot /> */}
      <Outlet />
    </main>
    </>
  )
};

export default Dashboard;
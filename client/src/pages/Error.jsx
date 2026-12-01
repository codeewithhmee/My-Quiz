import React from "react";
import { useSearchParams,Link } from "react-router-dom";
const Error = () => {
  const ErrorMsg = {
    create_failed: "Could not create your account.",
    database: "Something went wrong on our side. Try again.",
    google_failed: "Google login failed. Try again.",
  };
  const [params] = useSearchParams();
  const code = params.get("error");
  return (
    <div>
      <h2>Error</h2>
      <p>{ErrorMsg[code] || "Something went wrong."}</p>
      <Link to="/">Back to sign up</Link>
    </div>
  );
};

export default Error;

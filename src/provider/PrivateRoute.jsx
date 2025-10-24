import React, { useContext } from "react";
import { AuthContext } from "./AuthProvider";
import Loading from "../pages/Loading";
import { Navigate, useLocation } from "react-router";

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <Loading />;
  }

  if (!user) {
    return (
      <Navigate to="/auth/login" state={{ from: location }} replace></Navigate>
    );
  }
  return children;
};

export default PrivateRoute;

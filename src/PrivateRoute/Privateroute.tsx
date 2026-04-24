import React, { ComponentType } from "react";
import { Route, Navigate } from "react-router-dom";
import { useRegisterContext } from "../context/RegistrationForm";


interface PrivateRouteProps {
  component: ComponentType<any>;
  path: string;
  exact?: boolean;
}

const Privateroute: React.FC<{ path: string; element: React.ReactNode }> = ({
  path,
  element,
}) => {
  const { formData, login, logout, isAuthenticated } = useRegisterContext();

  

  return formData.email ? (
    <Route path={path} element={element} />
  ) : (
    <Navigate to="/login" />
  );
};

export default Privateroute;

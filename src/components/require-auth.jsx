/* eslint-disable react/prop-types */
import {Navigate} from "react-router-dom";
import {UrlState} from "@/context";
import {BarLoader} from "react-spinners";

function RequireAuth({children}) {
  const {loading, isAuthenticated} = UrlState();
  if (loading) return <BarLoader width="100%" color="#36d7b7" />;
  return isAuthenticated ? children : <Navigate to={`/auth${window.location.search}`} replace />;
}

export default RequireAuth;

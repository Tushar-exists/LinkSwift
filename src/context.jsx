/* eslint-disable react/prop-types, react-refresh/only-export-components */
import {createContext, useContext, useEffect, useState} from "react";
import {getCurrentUser} from "./db/apiAuth";
import supabase from "./db/supabase";

const UrlContext = createContext();

const UrlProvider = ({children}) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser().then(setUser, () => setUser(null)).finally(() => setLoading(false));
    // Also fires after login, logout and when the link in the confirmation email is opened.
    const {data} = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <UrlContext.Provider value={{user, loading, isAuthenticated: user?.role === "authenticated"}}>
      {children}
    </UrlContext.Provider>
  );
};

export const UrlState = () => useContext(UrlContext);

export default UrlProvider;

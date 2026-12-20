import {Navigate, useSearchParams} from "react-router-dom";
import Login from "@/components/login";
import Signup from "@/components/signup";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {UrlState} from "@/context";

function Auth() {
  const [searchParams] = useSearchParams();
  const {isAuthenticated, loading} = UrlState();
  const creating = searchParams.get("createNew");

  if (isAuthenticated && !loading)
    return <Navigate to={{pathname: "/dashboard", search: searchParams.toString()}} replace />;

  return (
    <div className="mx-auto mt-16 w-full max-w-sm flex flex-col gap-6">
      <h1 className="text-3xl font-bold">{creating ? "One step before your link" : "Welcome to LinkSwift"}</h1>
      <Tabs defaultValue={creating ? "signup" : "login"}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="login">Log in</TabsTrigger>
          <TabsTrigger value="signup">Sign up</TabsTrigger>
        </TabsList>
        <TabsContent value="login">
          <Login />
        </TabsContent>
        <TabsContent value="signup">
          <Signup />
        </TabsContent>
      </Tabs>
    </div>
  );
}

export default Auth;

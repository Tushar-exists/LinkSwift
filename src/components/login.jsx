import {useNavigate, useSearchParams} from "react-router-dom";
import {AuthForm} from "@/components/auth-form";
import {login} from "@/db/apiAuth";

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  return (
    <AuthForm
      fields={["email", "password"]}
      submitLabel="Log in"
      action={login}
      onDone={() => navigate({pathname: "/dashboard", search: searchParams.toString()})}
    />
  );
};

export default Login;

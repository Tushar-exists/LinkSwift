import {useState} from "react";
import {useNavigate, useSearchParams} from "react-router-dom";
import {AuthForm} from "@/components/auth-form";
import {signup} from "@/db/apiAuth";

const Signup = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [sentTo, setSentTo] = useState(null);

  if (sentTo)
    return (
      <p className="border rounded-xl p-6" role="status">
        Check <b>{sentTo}</b> for a confirmation link, then log in.
      </p>
    );

  return (
    <AuthForm
      fields={["name", "email", "password"]}
      submitLabel="Create account"
      action={signup}
      onDone={(result, values) =>
        result.session
          ? navigate({pathname: "/dashboard", search: searchParams.toString()})
          : setSentTo(values.email)
      }
    />
  );
};

export default Signup;

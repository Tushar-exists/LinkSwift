/* eslint-disable react/prop-types */
import {useState} from "react";
import {BeatLoader} from "react-spinners";
import * as Yup from "yup";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import Error from "@/components/error";
import useFetch from "@/hooks/use-fetch";

const FIELDS = {
  name: {label: "Name", autoComplete: "name", rule: Yup.string().trim().required("Enter your name")},
  email: {
    label: "Email",
    type: "email",
    autoComplete: "email",
    rule: Yup.string().trim().email("That email doesn't look right").required("Enter your email"),
  },
  password: {
    label: "Password",
    type: "password",
    autoComplete: "current-password",
    rule: Yup.string().min(6, "Use at least 6 characters").required("Enter a password"),
  },
};

export function AuthForm({fields, submitLabel, action, onDone}) {
  const [values, setValues] = useState(Object.fromEntries(fields.map((f) => [f, ""])));
  const [errors, setErrors] = useState({});
  const {loading, error, fn: run} = useFetch(action);

  const submit = async (e) => {
    e.preventDefault();
    const schema = Yup.object(Object.fromEntries(fields.map((f) => [f, FIELDS[f].rule])));
    let valid;
    try {
      valid = await schema.validate(values, {abortEarly: false});
    } catch (invalid) {
      setErrors(Object.fromEntries(invalid.inner.map((err) => [err.path, err.message]).reverse()));
      return;
    }
    setErrors({});
    const result = await run(valid);
    if (result) onDone(result, valid);
  };

  return (
    <form className="flex flex-col gap-4 border rounded-xl p-6 bg-card" onSubmit={submit} noValidate>
      {fields.map((name) => {
        const {label, type = "text", autoComplete} = FIELDS[name];
        return (
          <label key={name} className="flex flex-col gap-1 text-sm">
            {label}
            <Input
              name={name}
              type={type}
              autoComplete={name === "password" && fields.includes("name") ? "new-password" : autoComplete}
              value={values[name]}
              onChange={(e) => setValues({...values, [name]: e.target.value})}
              aria-invalid={Boolean(errors[name])}
            />
            {errors[name] && <Error message={errors[name]} />}
          </label>
        );
      })}
      {error && <Error message={error.message} />}
      <Button type="submit" disabled={loading}>
        {loading ? <BeatLoader size={8} /> : submitLabel}
      </Button>
    </form>
  );
}

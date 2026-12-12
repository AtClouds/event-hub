import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import FormField from "./FormField";

function validate(data) {
  const errors = {};

  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(data.email))
    errors.email = "Enter a valid email address";

  if (!data.password) errors.password = "Password is required";

  return errors;
}

function LoginUi() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const foundErrors = validate(formData);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) return;

    // valid: later this sends email + password to the server
    console.log("Login form is valid");
  }

  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#ec2f7b]">
        Log in
      </p>
      <h1 className="mt-1 text-[34px] font-bold text-[#1f1a5e]">
        Welcome back
      </h1>
      <p className="mt-1 text-xs text-[#6b6f8d]">
        Log in to continue to your account.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 flex flex-col gap-4"
      >
        <FormField
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="you@example.com"
          autoComplete="email"
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="Enter your password"
          autoComplete="current-password"
        />

        <div className="flex items-center justify-between text-xs">
          <label className="flex items-center gap-2 text-[#6b6f8d]">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            Remember me
          </label>
          <Link
            to="/auth-page/forgot-password"
            className="font-semibold text-[#ec2f7b]"
          >
            Forgot password?
          </Link>
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-full bg-[#ec2f7b] py-3 text-sm font-semibold text-white shadow-md"
        >
          Log in <ArrowRight size={16} />
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-[#6b6f8d]">
        New to Eventhub?{" "}
        <Link to="/auth-page/sign-up" className="font-semibold text-[#ec2f7b]">
          Create an account
        </Link>
      </p>
    </div>
  );
}

export default LoginUi;

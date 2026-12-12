import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import FormField from "./FormField";

function validate(data, agreed) {
  const errors = {};

  if (!data.name.trim()) errors.name = "Full name is required";

  if (!data.email.trim()) errors.email = "Email is required";
  else if (!/^\S+@\S+\.\S+$/.test(data.email))
    errors.email = "Enter a valid email address";

  if (!data.password) errors.password = "Password is required";
  else if (data.password.length < 8)
    errors.password = "Password must be at least 8 characters";

  if (!data.confirmPassword)
    errors.confirmPassword = "Please confirm your password";
  else if (data.confirmPassword !== data.password)
    errors.confirmPassword = "Passwords do not match";

  if (!agreed) errors.agreed = "You must accept the terms to continue";

  return errors;
}

function SignupUi() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" })); // clear that field's error while typing
  }

  function handleSubmit(e) {
    e.preventDefault();

    const foundErrors = validate(formData, agreed);
    setErrors(foundErrors);

    if (Object.keys(foundErrors).length > 0) return; // stop if anything failed

    // valid: later this sends name, email and password to the server
    // (never confirmPassword, it only exists to catch typos)
    console.log("Form is valid");
  }

  return (
    <div className="">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-brand-secondary">
        Sign up
      </p>
      <h1 className="mt-1 text-[34px] leading-tight font-bold text-brand-primary">
        Create your account
      </h1>
      <p className="mt-1 text-xs text-[#6b6f8d]">
        One account for all your event experiences.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 flex flex-col gap-4"
      >
        <FormField
          label="Full name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Your full name"
          autoComplete="name"
        />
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
          autoComplete="new-password"
        />
        <FormField
          label="Confirm password"
          name="confirmPassword"
          type="password"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          autoComplete="new-password"
        />

        <div>
          <label className="flex items-center gap-2 text-xs text-[#6b6f8d]">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                setErrors((prev) => ({ ...prev, agreed: "" }));
              }}
            />
            <span>
              I agree to the{" "}
              <span className="font-semibold text-[#1f1a5e]">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="font-semibold text-[#1f1a5e]">
                Privacy Policy
              </span>
            </span>
          </label>
          {errors.agreed && (
            <p className="mt-1 text-[11px] text-[#e11d48]">{errors.agreed}</p>
          )}
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-full bg-[#ec2f7b] py-3 text-sm font-semibold text-white shadow-md"
        >
          Create account <ArrowRight size={16} />
        </button>
      </form>

      <p className="mt-4 text-center text-xs text-[#6b6f8d]">
        Already have an account?{" "}
        <Link to="/auth-page/login" className="font-semibold text-[#ec2f7b]">
          Log in
        </Link>
      </p>
    </div>
  );
}

export default SignupUi;

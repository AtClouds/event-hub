import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MailCheck } from "lucide-react";
import FormField from "./FormField";

function validate(email) {
  if (!email.trim()) return "Email is required";
  if (!/^\S+@\S+\.\S+$/.test(email)) return "Enter a valid email address";
  return "";
}

function ForgotPasswordUi() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    const foundError = validate(email);
    setError(foundError);
    if (foundError) return;

    // later: send the email to the server, which sends the reset link
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="text-center">
        <MailCheck size={40} className="mx-auto text-[#ec2f7b]" />
        <h1 className="mt-4 text-2xl font-bold text-[#1f1a5e]">
          Check your email
        </h1>
        <p className="mt-2 text-xs text-[#6b6f8d]">
          If an account exists for{" "}
          <span className="font-semibold">{email}</span>, we've sent a link to
          reset your password.
        </p>
        <Link
          to="/auth-page/login"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#ec2f7b]"
        >
          <ArrowLeft size={16} /> Back to login
        </Link>
      </div>
    );
  }

  return (
    <div>
      <p className="text-[10px] font-semibold uppercase tracking-wide text-[#ec2f7b]">
        Reset password
      </p>
      <h1 className="mt-1 text-2xl font-bold text-[#1f1a5e]">
        Forgot password?
      </h1>
      <p className="mt-1 text-xs text-[#6b6f8d]">
        Enter your email and we'll send you a link to reset your password.
      </p>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-6 flex flex-col gap-6"
      >
        <FormField
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
          error={error}
          placeholder="you@example.com"
          autoComplete="email"
        />

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-full bg-[#ec2f7b] py-3 text-sm font-semibold text-white shadow-md"
        >
          Send reset link <ArrowRight size={16} />
        </button>
      </form>

      <p className="mt-4 text-center">
        <Link
          to="/auth-page/login"
          className="text-sm font-semibold text-[#ec2f7b]"
        >
          Back to login
        </Link>
      </p>
    </div>
  );
}

export default ForgotPasswordUi;

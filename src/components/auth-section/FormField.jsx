import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function FormField({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={name} className="text-xs font-semibold text-[#1f1a5e]">
        {label}
      </label>

      <div className="relative">
        <input
          id={name}
          name={name}
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          className={`w-full rounded-lg border bg-[#f6f7ff] px-3 py-2.5 text-sm outline-none ${
            isPassword ? "pr-16" : ""
          } ${error ? "border-[#e11d48]" : "border-[#e4e6f5]"}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((prev) => !prev)}
            className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center gap-1 text-[11px] text-[#6b6f8d]"
          >
            {show ? <EyeOff size={14} /> : <Eye size={14} />}
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>

      {error && <p className="text-[11px] text-[#e11d48]">{error}</p>}
    </div>
  );
}

export default FormField;

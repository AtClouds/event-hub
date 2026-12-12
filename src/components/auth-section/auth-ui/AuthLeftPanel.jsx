import { Ticket, Check } from "lucide-react";
import loginImage from "../../../assets/login-image.png";

function AuthLeftPanel() {
  const points = [
    "Create and share your events",
    "Sell tickets with confidence",
    "Keep your community connected",
  ];

  return (
    <section className="rounded-3xl bg-linear-to-br from-[#eef0ff] via-[#fdf2fa] to-[#fde7f0] p-8 shadow-sm">
      {/* badge */}
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-[#1f1a5e] ">
        <Ticket size={14} className="text-[#ec2f7b]" />
        Made for everyone
      </span>

      {/* heading + subtext */}
      <h2 className="mt-5 text-3xl font-bold leading-tight text-brand-primary">
        Your next great event <br /> is waiting.
      </h2>
      <p className="mt-3 max-w-sm text-sm text-brand-primary">
        From the first ticket to the final encore, manage every detail in one
        place.
      </p>

      {/* image card with caption */}
      <div className="relative mt-6 h-56 overflow-hidden rounded-2xl bg-[#2a2563]">
        <img src={loginImage} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-[10px] font-semibold uppercase tracking-wide">
            Real connections. Live experiences.
          </p>
          <p className="mt-1 text-xl font-bold">Make it a moment.</p>
        </div>
      </div>

      {/* checklist */}
      <ul className="mt-6 space-y-3">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-center gap-3 text-sm text-[#1f1a5e]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-sm">
              <Check size={12} className="text-[#ec2f7b]" />
            </span>
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default AuthLeftPanel;

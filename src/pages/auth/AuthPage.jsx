import { Outlet } from "react-router";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import logo from "../../assets/logo-2.png";
import AuthLeftPanel from "../../components/auth-section/auth-ui/AuthLeftPanel";

function AuthPage() {
  return (
    <div className="bg-linear-to-br from-[#eef0ff] via-[#fdf2fa] to-[#fde7f0] md:bg-none md:bg-[#FAFAFE] flex  justify-center  min-h-screen">
      {/* outer div */}
      <div className="w-full px-4 md:w-[80%] mt-6 flex flex-col">
        {/* top bar: logo + "Explore events" */}
        <header className="md:block hidden">
          <div className="flex justify-between items-center">
            <a href="">
              <img src={logo} alt="Event Hub logo" />
            </a>

            <Link
              to="/all-event"
              className="flex justify-center items-center gap-2"
            >
              <p className="text-[14px] text-brand-light-text font-medium cursor-pointer ">
                Explore events
              </p>
              <ArrowUpRight size={16} className="text-brand-light-text" />
            </Link>
          </div>
        </header>

        <main className="mx-auto flex w-full max-w-5xl  flex-1 items-center justify-center gap-15  mt-5 mb-5 ">
          {/* LEFT: headline, image, checklist (never changes) */}
          <section className="hidden w-full max-w-md lg:block">
            <AuthLeftPanel />
          </section>

          {/* RIGHT: the slot where Login / Signup / Forgot password appears */}
          <section className="w-full max-w-md rounded-2xl bg-white md:p-8 p-4 shadow-sm">
            <Outlet />
          </section>
        </main>

        {/* footer */}
        <footer className="mt-6 md:block hidden">
          <div className="justify-between flex items-center">
            <p className="text-[14px] text-brand-light-text font-light">
              © 2026 Event-hub. All rights reserved.
            </p>
            <p className="text-[14px] text-brand-primary font-normal">
              Need help?
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default AuthPage;

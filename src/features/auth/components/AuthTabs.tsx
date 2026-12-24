import React, { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";

export default function AuthTabs() {
  let { pathname } = useLocation();
  const [mode, setMode] = useState("/auth/login");

  useEffect(() => {
    if (pathname === "/auth/login" || pathname === "/auth/register") {
      setMode(pathname);
    }
  }, [pathname]);
  return (
    <section className="order-1 w-full max-w-[430px] lg:order-2">
      <div className="rounded-2xl bg-white p-4 sm:p-6">
        <div className="mb-5 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          <Link
            to={"/auth/login"}
            className={`rounded-lg p-2 text-center text-sm font-extrabold transition ${
              mode === "/auth/login"
                ? "bg-white text-primary shadow-sm"
                : "text-slate-600 hover:text-slate-800"
            }`}
          >
            Login
          </Link>
          <Link
            to={"/auth/register"}
            className={`rounded-lg p-2 text-center text-sm font-extrabold transition ${
              mode === "/auth/register"
                ? "bg-white text-primary shadow-sm"
                : "text-slate-600 hover:text-slate-800"
            }`}
          >
            Register
          </Link>
        </div>
        <Outlet />
      </div>
    </section>
  );
}

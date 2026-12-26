import { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/context/AuthContext";
import { HiHome } from "react-icons/hi";
import { FaUser, FaBell } from "react-icons/fa";
import { IoSettings } from "react-icons/io5";
import { HiMenu } from "react-icons/hi";
import { FiLogOut } from "react-icons/fi";
import { MdOutlineRoute } from "react-icons/md";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/auth");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <NavLink to="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <MdOutlineRoute className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">FedEx Posts</span>
        </NavLink>

        {/* Center Nav */}
        <div className="flex items-center gap-1 rounded-full border border-gray-200 bg-gray-50 px-1.5 py-1">
          <NavItem to="/feed" icon={<HiHome className="h-4 w-4" />} label="Feed" />
          <NavItem to="/profile" icon={<FaUser className="h-3.5 w-3.5" />} label="Profile" />
          <NavItem
            to="/notifications"
            icon={<FaBell className="h-3.5 w-3.5" />}
            label="Notifications"
          />
        </div>

        {/* User Menu */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-2 py-1.5 transition hover:bg-slate-100"
          >
            <img
              src={user?.photo || "/default-avatar.png"}
              alt={user?.name}
              className="h-8 w-8 rounded-full border border-gray-200 object-cover"
            />
            <span className="hidden text-sm font-medium text-gray-700 sm:block">
              {user?.name}
            </span>
            <HiMenu className="hidden h-4 w-4 text-gray-400 sm:block" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-48 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg">
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/profile");
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <FaUser className="h-3.5 w-3.5 text-gray-400" />
                Profile
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  navigate("/settings");
                }}
                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
              >
                <IoSettings className="h-4 w-4 text-gray-400" />
                Settings
              </button>
              <div className="mx-3 my-1 border-t border-gray-100" />
              <button
                onClick={handleLogout}
                className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-sm font-semibold text-red-500 transition-colors hover:bg-red-50"
              >
                <FiLogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

function NavItem({
  to,
  icon,
  label,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
          isActive
            ? "bg-white text-primary shadow-sm"
            : "text-gray-500 hover:text-gray-700"
        }`
      }
    >
      {icon}
      {label}
    </NavLink>
  );
}

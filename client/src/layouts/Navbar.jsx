import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { Code, ArrowRight, LogOut } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { to: "/dashboard", label: "Dashboard", icon: "📊" },
  { to: "/arena", label: "Arena", icon: "⚔️" },
  { to: "/problems", label: "Problems", icon: "📝" },
  { to: "/leaderboard", label: "Leaderboard", icon: "🏆" },
];

export default function Navbar() {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-gray-900/90 backdrop-blur-xl border-b border-gray-800 shadow-xl shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex shrink-0 items-center gap-2.5 whitespace-nowrap group">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-xl shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow duration-200">
              <Code size={20} className="text-white" />
            </div>
            <span className="whitespace-nowrap text-lg font-bold text-white tracking-tight">
              CodeCollab Arena
            </span>
          </Link>

          {isAuthenticated && (
            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `text-sm transition-colors duration-150 ${
                      isActive
                        ? "text-white font-medium"
                        : "text-gray-400 hover:text-white"
                    }`
                  }
                >
                  <span className="flex items-center gap-1.5">
                    <span>{link.icon}</span>
                    {link.label}
                  </span>
                </NavLink>
              ))}
            </div>
          )}

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  aria-label="Notifications"
                  className="relative shrink-0 p-2 text-gray-400 hover:text-white transition-colors duration-150 rounded-lg hover:bg-gray-800/50"
                >
                  <span className="text-lg">🔔</span>
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500 ring-2 ring-gray-900" />
                </button>

                <Link to="/profile" className="flex shrink-0 items-center gap-2 sm:gap-3 group">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 font-semibold text-white text-sm shadow-lg shadow-indigo-500/25 group-hover:shadow-indigo-500/40 transition-shadow duration-200">
                    {user?.username?.charAt(0)?.toUpperCase() || "U"}
                  </div>
                  <div className="hidden lg:block">
                    <p className="text-sm font-medium text-white">
                      {user?.username || "User"}
                    </p>
                    <p className="text-xs text-gray-400">
                      {user?.role || "Developer"}
                    </p>
                  </div>
                </Link>

                <Link
                  to="/logout"
                  className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-gray-700 px-3 py-2 text-sm font-medium text-gray-300 transition-colors hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-300"
                >
                  <LogOut size={16} />
                  <span className="hidden sm:inline">Sign out</span>
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:block text-sm text-gray-400 hover:text-white transition-colors duration-150"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-sm font-medium rounded-xl transition-all duration-200 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02]"
                >
                  Get started <ArrowRight size={14} />
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

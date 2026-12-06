import React, { useState, useRef, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import SearchUser from "./SearchUser";

const Icon = ({ d, className = "h-5 w-5" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const ICONS = {
  overview:
    "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  quizzes:
    "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  myTests:
    "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  users:
    "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  plus: "M12 4v16m8-8H4",
  join: "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3",
  lock: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  myLobbies:
    "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  chevron: "M19 9l-7 7-7-7",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 18L18 6M6 6l12 12",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
};

const MAIN_LINKS = [
  { label: "Overview", to: "/dashboard/overview", icon: ICONS.overview },
  { label: "All Quizzes", to: "/dashboard/all-quizzes", icon: ICONS.quizzes },
  { label: "My Tests", to: "/dashboard/my-tests", icon: ICONS.myTests },
];

const LOBBY_LINKS = [
  { label: "Create Lobby", to: "/dashboard/create-lobby", icon: ICONS.plus },
  { label: "Join Lobby", to: "/dashboard/join-lobby", icon: ICONS.join },
  { label: "Join Private Room", to: "/dashboard/join-private-room", icon: ICONS.lock },
  { label: "My Lobbies", to: "/dashboard/my-lobbies", icon: ICONS.myLobbies },
];

const desktopLinkClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive
      ? "bg-indigo-50 text-indigo-700"
      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
  }`;

const menuItemClass = ({ isActive }) =>
  `flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium transition ${
    isActive
      ? "bg-indigo-50 text-indigo-700"
      : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
  }`;

const NavBar = ({ user }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [lobbyOpen, setLobbyOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false); // search row below lg
  const lobbyRef = useRef(null);

  // Lobby tab is highlighted for any lobby-related page
  const lobbyActive =
    LOBBY_LINKS.some((l) => pathname === l.to) ||
    pathname.startsWith("/dashboard/lobby/");

  // Close menus whenever the route changes
  useEffect(() => {
    setLobbyOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Prevent background scroll while the sidebar is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close dropdown on outside click / Escape
  useEffect(() => {
    const onClick = (e) => {
      if (lobbyRef.current && !lobbyRef.current.contains(e.target)) {
        setLobbyOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === "Escape") {
        setLobbyOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const avatar = (
    <img
      src={user?.image || "https://placehold.co/100x100"}
      alt="Profile"
      onError={(e) => {
        e.currentTarget.src = "https://placehold.co/100x100";
      }}
      className="h-9 w-9 rounded-full border-2 border-indigo-100 object-cover"
    />
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/95 shadow-sm backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <button
            onClick={() => navigate("/dashboard")}
            className="shrink-0 text-xl font-extrabold text-gray-900 sm:text-2xl"
            aria-label="Go to dashboard"
          >
            Quiz<span className="text-indigo-600">App</span>
          </button>

          {/* Desktop navigation */}
          <div className="hidden flex-1 items-center gap-1 md:flex md:pl-6">
            {MAIN_LINKS.map((link) => (
              <NavLink key={link.to} to={link.to} className={desktopLinkClass}>
                <Icon d={link.icon} className="h-4 w-4" />
                {link.label}
              </NavLink>
            ))}

            {/* Lobby dropdown */}
            <div className="relative" ref={lobbyRef}>
              <button
                onClick={() => setLobbyOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={lobbyOpen}
                className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  lobbyActive || lobbyOpen
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <Icon d={ICONS.users} className="h-4 w-4" />
                Lobby
                <Icon
                  d={ICONS.chevron}
                  className={`h-4 w-4 transition-transform ${lobbyOpen ? "rotate-180" : ""}`}
                />
              </button>

              {lobbyOpen && (
                <div
                  role="menu"
                  className="absolute left-0 z-50 mt-2 w-56 overflow-hidden rounded-xl border border-gray-200 bg-white py-1 shadow-lg"
                >
                  {LOBBY_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      role="menuitem"
                      className={menuItemClass}
                    >
                      <Icon d={link.icon} className="h-4 w-4" />
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3">
            {/* Search: inline on lg+ */}
            <div className="hidden w-64 lg:block xl:w-72">
              <SearchUser />
            </div>

            {/* Search: icon toggle below lg */}
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search users"
              aria-expanded={searchOpen}
              className={`rounded-lg p-2 transition lg:hidden ${
                searchOpen
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <Icon d={ICONS.search} />
            </button>

            <button
              onClick={() => navigate("/dashboard/create-quiz")}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:px-4"
              aria-label="Add Quiz"
            >
              <Icon d={ICONS.plus} className="h-4 w-4" />
              <span className="hidden sm:inline">Add Quiz</span>
            </button>

            {/* Profile */}
            {user ? (
              <NavLink
                to="/dashboard/profile"
                className="flex items-center gap-3 rounded-lg p-1 transition hover:bg-gray-100"
                title="Profile"
              >
                {avatar}
                <div className="hidden min-w-0 flex-col xl:flex">
                  <span className="max-w-32 truncate text-sm font-semibold text-gray-900">
                    {user.name || "User"}
                  </span>
                  <span className="max-w-32 truncate text-xs text-gray-500">
                    {user.email || ""}
                  </span>
                </div>
              </NavLink>
            ) : (
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 animate-pulse rounded-full bg-gray-200" />
                <span className="hidden text-sm text-gray-400 xl:inline">
                  Loading user...
                </span>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 md:hidden"
            >
              <Icon d={ICONS.menu} />
            </button>
          </div>
        </nav>

        {/* Search row below lg: only the search bar */}
        {searchOpen && (
          <div className="border-t border-gray-200 px-4 py-3 sm:px-6 lg:hidden">
            <SearchUser compact autoFocus onSelect={() => setSearchOpen(false)} />
          </div>
        )}
      </header>

      {/* Mobile sidebar backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 md:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile sidebar */}
      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85%] flex-col bg-white shadow-xl transition-transform duration-300 md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar header */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 px-4">
          <span className="text-xl font-extrabold text-gray-900">
            Quiz<span className="text-indigo-600">App</span>
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100"
          >
            <Icon d={ICONS.close} />
          </button>
        </div>

        {/* Links */}
        <div className="flex-1 overflow-y-auto py-2">
          {MAIN_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={menuItemClass}>
              <Icon d={link.icon} className="h-4 w-4" />
              {link.label}
            </NavLink>
          ))}

          <p className="px-4 pb-1 pt-4 text-xs font-semibold uppercase tracking-wide text-gray-400">
            Lobby
          </p>
          {LOBBY_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={menuItemClass}>
              <Icon d={link.icon} className="h-4 w-4" />
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Footer: profile */}
        {user && (
          <NavLink
            to="/dashboard/profile"
            className="flex shrink-0 items-center gap-3 border-t border-gray-200 p-4 transition hover:bg-gray-50"
          >
            {avatar}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-900">
                {user.name || "User"}
              </p>
              <p className="truncate text-xs text-gray-500">{user.email || ""}</p>
            </div>
          </NavLink>
        )}
      </aside>
    </>
  );
};

export default NavBar;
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
    strokeWidth={1.8}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d={d} />
  </svg>
);

const ICONS = {
  overview: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  quizzes: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  myTests: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",
  users: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  plus: "M12 4v16m8-8H4",
  join: "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3",
  lock: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
  key: "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z",
  myLobbies: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
  choose: "M4 6h10M4 12h7M4 18h7M14 16l2 2 4-4",
  saved: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",
  chevron: "M19 9l-7 7-7-7",
  menu: "M4 6h16M4 12h16M4 18h16",
  close: "M6 18L18 6M6 6l12 12",
  search: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
};

// `also` = extra paths that should keep this link highlighted
const MAIN_LINKS = [
  { label: "Overview", to: "/dashboard/overview", icon: ICONS.overview },
  { label: "All Quizzes", to: "/dashboard/all-quizzes", icon: ICONS.quizzes },
  { label: "My Tests", to: "/dashboard/my-tests", icon: ICONS.myTests },
  {
    label: "Practice",
    to: "/dashboard/choose-question",
    icon: ICONS.choose,
    also: ["/dashboard/coustom-text"],
  },
  { label: "Saved", to: "/dashboard/saved", icon: ICONS.saved },
];

const LOBBY_LINKS = [
  { label: "Create Lobby", to: "/dashboard/create-lobby", icon: ICONS.plus },
  { label: "Join Lobby", to: "/dashboard/join-lobby", icon: ICONS.join },
  { label: "Join Private Room", to: "/dashboard/join-private-room", icon: ICONS.lock },
  { label: "My Lobbies", to: "/dashboard/my-lobbies", icon: ICONS.myLobbies },
];

const ACCOUNT_LINKS = [
  { label: "Change Password", to: "/dashboard/change-password", icon: ICONS.lock },
  { label: "Forgot Password", to: "/dashboard/forgot-password", icon: ICONS.key },
];

const desktopLinkClass = ({ isActive }) =>
  `group flex items-center gap-2 whitespace-nowrap rounded-xl px-2.5 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
    isActive
      ? "bg-indigo-50 text-indigo-700 shadow-sm"
      : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
  }`;

const menuItemClass = ({ isActive }) =>
  `flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${
    isActive
      ? "bg-indigo-50 text-indigo-700"
      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
  }`;

const NavBar = ({ user }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [lobbyOpen, setLobbyOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const lobbyRef = useRef(null);
  const accountRef = useRef(null);

  const lobbyActive =
    LOBBY_LINKS.some((l) => pathname === l.to) ||
    pathname.startsWith("/dashboard/lobby/") ||
    pathname.endsWith("/realquiz-start");

  const accountActive = ACCOUNT_LINKS.some((l) => pathname === l.to);

  const isLinkActive = (link, isActive) =>
    isActive || Boolean(link.also?.includes(pathname));

  useEffect(() => {
    setLobbyOpen(false);
    setAccountOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onClick = (e) => {
      if (lobbyRef.current && !lobbyRef.current.contains(e.target)) {
        setLobbyOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === "Escape") {
        setLobbyOpen(false);
        setAccountOpen(false);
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
        e.currentTarget.onerror = null;
        e.currentTarget.src = "https://placehold.co/100x100";
      }}
      className="h-9 w-9 rounded-full border-2 border-white object-cover shadow-sm ring-1 ring-gray-200"
    />
  );

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-gray-200/80 bg-white/90 shadow-sm shadow-gray-200/30 backdrop-blur-xl">
        <nav className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <button
            onClick={() => navigate("/dashboard/overview")}
            className="group flex shrink-0 items-center gap-2"
            aria-label="Go to dashboard"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-black text-white shadow-md shadow-indigo-200 transition group-hover:scale-105">
              Q
            </span>
            <span className="text-xl font-extrabold tracking-tight text-gray-900">
              Quiz<span className="text-indigo-600">App</span>
            </span>
          </button>

          {/* Desktop Navigation (xl and up, all names visible) */}
          <div className="hidden flex-1 items-center gap-0.5 xl:flex xl:pl-4">
            {MAIN_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  desktopLinkClass({ isActive: isLinkActive(link, isActive) })
                }
              >
                <Icon d={link.icon} className="h-[17px] w-[17px]" />
                {link.label}
              </NavLink>
            ))}

            {/* Lobby Dropdown */}
            <div className="relative" ref={lobbyRef}>
              <button
                onClick={() => setLobbyOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={lobbyOpen}
                className={`flex items-center gap-2 whitespace-nowrap rounded-xl px-2.5 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                  lobbyActive || lobbyOpen
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon d={ICONS.users} className="h-[17px] w-[17px]" />
                Lobby
                <Icon
                  d={ICONS.chevron}
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    lobbyOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {lobbyOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full z-50 mt-3 w-60 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl shadow-gray-200/70 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Multiplayer
                  </p>

                  {LOBBY_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      role="menuitem"
                      className={menuItemClass}
                    >
                      <Icon d={link.icon} className="h-[17px] w-[17px]" />
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 sm:gap-3">

            {/* Desktop Search (2xl and up) */}
            <div className="hidden w-64 2xl:block">
              <SearchUser />
            </div>

            {/* Search button (below 2xl) */}
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search users"
              aria-expanded={searchOpen}
              className={`rounded-xl p-2.5 transition 2xl:hidden ${
                searchOpen
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-gray-500 hover:bg-gray-100"
              }`}
            >
              <Icon d={ICONS.search} />
            </button>

            {/* Add Quiz */}
            <button
              onClick={() => navigate("/dashboard/create-quiz")}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg sm:px-4"
              aria-label="Add Quiz"
            >
              <Icon d={ICONS.plus} className="h-4 w-4" />
              <span className="hidden sm:inline">Create Quiz</span>
            </button>

            {/* Account dropdown (desktop) */}
            <div className="relative hidden xl:block" ref={accountRef}>
              <button
                onClick={() => setAccountOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={accountOpen}
                aria-label="Account settings"
                title="Account settings"
                className={`rounded-xl p-2.5 transition ${
                  accountActive || accountOpen
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-gray-500 hover:bg-gray-100"
                }`}
              >
                <Icon d={ICONS.lock} className="h-[18px] w-[18px]" />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full z-50 mt-3 w-56 rounded-2xl border border-gray-100 bg-white p-2 shadow-xl shadow-gray-200/70 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
                    Account
                  </p>

                  {ACCOUNT_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      role="menuitem"
                      className={menuItemClass}
                    >
                      <Icon d={link.icon} className="h-[17px] w-[17px]" />
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {/* Profile */}
            {user ? (
              <NavLink
                to="/dashboard/profile"
                className="flex items-center gap-2 rounded-xl p-1 transition hover:bg-gray-100 sm:pl-2"
                title="Profile"
              >
                {avatar}
                <div className="hidden min-w-0 flex-col 2xl:flex">
                  <span className="max-w-32 truncate text-sm font-bold text-gray-800">
                    {user.name || "User"}
                  </span>
                  <span className="max-w-32 truncate text-[11px] text-gray-400">
                    {user.email || ""}
                  </span>
                </div>
              </NavLink>
            ) : (
              <div className="h-9 w-9 animate-pulse rounded-full bg-gray-200" />
            )}

            {/* Mobile Menu (below xl) */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="rounded-xl p-2.5 text-gray-600 transition hover:bg-gray-100 xl:hidden"
            >
              <Icon d={ICONS.menu} />
            </button>
          </div>
        </nav>

        {/* Search Row (below 2xl) */}
        {searchOpen && (
          <div className="border-t border-gray-100 bg-white px-4 py-3 sm:px-6 2xl:hidden">
            <SearchUser compact autoFocus onSelect={() => setSearchOpen(false)} />
          </div>
        )}
      </header>

      {/* Mobile Backdrop */}
      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-gray-950/40 backdrop-blur-[2px] transition-opacity duration-300 xl:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Mobile Sidebar */}
      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85%] flex-col border-r border-gray-100 bg-white shadow-2xl transition-transform duration-300 ease-out xl:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Sidebar Header */}
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-gray-100 px-5">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-lg font-black text-white">
              Q
            </span>
            <span className="text-xl font-extrabold text-gray-900">
              Quiz<span className="text-indigo-600">App</span>
            </span>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="rounded-xl p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <Icon d={ICONS.close} />
          </button>
        </div>

        {/* Sidebar Links */}
        <div className="flex-1 overflow-y-auto px-3 py-4">

          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
            Main Menu
          </p>

          <div className="space-y-1">
            {MAIN_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  menuItemClass({ isActive: isLinkActive(link, isActive) })
                }
              >
                <Icon d={link.icon} className="h-[18px] w-[18px]" />
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="my-5 border-t border-gray-100" />

          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
            Multiplayer
          </p>

          <div className="space-y-1">
            {LOBBY_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={menuItemClass}
              >
                <Icon d={link.icon} className="h-[18px] w-[18px]" />
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="my-5 border-t border-gray-100" />

          <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-gray-400">
            Account
          </p>

          <div className="space-y-1">
            {ACCOUNT_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={menuItemClass}
              >
                <Icon d={link.icon} className="h-[18px] w-[18px]" />
                {link.label}
              </NavLink>
            ))}
          </div>

          <div className="my-5 border-t border-gray-100" />

          <button
            onClick={() => {
              navigate("/dashboard/create-quiz");
              setMobileOpen(false);
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-100 transition hover:bg-indigo-700"
          >
            <Icon d={ICONS.plus} className="h-4 w-4" />
            Create New Quiz
          </button>
        </div>

        {/* Profile Footer */}
        {user && (
          <NavLink
            to="/dashboard/profile"
            className="flex shrink-0 items-center gap-3 border-t border-gray-100 bg-gray-50/70 p-4 transition hover:bg-gray-100"
          >
            {avatar}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-gray-900">
                {user.name || "User"}
              </p>
              <p className="truncate text-xs text-gray-500">
                {user.email || ""}
              </p>
            </div>
            <Icon
              d="M9 5l7 7-7 7"
              className="h-4 w-4 text-gray-400"
            />
          </NavLink>
        )}
      </aside>
    </>
  );
};

export default NavBar;
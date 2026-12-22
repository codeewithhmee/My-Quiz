
import React, { useState, useRef, useEffect } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import SearchUser from "./SearchUser";

const BASE_URL = "http://localhost:5000";

const LOGO =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRZHzNm1uYXXt3aLeDM6iGeXj9CYZBz0xtbokBXks41DA&s=10";

// Reusable SVG icon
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
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d={d}
    />
  </svg>
);

const ICONS = {
  overview:
    "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",

  quizzes:
    "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",

  tests:
    "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4",

  practice:
    "M4 6h10M4 12h7M4 18h7M14 16l2 2 4-4",

  saved:
    "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",

  users:
    "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",

  plus: "M12 4v16m8-8H4",

  join:
    "M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M15 12H3",

  lock:
    "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",

  key:
    "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z",

  lobby:
    "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",

  about:
    "M13 16h-1v-4h-1m1-4h.01M12 22a10 10 0 110-20 10 10 0 010 20z",

  profile:
    "M20 21a8 8 0 00-16 0m12-14a4 4 0 11-8 0 4 4 0 018 0z",

  search:
    "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",

  chevron: "M19 9l-7 7-7-7",

  menu: "M4 6h16M4 12h16M4 18h16",

  close: "M6 18L18 6M6 6l12 12",

  logout:
    "M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4m7 14l5-5-5-5m5 5H9",
};

const MAIN_LINKS = [
  {
    label: "Overview",
    to: "/dashboard/overview",
    icon: ICONS.overview,
  },
  {
    label: "All Quizzes",
    to: "/dashboard/all-quizzes",
    icon: ICONS.quizzes,
  },
  {
    label: "My Tests",
    to: "/dashboard/my-tests",
    icon: ICONS.tests,
  },
  {
    label: "Practice",
    to: "/dashboard/choose-question",
    icon: ICONS.practice,
    also: ["/dashboard/coustom-text"],
  },
  {
    label: "Saved",
    to: "/dashboard/saved",
    icon: ICONS.saved,
  },
];

const LOBBY_LINKS = [
  {
    label: "Create Lobby",
    to: "/dashboard/create-lobby",
    icon: ICONS.plus,
  },
  {
    label: "Join Lobby",
    to: "/dashboard/join-lobby",
    icon: ICONS.join,
  },
  {
    label: "Join Private Room",
    to: "/dashboard/join-private-room",
    icon: ICONS.lock,
  },
  {
    label: "My Lobbies",
    to: "/dashboard/my-lobbies",
    icon: ICONS.lobby,
  },
];

const ACCOUNT_LINKS = [
  {
    label: "Change Password",
    to: "/dashboard/change-password",
    icon: ICONS.lock,
  },
  {
    label: "Forgot Password",
    to: "/dashboard/forgot-password",
    icon: ICONS.key,
  },
];

const navLinkClass = ({ isActive }) =>
  `group flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
    isActive
      ? "bg-indigo-50 text-indigo-700 shadow-sm"
      : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
  }`;

const mobileLinkClass = ({ isActive }) =>
  `flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
    isActive
      ? "bg-indigo-50 text-indigo-700"
      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
  }`;

const Logo = ({ mobile = false }) => (
  <div className="flex shrink-0 items-center gap-2.5">
    <img
      src={LOGO}
      alt="QuizApp Logo"
      onError={(e) => {
        e.currentTarget.style.display = "none";
      }}
      className="h-10 w-10 rounded-xl border border-slate-100 bg-white object-contain shadow-sm"
    />

    <span
      className={`font-extrabold tracking-tight text-slate-900 ${
        mobile ? "text-xl" : "text-xl"
      }`}
    >
      <span className="text-indigo-600"></span>
    </span>
  </div>
);

const NavIcon = ({ d, active }) => (
  <Icon
    d={d}
    className={`h-[18px] w-[18px] shrink-0 transition-colors ${
      active
        ? "text-indigo-600"
        : "text-slate-400 group-hover:text-slate-700"
    }`}
  />
);

const NavBar = ({ user }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [lobbyOpen, setLobbyOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const lobbyRef = useRef(null);
  const accountRef = useRef(null);

  const lobbyActive =
    LOBBY_LINKS.some((link) => pathname === link.to) ||
    pathname.startsWith("/dashboard/lobby/") ||
    pathname.endsWith("/realquiz-start");

  const accountActive = ACCOUNT_LINKS.some(
    (link) => pathname === link.to
  );

  const isLinkActive = (link, isActive) =>
    isActive || Boolean(link.also?.includes(pathname));

  // LOGOUT
  const handleLogout = async () => {
    if (loggingOut) return;

    try {
      setLoggingOut(true);

      const response = await fetch(
        `${BASE_URL}/api/auth/logout`,
        {
          method: "POST",
          credentials: "include",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Logout failed");
      }

      // Redirect after successful logout
      window.location.replace("/login");
    } catch (error) {
      console.error("Logout error:", error);

      alert(
        error.message || "Unable to logout. Please try again."
      );

      setLoggingOut(false);
    }
  };

  // Close menus when route changes
  useEffect(() => {
    setLobbyOpen(false);
    setAccountOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Prevent background scrolling on mobile
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close dropdowns on outside click and Escape
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        lobbyRef.current &&
        !lobbyRef.current.contains(event.target)
      ) {
        setLobbyOpen(false);
      }

      if (
        accountRef.current &&
        !accountRef.current.contains(event.target)
      ) {
        setAccountOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setLobbyOpen(false);
        setAccountOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick
      );
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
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
      className="h-9 w-9 rounded-full border-2 border-white object-cover shadow-sm ring-1 ring-slate-200"
    />
  );

  const DropdownLinks = ({ links }) => (
    <div className="space-y-1">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={mobileLinkClass}
        >
          <Icon d={link.icon} className="h-[18px] w-[18px]" />
          {link.label}
        </NavLink>
      ))}
    </div>
  );

  return (
    <>
      {/* ================= DESKTOP NAVBAR ================= */}

      <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/90 shadow-sm shadow-slate-200/30 backdrop-blur-xl">

        <nav className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">

          {/* LOGO */}
          <button
            onClick={() => navigate("/dashboard/overview")}
            aria-label="Go to dashboard"
            className="transition hover:opacity-80"
          >
            <Logo />
          </button>

          {/* MAIN NAVIGATION */}
          <div className="hidden flex-1 items-center justify-center gap-0.5 xl:flex">

            {MAIN_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  navLinkClass({
                    isActive: isLinkActive(link, isActive),
                  })
                }
              >
                <Icon
                  d={link.icon}
                  className="h-[17px] w-[17px]"
                />
                {link.label}
              </NavLink>
            ))}

            {/* LOBBY DROPDOWN */}
            <div className="relative" ref={lobbyRef}>
              <button
                onClick={() => {
                  setLobbyOpen((prev) => !prev);
                  setAccountOpen(false);
                }}
                aria-haspopup="menu"
                aria-expanded={lobbyOpen}
                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition ${
                  lobbyActive || lobbyOpen
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  d={ICONS.users}
                  className="h-[17px] w-[17px]"
                />

                Lobby

                <Icon
                  d={ICONS.chevron}
                  className={`h-3.5 w-3.5 transition-transform ${
                    lobbyOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {lobbyOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full z-50 mt-3 w-64 rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl shadow-slate-200/70 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Multiplayer
                  </p>

                  {LOBBY_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      role="menuitem"
                      className={mobileLinkClass}
                    >
                      <Icon
                        d={link.icon}
                        className="h-[17px] w-[17px]"
                      />
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">

            {/* DESKTOP SEARCH */}
            <div className="hidden w-52 2xl:block">
              <SearchUser />
            </div>

            {/* RESPONSIVE SEARCH BUTTON */}
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search users"
              aria-expanded={searchOpen}
              className={`rounded-xl p-2.5 transition 2xl:hidden ${
                searchOpen
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <Icon d={ICONS.search} />
            </button>

            {/* CREATE QUIZ */}
            <button
              onClick={() => navigate("/dashboard/create-quiz")}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-sm font-bold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:bg-indigo-700 hover:shadow-lg sm:px-4"
            >
              <Icon d={ICONS.plus} className="h-4 w-4" />
              <span className="hidden sm:inline">
                Create Quiz
              </span>
            </button>

            {/* ACCOUNT DROPDOWN */}
            <div
              className="relative hidden xl:block"
              ref={accountRef}
            >
              <button
                onClick={() => {
                  setAccountOpen((prev) => !prev);
                  setLobbyOpen(false);
                }}
                aria-label="Account settings"
                aria-haspopup="menu"
                aria-expanded={accountOpen}
                className={`rounded-xl p-2.5 transition ${
                  accountActive || accountOpen
                    ? "bg-indigo-50 text-indigo-700"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                <Icon d={ICONS.lock} />
              </button>

              {accountOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-full z-50 mt-3 w-60 rounded-2xl border border-slate-100 bg-white p-2 shadow-2xl shadow-slate-200/70 animate-in fade-in slide-in-from-top-2 duration-200"
                >
                  <p className="px-3 pb-2 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    Account Settings
                  </p>

                  {ACCOUNT_LINKS.map((link) => (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      role="menuitem"
                      className={mobileLinkClass}
                    >
                      <Icon
                        d={link.icon}
                        className="h-[17px] w-[17px]"
                      />
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>

            {/* PROFILE */}
            {user ? (
              <NavLink
                to="/dashboard/profile"
                title="My Profile"
                className="flex items-center gap-2 rounded-xl p-1 transition hover:bg-slate-100 sm:pl-2"
              >
                {avatar}

                <div className="hidden min-w-0 flex-col 2xl:flex">
                  <span className="max-w-32 truncate text-sm font-bold text-slate-800">
                    {user.name || "User"}
                  </span>

                  <span className="max-w-32 truncate text-[11px] text-slate-400">
                    {user.email || ""}
                  </span>
                </div>
              </NavLink>
            ) : (
              <div className="h-9 w-9 animate-pulse rounded-full bg-slate-200" />
            )}

            {/* DESKTOP LOGOUT */}
            <button
              onClick={handleLogout}
              disabled={loggingOut}
              title="Logout"
              className="hidden xl:flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Icon d={ICONS.logout} />
              {loggingOut ? "Logging out..." : "Logout"}
            </button>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="rounded-xl p-2.5 text-slate-600 transition hover:bg-slate-100 xl:hidden"
            >
              <Icon d={ICONS.menu} />
            </button>

          </div>
        </nav>

        {/* SEARCH ROW */}
        {searchOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-3 sm:px-6 2xl:hidden">
            <SearchUser
              compact
              autoFocus
              onSelect={() => setSearchOpen(false)}
            />
          </div>
        )}
      </header>

      {/* ================= MOBILE BACKDROP ================= */}

      <div
        onClick={() => setMobileOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm transition-opacity duration-300 xl:hidden ${
          mobileOpen
            ? "opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      {/* ================= MOBILE SIDEBAR ================= */}

      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-50 flex w-80 max-w-[88%] flex-col border-r border-slate-100 bg-white shadow-2xl transition-transform duration-300 ease-out xl:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >

        {/* MOBILE HEADER */}
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-slate-100 px-5">

          <Logo mobile />

          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
            className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100"
          >
            <Icon d={ICONS.close} />
          </button>
        </div>

        {/* MOBILE LINKS */}
        <div className="flex-1 overflow-y-auto px-3 py-5">

          {/* MAIN */}
          <p className="mb-3 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Main Menu
          </p>

          <div className="space-y-1">
            {MAIN_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  mobileLinkClass({
                    isActive: isLinkActive(link, isActive),
                  })
                }
              >
                <Icon
                  d={link.icon}
                  className="h-[18px] w-[18px]"
                />

                {link.label}

                {link.label === "About" && (
                  <span className="ml-auto rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-600">
                    US
                  </span>
                )}
              </NavLink>
            ))}
          </div>

          <div className="my-6 border-t border-slate-100" />

          {/* MULTIPLAYER */}
          <p className="mb-3 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Multiplayer
          </p>

          <DropdownLinks links={LOBBY_LINKS} />

          <div className="my-6 border-t border-slate-100" />

          {/* ACCOUNT */}
          <p className="mb-3 px-4 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
            Account Settings
          </p>

          <DropdownLinks links={ACCOUNT_LINKS} />

          {/* CREATE QUIZ */}
          <button
            onClick={() => {
              navigate("/dashboard/create-quiz");
              setMobileOpen(false);
            }}
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-100 transition hover:bg-indigo-700"
          >
            <Icon d={ICONS.plus} className="h-4 w-4" />
            Create New Quiz
          </button>

          {/* MOBILE LOGOUT */}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="mt-3 flex w-full items-center justify-center gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3.5 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon d={ICONS.logout} className="h-5 w-5" />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>

        </div>

        {/* MOBILE PROFILE FOOTER */}
        {user && (
          <NavLink
            to="/dashboard/profile"
            className="flex shrink-0 items-center gap-3 border-t border-slate-100 bg-slate-50/80 p-4 transition hover:bg-slate-100"
          >
            {avatar}

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-slate-900">
                {user.name || "User"}
              </p>

              <p className="truncate text-xs text-slate-500">
                {user.email || ""}
              </p>
            </div>

            <Icon
              d="M9 5l7 7-7 7"
              className="h-4 w-4 text-slate-400"
            />
          </NavLink>
        )}

      </aside>
    </>
  );
};

export default NavBar;

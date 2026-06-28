 ;
import { useState, useEffect } from "react";
import {
  FiSearch,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../Auth/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const Header = () => {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Categories", href: "#" },
    { name: "Sell", href: "#" },
    { name: "Community", href: "#" },
  ];

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return unsubscribe;
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-green-600"
        >
          BookLoop
        </Link>

        {/* Search */}
        <div className="hidden w-full max-w-md items-center rounded-full bg-gray-100 px-4 py-2 md:flex">
          <FiSearch className="text-gray-500" />

          <input
            type="text"
            placeholder="Search books, authors or ISBN..."
            className="ml-2 w-full bg-transparent outline-none"
          />
        </div>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="font-medium text-gray-700 hover:text-green-600"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-5 lg:flex">

          <FiShoppingCart
            size={22}
            className="cursor-pointer text-gray-700 hover:text-green-600"
          />

          {user ? (
            <div className="dropdown dropdown-end">

              <div
                tabIndex={0}
                role="button"
                className="avatar cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center"
                onClick={() => navigate("/profile")}
                >

                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt="profile"
                    />
                  ) : (
                    <span className="font-bold">
                      {(user.displayName || user.email)
                        .charAt(0)
                        .toUpperCase()}
                    </span>
                  )}

                </div>
              </div>

              {/* <ul
                tabIndex={0}
                className="dropdown-content menu bg-base-100 rounded-box z-[1] mt-3 w-56 p-2 shadow"
              >

                <li className="pointer-events-none">
                  <span className="font-bold">
                    {user.displayName}
                  </span>
                </li>

                <li className="pointer-events-none">
                  <span className="text-xs text-gray-500">
                    {user.email}
                  </span>
                </li>

                <div className="divider my-1"></div>

                <li>
                  <Link to="/profile">
                    <FiUser />
                    Profile
                  </Link>
                </li>

                <li>
                  <button onClick={handleLogout}>
                    Logout
                  </button>
                </li>

              </ul> */}

            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 rounded-full bg-green-600 px-5 py-2 text-white transition hover:bg-green-700"
            >
              <FiUser />
              Log In
            </button>
          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t bg-white px-6 py-5 lg:hidden">

          <div className="mb-5 flex items-center rounded-full bg-gray-100 px-4 py-2">
            <FiSearch className="text-gray-500" />

            <input
              type="text"
              placeholder="Search books..."
              className="ml-2 w-full bg-transparent outline-none"
            />
          </div>

          <div className="flex flex-col gap-4">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="font-medium text-gray-700 hover:text-green-600"
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <>
                {/* <p className="font-semibold">
                  {user.displayName}
                </p>

                <p className="text-sm text-gray-500">
                  {user.email}
                </p> */}

                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-red-500 py-3 text-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-green-600 py-3 text-white"
              >
                <FiUser />
                Log In
              </button>
            )}

          </div>

        </div>
      )}
    </header>
  );
};

export default Header ;
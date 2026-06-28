import React, { useEffect, useState } from "react";
import { auth } from "../Auth/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { ScaleLoader } from "react-spinners";
import {
  FiLogOut,
  FiEdit2,
  FiChevronRight,
  FiGlobe,
  FiDollarSign,
  FiLayers,
  FiShield,
  FiSmartphone,
  FiLock,
} from "react-icons/fi";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        navigate("/login");
      } else {
        setUser(currentUser);
      }
    });

    return unsubscribe;
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="flex h-screen items-center justify-center">
        <ScaleLoader
  color="#26ba22"
  height={35}
/>
      </div>
    );
  }

  // Settings rows shown in the list — wire onClick to real routes as you build them out
  const settingsGroups = [
    [
      { icon: FiGlobe, label: "Language" },
      { icon: FiDollarSign, label: "Currencies" },
      { icon: FiLayers, label: "Appearance" },
    ],
    [
      { icon: FiShield, label: "Application Security" },
      { icon: FiSmartphone, label: "Manage Devices" },
      { icon: FiLock, label: "Change Password" },
    ],
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-6 sm:py-10">
      <div className="w-full max-w-sm sm:max-w-md mx-auto">
        {/* Page title */}
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
          Profile
        </h1>

        {/* Profile card */}
        <div className="bg-white rounded-2xl shadow-sm p-5 sm:p-6 text-center mb-4">
          {/* Avatar */}
          <div className="flex justify-center mb-3">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt="profile"
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover border-4 border-orange-100"
              />
            ) : (
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-green-600 flex items-center justify-center text-white text-2xl sm:text-3xl font-bold">
                {user.email?.charAt(0).toUpperCase()}
              </div>
            )}
          </div>

          {/* Name */}
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">
            {user.displayName || "User"}
          </h2>

          {/* Email */}
          <p className="text-gray-500 text-sm mt-0.5 break-all">
            {user.email}
          </p>

          {/* Provider / verified pill row */}
          {/* <p className="text-gray-400 text-xs mt-1">
            {user.providerData[0]?.providerId || "email"} ·{" "}
          </p> */}

          {/* Edit Profile button */}
          <button
            onClick={() => navigate("/profile/edit")}
            className="mt-4 w-full sm:w-auto sm:px-8 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-600 text-white font-medium py-2.5 px-6 rounded-full transition"
          >
            <FiEdit2 className="text-sm" />
            Edit Profile
          </button>
        </div>

        {/* Settings list groups */}
        {settingsGroups.map((group, gi) => (
          <div
            key={gi}
            className="bg-white rounded-2xl shadow-sm mb-4 overflow-hidden divide-y divide-gray-100"
          >
            {group.map(({ icon: Icon, label }, i) => (
              <button
                key={i}
                className="w-full flex items-center justify-between px-4 sm:px-5 py-3.5 hover:bg-gray-50 transition text-left"
              >
                <span className="flex items-center gap-3 text-gray-700 text-sm sm:text-base">
                  <Icon className="text-gray-500" />
                  {label}
                </span>
                <FiChevronRight className="text-gray-400" />
              </button>
            ))}
          </div>
        ))}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 border border-red-500 text-red-500 hover:bg-red-500 hover:text-white py-2.5 rounded-xl transition"
        >
          <FiLogOut />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
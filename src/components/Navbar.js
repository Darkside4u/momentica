// components/Navbar.jsx
import { useState } from "react";
import ProfileDropdown from "./ProfileDropdown";

const Navbar = () => {
  return (
    <div className="w-full flex justify-between items-center px-6 py-3 bg-white shadow-md fixed top-0 z-50">
      <h1 className="text-xl font-bold">Event System</h1>
      <ProfileDropdown />
    </div>
  );
};

export default Navbar;

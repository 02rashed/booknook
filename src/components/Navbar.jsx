
"use client";

import Signup from "@/components/signup";
import Signin from "@/components/signin";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const pathname = usePathname();
  const router = useRouter();

  const { data: session } = authClient.useSession();
  const user = session?.user;

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "All Books", href: "/books" },
    { name: "Add Book", href: "/addbook" },
    { name: "My Books", href: "/mybooks" },
    { name: "My Borrows", href: "/borrows" },
  ];

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  const renderProfile = () => (
    <div className="relative">
      <button
        onClick={() => setProfileOpen(!profileOpen)}
        className="w-10 h-10 rounded-full bg-[#07883f] cursor-pointer text-white font-bold overflow-hidden flex items-center justify-center"
      >
        {user?.image ? (
          <img
            src={user.image}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        ) : (
          user?.name?.charAt(0).toUpperCase()
        )}
      </button>

      {profileOpen && (
        <div className="absolute right-0 mt-3 w-56 bg-white shadow-xl rounded-xl border p-3 z-50">

          <div className="border-b pb-3 mb-2">
            <p className="font-semibold text-gray-800">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.email}</p>
          </div>

          <Link
            href="/myprofile"
            onClick={() => setProfileOpen(false)}
            className="block p-2 hover:bg-green-50 rounded-lg"
          >
            Edit Profile
          </Link>

          <button
            onClick={handleLogout}
            className="w-full text-left p-2 text-red-500 cursor-pointer hover:bg-red-50 rounded-lg"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-[#07883f]">
            <Image src="/logo.png" width={28} height={28} alt="logo" />
            BookNook
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2 rounded-md text-sm ${
                  pathname === link.href
                    ? "bg-green-50 text-[#07883f] font-semibold"
                    : "text-gray-700 hover:text-[#07883f]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {user ? renderProfile() : <><Signin /><Signup /></>}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-2xl"
          >
            {isOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden p-4 border-t space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block p-2 rounded hover:bg-green-50"
            >
              {link.name}
            </Link>
          ))}

          <div className="border-t pt-3">
            {user ? renderProfile() : <><Signin /><Signup /></>}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

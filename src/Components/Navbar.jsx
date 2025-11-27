"use client";
import { navbarItems } from "@/Data/NavItems";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { Menu } from "lucide-react";
import MobileSidebar from "./MobileSidebar";

function Dropdown({ menu, show }) {
  return (
    <div
      className="fixed left-0 top-[70px] w-full bg-white shadow-lg z-30 overflow-hidden transition-all duration-200 ease-out hidden md:block"
      style={{
        transform: show ? "scaleY(1)" : "scaleY(0)",
        transformOrigin: "top",
        opacity: show ? 1 : 0,
      }}
    >
      <div className="max-w-[1120px] mx-auto p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {menu.groups?.map((group) => (
            <div key={group.title}>
              <div className="text-xs tracking-widest text-gray-400 uppercase mb-3">
                {group.title}
              </div>

              <div className="flex flex-col gap-2">
                {group.items.map((it) => (
                  <Link
                    key={it.title}
                    href="#"
                    className="flex items-start gap-3 p-2 rounded-md hover:bg-gray-50 transition-colors"
                  >
                    <div className="w-9 h-9 flex items-center justify-center">
                      {it.icon}
                    </div>

                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-gray-800">
                        {it.title}
                      </span>
                      <span className="text-xs text-gray-500">{it.desc}</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [openIndex, setOpenIndex] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleEnter = (idx) => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setOpenIndex(idx), 120);
  };

  const handleLeave = () => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setOpenIndex(null), 150);
  };

  return (
    <>
      <div className="flex items-center justify-between px-6 py-4 border-b border-transparent">
        <Image
          width={100}
          height={30}
          src="/images/logo-clickup-light.svg"
          alt="logo"
        />

        <div className="hidden md:flex items-center justify-center gap-6">
          {navbarItems.map((item, idx) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => handleEnter(idx)}
              onMouseLeave={handleLeave}
            >
              <div className="text-[#646464] cursor-pointer whitespace-nowrap 
                  flex items-center justify-center rounded-md gap-2 p-1.5 
                  hover:bg-[rgba(0,0,0,.06)] text-sm font-medium">
                <span>{item.label}</span>
                {item.icon}
              </div>

              {item.groups && (
                <Dropdown menu={item} show={openIndex === idx} />
              )}
            </div>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="bg-[#f0f0f0] text-black px-3 py-2 rounded-md text-sm font-semibold h-8">
            Login
          </button>
          <button className="bg-black text-white px-6 py-2 rounded-md text-sm font-semibold h-8">
            Sign Up
          </button>
        </div>

        <div className="flex md:hidden items-center gap-4">
          <button className="bg-black text-white px-3 py-2 rounded-md text-sm font-semibold cursor-pointer">
            Sign Up
          </button>
          <button onClick={() => setMobileOpen(true)} className="text-2xl cursor-pointer">
            <Menu />
          </button>
        </div>
      </div>

      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

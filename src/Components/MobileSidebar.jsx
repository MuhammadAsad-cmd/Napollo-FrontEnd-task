import { navbarItems } from "@/Data/NavItems";
import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function MobileSidebar({ open, onClose }) {
    return (
        <>
            <div
                className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${open ? "opacity-100 visible" : "opacity-0 invisible"
                    }`}
                onClick={onClose}
            />
            <div
                className={`fixed top-0 right-0 w-[85%] max-w-[380px] h-full bg-white z-50 p-6 overflow-y-auto transition-transform duration-300 
          ${open ? "translate-x-0" : "translate-x-full"}`}
            >
                <div className="flex items-center justify-between mb-6">
                    <Image
                        width={110}
                        height={35}
                        src="/images/logo-clickup-light.svg"
                        alt="logo"
                    />
                    <button onClick={onClose} className="text-2xl cursor-pointer">
                        <X />
                    </button>
                </div>

                <div className="flex flex-col gap-6">
                    {navbarItems.map((item) => (
                        <div key={item.label}>
                            <div className="text-lg font-medium text-black">{item.label}</div>

                            {item.groups && (
                                <div className="mt-3 flex flex-col gap-4 ml-2">
                                    {item.groups.map((group) => (
                                        <div key={group.title}>
                                            <div className="text-xs text-gray-400 uppercase">
                                                {group.title}
                                            </div>

                                            <div className="flex flex-col mt-2 gap-3">
                                                {group.items.map((it) => (
                                                    <Link
                                                        key={it.title}
                                                        href="#"
                                                        className="flex items-start gap-3 p-2 rounded-md hover:bg-gray-50"
                                                    >
                                                        <div className="w-9 h-9 flex items-center justify-center">
                                                            {it.icon}
                                                        </div>

                                                        <div>
                                                            <div className="text-sm font-medium">{it.title}</div>
                                                            <div className="text-xs text-gray-500">{it.desc}</div>
                                                        </div>
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-10 flex flex-col gap-4">
                    <button className="bg-[#f0f0f0] text-black px-3 py-2 rounded-md text-sm font-semibold h-10">
                        Login
                    </button>
                    <button className="bg-black text-white px-3 py-2 rounded-md text-sm font-semibold h-10">
                        Sign Up
                    </button>
                </div>
            </div>
        </>
    );
}
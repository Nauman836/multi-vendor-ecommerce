"use client";

import { useState, Fragment } from "react";
import {
    FiShoppingCart,
    FiBell,
    FiUser,
    FiMenu,
} from "react-icons/fi";
import { AnimatePresence } from "framer-motion";
import MobileSidebar from "./MobileSidebar";
import SearchBar from "../searchbar/SearchBar";
import { Menu, Transition } from "@headlessui/react";

function classNames(...classes) {
    return classes.filter(Boolean).join(" ");
}

export default function Navbar() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 shadow-lg">
            <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white p-2 rounded-md hover:bg-white/20"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open menu"
                    >
                        <FiMenu size={22} />
                    </button>

                    {/* Logo */}
                    <div className="flex-shrink-0 text-white font-bold text-xl">
                        Multi<span className="text-yellow-300">Shop</span>
                    </div>

                    {/* Search Bar (hidden on mobile) */}
                    <div className="hidden md:flex flex-1 justify-center px-6">
                        <SearchBar />
                    </div>

                    {/* Icons */}
                    <div className="flex items-center space-x-4">
                        {/* Cart (static example) */}
                        <button className="text-white hover:text-yellow-200 relative">
                            <FiShoppingCart size={22} />
                            <span className="absolute -top-2 -right-2 bg-yellow-400 text-xs font-bold rounded-full px-1">
                                2
                            </span>
                        </button>

                        {/* Notifications Dropdown */}
                        <Menu as="div" className="relative">
                            <Menu.Button className="text-white hover:text-yellow-200 relative mt-1.5">
                                <FiBell size={22} />
                                <span className="absolute -top-2 -right-2 bg-red-500 text-xs font-bold rounded-full px-1">
                                    3
                                </span>
                            </Menu.Button>

                            <Transition
                                as={Fragment}
                                enter="transition ease-out duration-150"
                                enterFrom="opacity-0 translate-y-1"
                                enterTo="opacity-100 translate-y-0"
                                leave="transition ease-in duration-100"
                                leaveFrom="opacity-100 translate-y-0"
                                leaveTo="opacity-0 translate-y-1"
                            >
                                <Menu.Items className="absolute right-0 mt-2 w-64 origin-top-right bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                    <div className="py-2">
                                        <Menu.Item>
                                            {({ active }) => (
                                                <div
                                                    className={classNames(
                                                        active ? "bg-gray-100" : "",
                                                        "px-4 py-2 text-sm text-gray-700 cursor-pointer"
                                                    )}
                                                >
                                                    New sale: iPhone 15
                                                </div>
                                            )}
                                        </Menu.Item>
                                        <Menu.Item>
                                            {({ active }) => (
                                                <div
                                                    className={classNames(
                                                        active ? "bg-gray-100" : "",
                                                        "px-4 py-2 text-sm text-gray-700 cursor-pointer"
                                                    )}
                                                >
                                                    Order #1234 shipped
                                                </div>
                                            )}
                                        </Menu.Item>
                                        <Menu.Item>
                                            {({ active }) => (
                                                <div
                                                    className={classNames(
                                                        active ? "bg-gray-100" : "",
                                                        "px-4 py-2 text-sm text-gray-700 cursor-pointer"
                                                    )}
                                                >
                                                    Discount offer ending soon!
                                                </div>
                                            )}
                                        </Menu.Item>
                                    </div>
                                </Menu.Items>
                            </Transition>
                        </Menu>

                        {/* User Profile Dropdown */}
                        <Menu as="div" className="relative">
                            <Menu.Button className="text-white hover:text-yellow-200">
                                <FiUser size={22} />
                            </Menu.Button>

                            <Transition
                                as={Fragment}
                                enter="transition ease-out duration-150"
                                enterFrom="opacity-0 translate-y-1"
                                enterTo="opacity-100 translate-y-0"
                                leave="transition ease-in duration-100"
                                leaveFrom="opacity-100 translate-y-0"
                                leaveTo="opacity-0 translate-y-1"
                            >
                                <Menu.Items className="absolute right-0 mt-2 w-48 origin-top-right bg-white rounded-lg shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                                    <div className="py-2">
                                        <Menu.Item>
                                            {({ active }) => (
                                                <a
                                                    href="/profile"
                                                    className={classNames(
                                                        active ? "bg-gray-100" : "",
                                                        "block px-4 py-2 text-sm text-gray-700"
                                                    )}
                                                >
                                                    Profile
                                                </a>
                                            )}
                                        </Menu.Item>
                                        <Menu.Item>
                                            {({ active }) => (
                                                <a
                                                    href="/orders"
                                                    className={classNames(
                                                        active ? "bg-gray-100" : "",
                                                        "block px-4 py-2 text-sm text-gray-700"
                                                    )}
                                                >
                                                    Orders
                                                </a>
                                            )}
                                        </Menu.Item>
                                        <Menu.Item>
                                            {({ active }) => (
                                                <a
                                                    href="/settings"
                                                    className={classNames(
                                                        active ? "bg-gray-100" : "",
                                                        "block px-4 py-2 text-sm text-gray-700"
                                                    )}
                                                >
                                                    Settings
                                                </a>
                                            )}
                                        </Menu.Item>
                                        <Menu.Item>
                                            {({ active }) => (
                                                <button
                                                    className={classNames(
                                                        active ? "bg-red-50" : "",
                                                        "block w-full text-left px-4 py-2 text-sm text-red-600"
                                                    )}
                                                >
                                                    Logout
                                                </button>
                                            )}
                                        </Menu.Item>
                                    </div>
                                </Menu.Items>
                            </Transition>
                        </Menu>
                    </div>
                </div>
            </div>

            {/* Mobile Sidebar */}
            <AnimatePresence>
                {sidebarOpen && (
                    <MobileSidebar onClose={() => setSidebarOpen(false)} />
                )}
            </AnimatePresence>
        </header>
    );
}
import "./Header.css";
import { HiMagnifyingGlass } from "react-icons/hi2";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useState } from "react";
import WhatsappLogo from "../../assets/header/logo.webp";
import { RxAvatar } from "react-icons/rx";
import { MdOutlinePushPin } from "react-icons/md";
import UserAvatar from "../../assets/desktop-header/user-avatar.png";
import { IoIosMoon } from "react-icons/io";
import { MdInsertComment } from "react-icons/md";

const Header = () => {

    const [open, setOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const toggleSearchBar = () => {
        setSearchOpen(!searchOpen);
    }

    const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    }

    return (
        <>
            <header className="shadow-sm shadow-gray-300 dark:bg-slate-700 dark:shadow-slate-600 md:border-b-[#ccc] md:bg-white">
                {/* Mobile Header */}
                <div className="mobile-header md:hidden">
                    <div className="header-section border-2 border-b-[#ccc] dark:border-slate-500 px-[0.9rem] py-[1.1rem] fixed w-full left-0 right-0 z-10 bg-green-700 text-white dark:bg-slate-700">
                        <div className="header-section__inner flex items-center justify-between">
                            <div className="header-section__logo flex items-center gap-1">
                                <div className="whatsapp-logo-block w-[1.1rem]" onClick={toggleSidebar}>
                                    <img src={WhatsappLogo} alt="whatsapp-logo" className="img-fluid" />
                                </div>
                                <h4 className="text-[0.95rem] mb-0 font-raleway tracking-wide capitalize font-medium leading-1">
                                    Whatsapp</h4>
                            </div>
                            <div className={`header-section__navigation-block absolute top-11 left-[-280px] w-[280px] h-screen shadow-md shadow-[#ccc] border-1 border-[#ccc] py-1 px-3 bg-[#fff] dark:bg-slate-700 dark:border-slate-500 dark:shadow-slate-600 transition-all duration-500 ${isSidebarOpen ? "open" : ""}`}>
                                <ul className="navigation-menu pl-0 m-0">
                                    <li className="border-b-[1px] border-b-[#000] py-2 text-[#000] dark:text-[#fff] dark:border-b-slate-500">
                                        <div className="user-chat-block flex items-center justify-between font-raleway">
                                            <div className="user-data flex items-center justify-end gap-2">
                                                <div className="user-avatar">
                                                    <RxAvatar className="text-[1.7rem]" />
                                                </div>
                                                <div className="user-info">
                                                    <h4 className="m-0 text-[0.9rem] tracking-wide font-medium capitalize">John Smith</h4>
                                                    <div className="user-message">
                                                        <p className="m-0 text-[0.75rem] tracking-wide text-slate-700 font-medium dark:text-[#fff]">Sure,sounds good...</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="user-cta grid gap-y-1">
                                                <div className="chat-time-block">
                                                    <p className="m-0 text-[0.7rem] tracking-wide font-medium">1:32 AM</p>
                                                </div>
                                                <div className="user-chat-pin flex justify-end">
                                                    <MdOutlinePushPin className="text-[1rem]" />
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-section__mobile-cta flex items-center gap-2">
                                <div className="header-section__mobile-search-bar" onClick={toggleSearchBar}>
                                    <HiMagnifyingGlass className='mobile-cta search-icon' />
                                </div>
                                <div className="header-section__option-dropdown relative">
                                    <BsThreeDotsVertical
                                        className="dropdown-icon"
                                        onClick={() => {
                                            console.log("Clicked!!")
                                            setOpen(!open)
                                        }}
                                    />
                                    {open && (
                                        <ul className="dropdown-menu absolute top-[35px] right-0 bg-white text-black shadow-lg shadow-gray-400 rounded-md w-[12rem] py-2">
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">New Group</li>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Linked Devices</li>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Payments</li>
                                            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`header-section__search-block pt-[4.1rem] flex items-center gap-2 px-2 border-2 border-b-[#ddd] pb-[0.6rem] bg-[#fff] dark:bg-slate-700 dark:border-slate-500 fixed w-full left-0 right-0 top-[-100px] transition-all duration-500 z-5 ${searchOpen ? "opened" : ""}`}>
                        <input type="text" name="search" id="search" className="search-input w-full border-1 border-[#ccc] p-2 pb-1 pt-1 text-[0.9rem] capitalize font-medium tracking-wide font-raleway rounded bg-[#fff] dark:bg-slate-700 dark:text-white dark:placeholder-slate-300" placeholder="search user here..." />
                        <div className="search-bar__icon-block">
                            <HiMagnifyingGlass className='mobile-cta search-icon text-green-700 font-medium focus:border-[#ccc] focus:outline-none dark:text-white' />
                        </div>
                    </div>
                </div>
                {/* Desktop Header */}
                <div className="desktop-header-section sm:hidden md:block px-[0.6rem]">
                    <div className="desktop-header__inner">
                        <div className="grid grid-cols-12 gap-[0.65rem]">
                            <div className="2xl:col-span-4 xl:col-span-4 lg:col-span-4 md:col-span-5 sm:col-span-12 xs:col-span-12 border-r border-[#ccc] py-[0.5rem] pr-[0.74rem] md:py-[0.4rem] dark:border-slate-500">
                                <div className="header-section__left-block flex items-center justify-between">
                                    <div className="whatsapp-logo-block w-[2rem] md:w-[1.8rem] align-middle pt-[0.15rem] flex items-center gap-1">
                                        <img src={WhatsappLogo} alt="whatsapp-logo" className="w-full h-auto" />
                                        <h4 className="text-[0.85rem] mb-0 font-raleway tracking-wide capitalize font-medium leading-1 md:dark:text-white">
                                            Whatsapp</h4>
                                    </div>
                                    <div className="desktop-header-cta flex items-center gap-3 md:dark:text-white">
                                        <div className="header-theme-block">
                                            <IoIosMoon className="theme-icon dark-icon" />
                                        </div>
                                        <div className="header-section__all-contacts">
                                            <MdInsertComment className="all-contact-icon" />
                                        </div>
                                        <div className="header-section__option-dropdown relative">
                                            <BsThreeDotsVertical
                                                className="dropdown-icon"
                                                onClick={() => {
                                                    console.log("Clicked!!")
                                                    setOpen(!open)
                                                }}
                                            />
                                            {open && (
                                                <ul className="dropdown-menu absolute top-[35px] right-0 bg-white text-black shadow-lg shadow-gray-400 rounded-md w-[12rem] py-2">
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">New Group</li>
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Linked Devices</li>
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Payments</li>
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="2xl:col-span-8 xl:col-span-8 lg:col-span-8 md:col-span-7 sm:col-span-12 xs:col-span-12 py-[0.5rem] md:py-[0.4rem] pl-1">
                                <div className="header-right-block flex items-center justify-between">
                                    <div className="user-avatar-block flex items-center gap-2">
                                        <div className="user-avatar__image w-[2.3rem] md:w-[2rem]">
                                            <img src={UserAvatar} alt="user-avatar" className="user-image w-full h-auto" />
                                        </div>
                                        <div className="user-desc">
                                            <p className="user-name m-0 font-raleway capitalize font-medium tracking-wide text-[0.9rem] md:text[0.8rem] md:dark:text-white">john smith
                                                <span className="block text-[0.8rem] dark:text-white text-green-600 lowercase font-medium">online</span>
                                            </p>
                                        </div>
                                    </div>
                                    <div className="desktop-right-section__cta flex items-center gap-2 md:dark:text-white">
                                        <div className="header-section__mobile-search-bar" onClick={toggleSearchBar}>
                                            <HiMagnifyingGlass className='mobile-cta search-icon' />
                                        </div>
                                        <div className="header-section__option-dropdown relative">
                                            <BsThreeDotsVertical
                                                className="dropdown-icon"
                                                onClick={() => {
                                                    console.log("Clicked!!")
                                                    setOpen(!open)
                                                }}
                                            />
                                            {open && (
                                                <ul className="dropdown-menu absolute top-[35px] right-0 bg-white text-black shadow-lg shadow-gray-400 rounded-md w-[12rem] py-2">
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">New Group</li>
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Linked Devices</li>
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Payments</li>
                                                    <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Settings</li>
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
            {isSidebarOpen && <div className="sidebar-backdrop fixed top-0 left-0 w-full h-full bg-black opacity-50 z-5" onClick={toggleSidebar}></div>}
        </>
    )
}

export default Header
import { MdOutlinePushPin } from "react-icons/md";
import UserAvatar from "../../assets/desktop-header/user-avatar.png";
import { HiMagnifyingGlass } from "react-icons/hi2";

const ChatMenu = () => {
    return (
        <>
            <div className="chat-menu-section hidden md:block">
                <div className="chat-menu-section__inner">
                    <div className="chat-menu__box h-screen shadow-md shadow-[#ccc] border border-[#ccc] py-1 px-3 bg-[#fff] dark:bg-slate-700 dark:border-slate-700 dark:shadow-slate-600 transition-all duration-500">
                        <ul className="navigation-menu pl-0 m-0">
                        <div className="chat-menu__search-block flex items-center gap-2 px-1 pt-[0.6rem] pb-[0.8rem] border-b border-b-[#ccc] bg-[#fff] dark:bg-slate-700 dark:border-slate-500 transition-all duration-500 z-5">
                            <input type="text" name="search" id="search" className="search-input w-full border-1 border-[#ccc] p-2 pb-1 pt-1 text-[0.9rem] capitalize font-medium tracking-wide font-raleway rounded bg-[#fff] dark:bg-slate-700 dark:text-white dark:placeholder-slate-300" placeholder="search user here..." />
                            <div className="search-bar__icon-block">
                                <HiMagnifyingGlass className='mobile-cta search-icon text-green-700 font-medium focus:border-[#ccc] focus:outline-none dark:text-white' />
                            </div>
                        </div>
                            <li className="border-b-[1px] border-b-[#ccc] py-[0.6rem] text-[#000] dark:text-[#fff] dark:border-b-slate-500">
                                <div className="user-chat-block flex items-center justify-between font-raleway">
                                    <div className="user-data flex items-center justify-end gap-2">
                                        <div className="user-avatar w-[2.8rem]">
                                            <img src={UserAvatar} alt="user-avatar" className="user-image w-full h-auto" />
                                        </div>
                                        <div className="user-info">
                                            <h4 className="m-0 text-[0.9rem] tracking-wide font-medium capitalize">John Smith</h4>
                                            <div className="user-message">
                                                <p className="m-0 text-[0.85rem] tracking-wide text-slate-700 font-medium dark:text-[#fff]">Sure,sounds good</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="user-cta grid gap-y-1">
                                        <div className="chat-time-block">
                                            <p className="m-0 text-[0.75rem] tracking-wide font-medium">1:32 AM</p>
                                        </div>
                                        <div className="user-chat-pin flex justify-end">
                                            <MdOutlinePushPin className="text-[1.1rem]" />
                                        </div>
                                    </div>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ChatMenu
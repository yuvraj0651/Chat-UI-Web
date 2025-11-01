import { useEffect, useRef, useState } from "react";
import { GoPaperclip } from "react-icons/go";
import { IoMdSend } from "react-icons/io";

const ChatMessages = () => {

    const [messages, setMessages] = useState([
        { id: 1, text: "Hey! How are you?", time: "08:58", sent: false },
        { id: 2, text: "I’m good, you?", time: "09:01", sent: true },
        { id: 3, text: "What time should we meet?", time: "12:30", sent: true },
        { id: 4, text: "Let's meet at the coffee shop.", time: "18:03", sent: false },
        { id: 5, text: "Sure, sounds good.", time: "18:05", sent: true },
    ]);

    const [newMsg, setNewMsg] = useState("");

    const messageEndRef = useRef(null);

    useEffect(() => {
        messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSendMessage = () => {
        if (newMsg.trim() === "") return;

        const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });

        const msgObj = {
            id: crypto.randomUUID(),
            text: newMsg,
            time,
            sent: true,
        }

        setMessages([...messages, msgObj]);
        setNewMsg("");
    }

    return (
        <>
            <div className="chat-messages-section relative h-screen w-full overflow-y-auto p-3">
                <div className="chat-messages__inner">
                    <div className='flex flex-col gap-3 px-4 pt-1 md:pt-0 absolute left-0 right-0 bottom-[3.8rem]'>
                        {messages.map((msg) => (
                            <div key={msg.id} className={`flex w-full ${msg.sent ? 'justify-end' : 'justify-start'}`}>
                                <div className={`relative max-w-[80%] px-3 py-2 rounded-lg shadow-sm text-sm font-medium font-raleway mb-4 border border-[#ccc] ${msg.sent ? "bg-green-200 text-gray-900 rounded-br-none" : "bg-white text-gray-900 rounded-bl-none"}`}>{msg.text}
                                    <span className='block text-[0.75rem] text-gray-500 font-medium absolute bottom-[-1.3rem] right-2 dark:text-white font-sans tracking-wide'>{msg.time}</span>
                                </div>
                            </div>
                        ))}
                        <div ref={messageEndRef} />
                    </div>
                    <div className="message-box flex items-center gap-3 border border-[#ccc] py-[0.7rem] px-3 shadow-sm shadow-slate-600 bg-slate-200 dark:bg-slate-700 dark:text-white dark:border-slate-500
                        dark:shadow-slate-700 absolute bottom-0 left-0 right-0 w-full max-w-full">
                        <div className="chat-attachments-block">
                            <GoPaperclip className='attach-icon cursor-pointer' />
                        </div>
                        <div className="chat-input-block flex-1">
                            <input type="text" value={newMsg} onChange={(e) => setNewMsg(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSendMessage()} name="msg-box" id="message-box" className='msg-box w-full py-1 px-2 tracking-wide font-normal text-[#2c2c2c]  dark:bg-slate-600 dark:placeholder-slate-300 text-[0.9rem] border-none outline-0' placeholder='Type a message here...' />
                        </div>
                        <div className="message-send-block cursor-pointer">
                            <button type="button" className='send-btn' onClick={handleSendMessage}>
                                <IoMdSend />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default ChatMessages
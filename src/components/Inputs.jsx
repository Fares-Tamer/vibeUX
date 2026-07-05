import { ArrowUp, FileText, Image, Mic } from 'lucide-react'

import { useEffect, useRef, useState } from 'react'
import { sendPromptApi } from '../Services/ApiKey';


export default function Inputs() {
    const [message, setMessages] = useState([])
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const chatRef = useRef(null);

    useEffect(() => {
        if (chatRef.current) {
            chatRef.current.scrollTop = chatRef.current.scrollHeight;
        }
    }, [message, loading]);



    const handleSend = async () => {
        if (!input.trim()) return;

        // 1️⃣ ضيف رسالة المستخدم
        setMessages(prev => [
            ...prev,
            { role: "user", content: input }
        ]);

        const currentMessage = input;
        setInput("");
        setLoading(true);
        // 2️⃣ هات رد الـ AI
        const res = await sendPromptApi(currentMessage);
        setLoading(false);
        // 3️⃣ ضيف رد الـ AI
        setMessages(prev => [
            ...prev,
            { role: "assistant", content: res.reply }
        ]);
    }


    return <>

        {/* <BodyInputs /> */}
        <div className="max-w-3xl mx-auto mt-10 space-y-4 px-4">
            {message.map((msg, index) => (
                <div
                    key={index}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"
                        }`}
                >
                    <div
                        className={`
          px-4 py-2 rounded-2xl max-w-xs
          ${msg.role === "user"
                                ? "bg-blue-500 text-white"
                                : "bg-gray-200 text-gray-800"
                            }
        `}
                    >
                        {msg.content}
                    </div>
                </div>
            ))}
            {loading && (
                <div className="flex justify-start">
                    <div className="px-4 py-2 rounded-2xl bg-gray-200 text-gray-500 animate-pulse">
                        AI is thinking...
                    </div>
                </div>
            )}
        </div>

        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-3xl px-4">

            <div className="
        relative
        bg-white/80
        backdrop-blur-xl
        rounded-3xl
        shadow-2xl
        border
        border-white/40
        p-6
      ">

                {/* Left Gradient Accent */}
                <div className="absolute left-0 top-6 bottom-6 w-1 rounded-full bg-linear-to-b from-blue-500 to-purple-600" />

                {/* Input */}
                <input
                    type="text"
                    placeholder="e.g. An AI-powered UX Operating System that guides UX designers"
                    className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-400 pr-16"
                    value={input} onChange={(e) => setInput(e.target.value)}
                />

                {/* Bottom Controls */}
                <div className="flex items-center justify-between mt-6">

                    {/* Left Icons */}
                    <div className="flex gap-3 text-gray-500">
                        <button className="p-2 rounded-full hover:bg-gray-100 transition">
                            <FileText size={18} />
                        </button>

                        <button className="p-2 rounded-full hover:bg-gray-100 transition">
                            <Image size={18} />
                        </button>

                        <button className="p-2 rounded-full hover:bg-gray-100 transition">
                            <Mic size={18} />
                        </button>
                    </div>

                    {/* Send Button */}
                    <button onClick={handleSend} className="
            w-10 h-10
            flex items-center justify-center
            rounded-full
            bg-linear-to-r
            from-blue-500
            to-purple-600
            text-white
            shadow-lg
            hover:scale-105
            transition
          ">
                        <ArrowUp size={18} />
                    </button>

                </div>

            </div>
        </div>

    </>
};
import { ArrowUp, FileText, Image, Mic } from 'lucide-react'


export default function Inputs() {
    return <>

        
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
                    <button className="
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
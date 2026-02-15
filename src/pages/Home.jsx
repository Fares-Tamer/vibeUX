

import logo1 from "../assets/WhatsApp_Image_2026-02-14_at_6.55.42_PM-removebg-preview.png";
import logo from "../assets/Frame 1000003024.png"
import { ArrowRight, Sparkles, Search } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="min-h-screen bg-linear-to-br from-sky-100 via-indigo-100 to-purple-200" style={{
                backgroundImage: `url('src/assets/Ellipse 1.png')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}>

            {/* NAVBAR */}
            <nav className="flex items-center justify-between px-8 pt-5" >
                <img src={logo} />
                <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
                    <li className="text-indigo-600 cursor-pointer " >Product</li>
                    <li className="hover:text-indigo-600 cursor-pointer">Pricing</li>
                    <li className="hover:text-indigo-600 cursor-pointer">How It Works</li>
                </ul>

                <button className="flex items-center gap-2 bg-linear-to-r from-blue-500 to-purple-600 text-white px-5 py-2 rounded-full font-medium hover:scale-105 transition">
                    Sign Up <ArrowRight size={16} />
                </button>
            </nav>

            {/* HERO */}
            <section className="flex flex-col items-center text-center mt-45 px-4 relative " > 

                <div className="space-x-2 relative ">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-4xl font-montserrat">
                    Turn Your UX Process <br />
                    Into a Structured{" "}
                    <span className="bg-linear-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                        AI Workflow
                    </span>
                </h1>
                <div className="hidden md:flex gap-3 absolute right-0 top-5 ">
                    <div className="p-4 rounded-full bg-blue-500 text-white shadow-lg">
                        <Sparkles />
                    </div>
                    <div className="p-4 rounded-full bg-purple-500 text-white shadow-lg">
                        <Search />
                    </div>
                </div>
            </div>

            <p className="mt-6 text-gray-600 max-w-2xl text-lg">
                Stop losing context in messy AI chats. Plan, research, analyze,
                and document your entire UX process in one organized system.
            </p>

            {/* ACTION BUTTONS */}
            <div className="flex gap-4 mt-10">
                <button className="px-6 py-3 rounded-full border border-indigo-400 text-indigo-600 font-medium hover:bg-indigo-50 transition">
                    Last Projects
                </button>

                <Link to={'/new-project'}  className="flex items-center gap-2 px-6 py-3 rounded-full bg-linear-to-r from-blue-500 to-purple-600 text-white font-medium hover:scale-105 transition">
                    New Project <ArrowRight size={18} />
                </Link >
            </div>

            {/* FLOATING ICONS */}


        </section>
        </div >
    );
};

export default Home;




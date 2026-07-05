
import { ArrowRight, Plus } from "lucide-react";
import logo from "../assets/Frame 1000003024.png"
import { Link } from "react-router-dom";

const projects = [
    { title: "Project Alpha: Fintech Onboarding Flow", type: "RESEARCH", progress: 3, total: 8, updated: "2h ago", color: "blue" },
    { title: "User Persona Engine: Global Retail", type: "ANALYSIS", progress: 5, total: 8, updated: "1d ago", color: "orange" },
    { title: "Q4 E-commerce Checkout Audit", type: "COMPLETED", progress: 8, total: 8, updated: "4d ago", color: "green" },
    { title: "SaaS Productivity Dashboard Redesign", type: "STRATEGY", progress: 2, total: 8, updated: "3d ago", color: "purple" },
    { title: "Mobile App Accessibility Validation", type: "TESTING", progress: 6, total: 8, updated: "5h ago", color: "blue" },
];

const colorMap = {
    blue: "text-blue-500",
    orange: "text-orange-400",
    green: "text-green-500",
    purple: "text-purple-400",
};

export default function ProjectsPage() {
    return <>
        <nav className="flex items-center justify-between px-8 pt-5 bg-gray-100" >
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
        <div className="p-8 bg-gray-100 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold">Your Projects</h1>
                    <p className="text-gray-500">Continue working on your previous UX processes or start a new one.</p>
                </div>
                <Link to={'/new-project'} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                    New Project
                </Link>
            </div>

            <div className="flex mb-4">
                <input
                    type="text"
                    placeholder="Search projects..."
                    className="flex-1 p-2 border rounded-lg mr-2"
                />
                <button className="border px-3 py-2 rounded-lg mr-2">Filter</button>
                <button className="border px-3 py-2 rounded-lg">Sort</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {projects.map((proj, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-lg shadow">
                        <span className={`text-xs font-semibold ${colorMap[proj.color]} uppercase`}>{proj.type}</span>
                        <h2 className="font-bold text-lg mt-2">{proj.title}</h2>
                        <div className="mt-4">
                            <div className="text-gray-500 text-xs mb-1">Progress</div>
                            <div className="bg-gray-200 rounded-full h-2 w-full">
                                <div
                                    className={`${colorMap[proj.color]} h-2 rounded-full`}
                                    style={{ width: `${(proj.progress / proj.total) * 100}%` }}
                                ></div>
                            </div>
                            <div className="text-right text-xs text-gray-400 mt-1">
                                Step {proj.progress} of {proj.total}
                            </div>
                        </div>
                        <div className="mt-2 text-xs text-gray-400">Updated {proj.updated}</div>
                        <button className="mt-3 text-blue-500 text-sm hover:underline">Open Project →</button>
                    </div>
                ))}

                <div className="bg-white p-6 rounded-lg shadow flex flex-col justify-center items-center text-gray-400 border-dashed border-2 border-gray-300 hover:border-gray-400 cursor-pointer">
                    <Plus size={32} />
                    <span className="mt-2">Start New Project</span>
                    <p className="text-xs text-center mt-1">Deploy AI to analyze your next UX flow</p>
                </div>
            </div>
        </div>
    </>

}

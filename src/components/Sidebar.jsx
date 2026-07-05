import { useContext, useState } from "react";
import { ChevronDown, ChevronRight, ExternalLink } from "lucide-react";
import logo from "../assets/Frame 1000003024.png"
import { SidebarContext } from "../Context/SidebarContext";

const Sidebar = () => {
    const [openSection, setOpenSection] = useState("empathize");
    const { exist} = useContext(SidebarContext)
    const { columns } = useContext(SidebarContext)
    const toggleSection = (section) => {
        setOpenSection(openSection === section ? null : section);
    };

    return (
        <div className="w-72 min-h-screen border-r border-gray-200 bg-white px-6 py-6 flex flex-col">

            {/* Logo */}
            <div className="flex items-center mb-10">
                <img src={logo} className="w-25" />

            </div>

            {/* Design Process */}
            {
                exist&&<div className="mb-8">
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-4">
                    Design Process
                </h3>

                {/* EMPATHIZE */}
                <div>
                    <button
                        onClick={() => toggleSection("empathize")}
                        className="flex items-center justify-between w-full text-left font-medium text-gray-700 py-2"
                    >
                        <span>Emphasize</span>
                        {openSection === "empathize" ? (
                            <ChevronDown size={16} />
                        ) : (
                            <ChevronRight size={16} />
                        )}
                    </button>

                    {openSection === "empathize" && (
                        columns[0].items.map((item) => {
                            return <div className="ml-4 mt-2 space-y-2 text-sm text-gray-600">

                                <div className="flex items-center justify-between hover:text-black cursor-pointer">
                                    {item}
                                    <ExternalLink size={14} />
                                </div>
                            </div>
                    }) 


                    )}
                </div>

                {/* IDEATE */}
                <div className="mt-4">
                    <button
                        onClick={() => toggleSection("ideate")}
                        className="flex items-center justify-between w-full text-left font-medium text-gray-700 py-2"
                    >
                        <span>Ideate</span>
                        {openSection === "ideate" ? (
                            <ChevronDown size={16} />
                        ) : (
                            <ChevronRight size={16} />
                        )}
                    </button>
                </div>
                {openSection === "ideate" && ( 
                        columns[1].items.map((item) => {
                            return <div className="ml-4 mt-2 space-y-2 text-sm text-gray-600">

                                <div className="flex items-center justify-between hover:text-black cursor-pointer">
                                    {item}
                                    <ExternalLink size={14} />
                                </div>
                            </div>
                    }) 
                )} 
                {/* TEST */}
                <div className="mt-2">
                    <button
                        onClick={() => toggleSection("test")}
                        className="flex items-center justify-between w-full text-left font-medium text-gray-700 py-2"
                    >
                        <span>Test</span>
                        {openSection === "test" ? (
                            <ChevronDown size={16} />
                        ) : (
                            <ChevronRight size={16} />
                        )}
                    </button>
                    {openSection === "test" && ( 
                        columns[2].items.map((item) => {
                            return <div className="ml-4 mt-2 space-y-2 text-sm text-gray-600">

                                <div className="flex items-center justify-between hover:text-black cursor-pointer">
                                    {item}
                                    <ExternalLink size={14} />
                                </div>
                            </div>
                    }) 
                )} 
                </div>

                {/* DEFINE */}
                <div className="mt-2">
                    <button
                        onClick={() => toggleSection("define")}
                        className="flex items-center justify-between w-full text-left font-medium text-gray-700 py-2"
                    >
                        <span>Define</span>
                        {openSection === "define" ? (
                            <ChevronDown size={16} />
                        ) : (
                            <ChevronRight size={16} />
                        )}
                    </button>
                    {openSection === "define" && ( 
                        columns[1].items.map((item) => {
                            return <div className="ml-4 mt-2 space-y-2 text-sm text-gray-600">

                                <div className="flex items-center justify-between hover:text-black cursor-pointer">
                                    {item}
                                    <ExternalLink size={14} />
                                </div>
                            </div>
                    }) 
                )} 
                </div>

                {/* PROTOTYPE */}
                <div className="mt-2">
                    <button
                        onClick={() => toggleSection("prototype")}
                        className="flex items-center justify-between w-full text-left font-medium text-gray-700 py-2"
                    >
                        <span>Prototype</span>
                        {openSection === "prototype" ? (
                            <ChevronDown size={16} />
                        ) : (
                            <ChevronRight size={16} />
                        )}
                    </button>
                    {openSection === "prototype" && ( 
                        columns[1].items.map((item) => {
                            return <div className="ml-4 mt-2 space-y-2 text-sm text-gray-600">

                                <div className="flex items-center justify-between hover:text-black cursor-pointer">
                                    {item}
                                    <ExternalLink size={14} />
                                </div>
                            </div>
                    }) 
                )} 
                </div>

            </div>
            }

            {/* Documents */}
            <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase mb-4">
                    Documents
                </h3>

                <div className="flex items-center justify-between text-gray-700 hover:text-black cursor-pointer mb-3">
                    PRD
                    <ExternalLink size={14} />
                </div>

                <div className="flex items-center justify-between text-gray-700 hover:text-black cursor-pointer">
                    UX Process Document
                    <ExternalLink size={14} />
                </div>
            </div>

        </div>
    );
};

export default Sidebar;

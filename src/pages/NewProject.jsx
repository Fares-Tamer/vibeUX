
import { Pencil, Trash2, Plus, ArrowRight } from 'lucide-react';
import logo from "../assets/Frame 1000003024.png"
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { SidebarContext } from '../Context/SidebarContext';
import ChooseWay from '../components/ChooseWay';
export default function NewProject() {
    const [open, setOpen] = useState(false)
    

    const { columns, setColumns ,exist} = useContext(SidebarContext)

    const [value, setValue] = useState()
    const [selectedColumnId, setSelectedColumnId] = useState(null);


    const handleAddItem = () => {
        if (!value.trim()) return;

        setColumns((prev) =>
            prev.map((col) =>
                col.id === selectedColumnId
                    ? { ...col, items: [...col.items, value] }
                    : col
            )
        );
        setValue("");
        setOpen(false);
    };

    const handleDeleteColumn = (id) => {
        setColumns((prev) =>
            prev.filter((col) =>
                col.id !== id))
    }

    const handleDeleteItem = (columnId, itemIndex) => {
        setColumns((prev) => {
            const updateColumns = prev.map((col) => {
                // بنقارن بالـ ID عشان نضمن إننا في العمود الصح
                if (col.id === columnId) {
                    return {
                        ...col,
                        // بنفلتر المصفوفة بناءً على مكان العنصر (index)
                        items: col.items.filter((_, index) => index !== itemIndex)
                    };
                }
                // لو مش هو ده العمود، رجعه زي ما هو
                return col;
            });
            return updateColumns.filter((col) => col.items.length > 0)
        });
    };

    return <>
        <nav className="flex items-center justify-between px-8 pt-5  " >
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





        <div className="p-8 bg-white min-h-screen font-sans">
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Create New Project</h1>
                <p className="text-gray-500 mt-1">Let's set up your project and define the UX approach.</p>
            </div>

            {/* Project Name Input */}
            <div className="mb-10">
                <label className="block text-sm font-semibold mb-2">Project Name</label>
                <input
                    type="text"
                    placeholder="e.g. Car Care Booking Platform"
                    className="w-full p-3 border border-gray-300 rounded-full px-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Design Process Section */}
            <div className="mb-4">
                <h2 className="text-lg font-bold">Design Process</h2>
                <p className="text-gray-500 text-sm">Define how your UX process will run. You can follow our structured AI-guided framework...</p>
            </div>

            <ChooseWay  />

            {/* Kanban Board */}
            {exist && <div className="flex gap-0 overflow-x-auto border border-gray-200 rounded-lg">
                {columns.map((col, index) => (
                    <div key={col.id} className={`flex-1 min-w-62.5 border-r border-gray-200 last:border-r-0 flex flex-col`}>
                        {/* Column Header */}
                        <div className="p-4 flex items-center justify-between border-bottom">
                            <div className="flex items-center gap-3">
                                <span className="flex items-center justify-center w-8 h-8 border-2 border-gray-200 rounded-full font-bold ">
                                    {index + 1}
                                </span>
                                <span className="font-bold text-lg">{col.title}</span>
                            </div>
                            <div className="flex gap-2 text-gray-400">
                                <Pencil size={16} className="cursor-pointer hover:text-gray-600" />
                                <Trash2 size={16} className="cursor-pointer hover:text-red-500" onClick={() => handleDeleteColumn(col.id)} />
                            </div>
                        </div>

                        {/* Items List */}
                        <div className="p-4 space-y-3 grow bg-white">
                            {col.items.map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between bg-gray-50 border border-gray-200 px-4 py-2 rounded-full text-sm text-gray-700">
                                    {item}
                                    <button onClick={() => handleDeleteItem(col.id, idx)} className="w-5 h-px bg-gray-400 cursor-pointer "></button>
                                </div>
                            ))}
                        </div>

                        {/* Add Item Button */}
                        <div className="p-4 border-t border-gray-100">
                            <button onClick={() => { setOpen(true), setSelectedColumnId(col.id) }} className="text-gray-400 hover:text-black transition-colors">
                                <Plus size={20} />
                            </button>
                        </div>
                    </div>
                ))}

                {/* Add Column Button */}
                <div className="w-12 flex items-start justify-center pt-4 border-l border-gray-200 bg-gray-50">
                    <Plus size={24} className="text-gray-400 cursor-pointer" onClick={() => setOpen(true)} />
                </div>
            </div>}

            {/* Footer Buttons */}
            <div className="mt-10 flex gap-4">
                <Link to={'/'} className="px-8 py-3 border border-gray-400 rounded-full font-semibold hover:bg-gray-50">
                    Cancel
                </Link>
                <Link to={'/project'} className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold flex items-center gap-2 hover:bg-blue-700">
                    Create
                    <div className="bg-white/20 p-1 rounded-full">
                        <ArrowRight size={18} />
                    </div>
                </Link>
            </div>
        </div>
        {open && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

            <div className="bg-white p-8 rounded-xl w-full max-w-md shadow-2xl">

                <h1 className="font-semibold text-3xl mb-4">
                    Add Step
                </h1>

                <input
                    type="text"
                    placeholder="Add Step..."
                    className="w-full border border-gray-300 rounded-lg px-4 py-2
      focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />

                <div className="flex justify-end gap-3 mt-6">
                    <button
                        onClick={() => setOpen(false)}
                        className="px-4 py-2 text-gray-600 hover:text-black"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleAddItem}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                    >
                        Add
                    </button>
                </div>

            </div>
        </div>

        }





    </>
}

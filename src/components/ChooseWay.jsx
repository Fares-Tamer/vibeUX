import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { SidebarContext } from '../Context/SidebarContext'

export default function ChooseWay() {
    const [processType, setProcessType] = useState('custom') 
    const {setExist} = useContext(SidebarContext) 
    
    return <> 
        <div className="flex gap-4 mt-4 mb-5">

            {/* AI Guided */}
            <button
                onClick={() => {setProcessType("ai"),setExist(false)}}  
                className={`flex items-center gap-3 px-6 py-4 rounded-full border transition-all
      ${processType === "ai"
                        ? "border-indigo-500 bg-indigo-50 text-indigo-600"
                        : "border-gray-300 text-gray-600 hover:border-gray-400"}
    `}
            >
                <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
        ${processType === "ai"
                            ? "border-indigo-500"
                            : "border-gray-400"}
      `} 
                >
                    {processType === "ai" && (
                        <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></div>
                    )}
                </div >

                AI Guided (Recommended)
            </button>


            {/* Custom Workflow */}
            <button
                onClick={() => {setProcessType("custom"),setExist(true)}}
                className={`flex items-center gap-3 px-6 py-4 rounded-full border transition-all
      ${processType === "custom"
                        ? "border-indigo-500 bg-indigo-50 text-indigo-600"
                        : "border-gray-300 text-gray-600 hover:border-gray-400"}
    `} 
            >
                <div
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
        ${processType === "custom"
                            ? "border-indigo-500"
                            : "border-gray-400"}
      `}
                >
                    {processType === "custom" && (
                        <div className="w-2.5 h-2.5 bg-indigo-500 rounded-full"></div>
                    )}
                </div>

                Custom Workflow
            </button>

        </div>




    </>
}

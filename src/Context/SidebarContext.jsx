import { createContext, useState } from 'react'


export const SidebarContext = createContext() 
export default function SidebarContextProvider({children}) {
    const [columns, setColumns] = useState([
            { id: 1, title: 'Emphasize', items: ['User Surveys', 'User Interview', 'Competitive Analysis'] },
            { id: 2, title: 'Define', items: ['User Personas', 'Empathy Map', 'Affinity Map', 'User Journey Map'] },
            { id: 3, title: 'Ideate', items: ['Information Architecture', 'Site Map', 'User Flow'] },
            { id: 4, title: 'Prototype', items: ['Wireframe', 'Visual Design', 'Micro-Interactions', 'Interactive Prototype'] },
            { id: 5, title: 'Test', items: ['Gather Feedback', 'Usability Testing'] },
        ]);
    const [exist, setExist] = useState(true)
  return <SidebarContext.Provider value={{columns,setColumns,exist,setExist}}> 
  {children}
  </SidebarContext.Provider>
}

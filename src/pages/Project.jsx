import Inputs from "../components/Inputs";
import Sidebar from "../components/Sidebar";

const ProjectLayout = ({ children }) => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 bg-gray-50 min-h-screen">
        <Inputs/>
      </div>
    </div>
  );
}; 

export default ProjectLayout;



import { Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AuthLayout from "./layouts/AuthLayout";
import HomeLayout from "./layouts/HomeLayout";
import Home from "./pages/Home";
import NewProject from "./pages/NewProject";
import Project from "./pages/Project";
import ProjectsPage from "./pages/MyProjects";


export default function App() {
  return <>
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>
      <Route element={<HomeLayout />}>
        <Route path="/" element={<Home />} />
        <Route path = "/new-project" element={<NewProject/>}/>
        <Route path="/project" element={<Project/>}/>
        <Route path="/myProjects" element={<ProjectsPage/>}/> 
      </Route>

    </Routes>


  </>
}


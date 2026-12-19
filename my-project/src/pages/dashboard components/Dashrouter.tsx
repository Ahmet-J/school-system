
import Sidebar from "./sidebar";
import Navbar from "./navbar";
import { SidebarProvider} from "../../components/ui/sidebar";
import { Outlet } from "react-router-dom";

const Dashrouter = () => {
  return (
    <SidebarProvider defaultOpen={true}>
      <div className="flex h-screen w-full">
        <Sidebar />
        <div className="flex flex-1 flex-col overflow-hidden">
          <Navbar />
         <Outlet />
        </div>
      </div>
    </SidebarProvider>
  );
};

export default Dashrouter;
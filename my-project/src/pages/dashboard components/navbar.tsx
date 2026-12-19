import { DarkModeToggle } from "../../components/dark-mode-toggle";


const Navbar = () => {
  return (
   <><div className="w-full h-20 bg-gray-300 dark:bg-white flex items-center justify-end gap-10 px-6  ">

      <DarkModeToggle />dark:bg-white 
      

    </div>
    <hr className=" border-t border-gray-200 dark:border-white" /></>
  )
};

export default Navbar;
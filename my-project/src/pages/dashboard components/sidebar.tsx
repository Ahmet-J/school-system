import admin from '../../assets/admin.png'
import teacher from '../../assets/teachers.png'
import student from '../../assets/student.png'
import classImg from "../../assets/class.png"
import subject from "../../assets/subjects.png"
import attendance from "../../assets/attendances.png"
import payment from "../../assets/payments.png"
import dash from '../../assets/dashboard.png'
import { useNavigate } from 'react-router-dom'




const sidebar = () => {
    const navigate = useNavigate()
    return (
        <div className="w-80 h-full  border-r-2 ">
            <div className="flex flex-col items-center cursor-pointer pt-6">
                <div className='relative hover:scale-105 transition duration-200'>
                    <img src={admin} alt="" className='w-14 h-14 rounded-full object-cover ring-2 ring-blue-500/20' />
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                </div>

                <h1 className="text-center text-[22px] font-semibold mt-3 text-black dark:text-white">
                    EduAdmin
                </h1>

                <p className="text-center text-[12px] text-gray-500 dark:text-gray-400 -mt-1">
                    Administrator
                </p>
            </div>

            <hr className="mt-5 border-t border-gray-200 dark:border-gray-700" /> <br /> <br /> <br />


         <div className='flex items-center gap-2 -mt-8 transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-x-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded-xl p-2 cursor-pointer'>
            <img src={dash} alt=""  className="w-10 h-10 object-contain bg-white rounded-full object-cover ml-10   transition-transform duration-500 hover:rotate-6 hover:scale-110"/>
            <p className="text-gray-700 dark:text-gray-300 ml-5  font-[Poppins]" onClick={()=> navigate('/dashboard')}> Dashboard</p>
         </div>

         <div className="flex items-center gap-2 mt-10 transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-x-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded-xl p-2 cursor-pointer ">
  <img src={teacher} alt="" className="w-10 h-10 object-contain bg-white rounded-full object-cover ml-10   transition-transform duration-500 hover:rotate-6 hover:scale-110"/>
  <p className="text-gray-700 dark:text-gray-300 ml-5  font-[Poppins] " onClick={()=> navigate('/dashboard/Getallteacher')}>Teacher</p>
</div>

          <div className="flex items-center gap-2 mt-10 transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-x-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded-xl p-2 cursor-pointer">
            <img src={student} alt="" className='w-10 h-10 object-contain bg-white rounded-full object-cover ml-10   transition-transform duration-500 hover:rotate-6 hover:scale-110' />
            <p className='text-gray-700 dark:text-gray-300 ml-5 font-[Poppins]'>Student</p>
          </div>
           
           <div className='flex items-center gap-2 mt-10 transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-x-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded-xl p-2 cursor-pointer' >
            <img src={classImg} alt=""  className='w-10 h-10 object-contain bg-white rounded-full object-cover ml-10  transition-transform duration-500 hover:rotate-6 hover:scale-110'/>
             <p className='text-gray-700 dark:text-gray-300 ml-5 font-[Poppins]'>Class</p>
           </div>

           <div className='flex items-center gap-2 mt-10 transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-x-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded-xl p-2 cursor-pointer' >
            <img src={subject} alt=""  className='w-10 h-10 object-contain bg-white rounded-full object-cover ml-10  transition-transform duration-500 hover:rotate-6 hover:scale-110'/>
             <p className='text-gray-700 dark:text-gray-300 ml-5 font-[Poppins]'>Subject</p>
           </div>
            
           <div className='flex items-center gap-2 mt-10 transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-x-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded-xl p-2 cursor-pointer' >
            <img src={attendance} alt=""  className='w-10 h-10 object-contain bg-white rounded-full object-cover ml-10  transition-transform duration-500 hover:rotate-6 hover:scale-110'/>
             <p className='text-gray-700 dark:text-gray-300 ml-5 font-[Poppins]'>Attendance</p>
           </div>

           <div className='flex items-center gap-2 mt-10 transition-all duration-500 ease-in-out hover:scale-105 hover:-translate-x-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded-xl p-2 cursor-pointer' >
            <img src={payment} alt=""  className='w-10 h-10 object-contain bg-white rounded-full object-cover ml-10  transition-transform duration-500 hover:rotate-6 hover:scale-110'/>
             <p className='text-gray-700 dark:text-gray-300 ml-5 font-[Poppins]'>Payment</p>
           </div>
          



        </div>
        
        
        
        
        
        
    
        
    )
}
export default sidebar
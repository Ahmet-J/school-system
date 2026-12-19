import { createBrowserRouter, Outlet } from "react-router-dom"
import Loginpage from "./pages/loginpage"

import { Home } from "lucide-react"
import Getallteacher from "./pages/dashboard front-end/teachers.tsx/getallteachers"
import Newteacher from "./pages/dashboard front-end/teachers.tsx/newteacher"
import Updateteacher from "./pages/dashboard front-end/teachers.tsx/updateteacher"
import DashboardLayout from "./pages/dashboard components/dashboardlayout"

function Router() {
  return (
    <div>
      <Outlet />
    </div>
  )
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Router />,
    children: [
      {
        index: true,
        element: <Loginpage />,
      },
    ],

  },
  {
    path : '/dashboard',
    element: <DashboardLayout />,
    children : [
      {
        index : true,
        element: <Home />
      },
      {
        path : 'Getallteacher',
        children : [
          {
            index: true,
            element: <Getallteacher />
          },
          {
            path: 'newteacher',
            element: <Newteacher/>
          },
          {
             
            path : 'update/:id',
            element : <Updateteacher/>
                    
          },
         
          
        ]
      }
  
    ]
  }
])

export default router

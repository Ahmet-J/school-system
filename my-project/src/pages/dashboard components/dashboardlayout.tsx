import { useState, useRef, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FolderKanban,
  FileText,
  AlertCircle,
  LogOut,
  Menu,
  X,
  ChevronRight,
  UserCircle,
  Settings,
  Building2,
  Home,
  Shield,
  BarChart3,
  Bell,
  Search,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { cn } from "../../lib/utils";
import { DarkModeToggle } from "../../components/dark-mode-toggle";
import { AppDispatch } from "../../Redux/store";
import { useDispatch, useSelector } from "react-redux";
// import { logout } from "@/Redux/slice/Dashboard back/pages/userinfo";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Badge } from "../../components/ui/badge";
import { Input } from "../../components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../components/ui/tooltip";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

// Import all data fetching actions
// import { getallteachers} from "../../Redux/slice/dashboard back/teachers folder/getallteachers";
// import { getalldepartmentfn } from "@/Redux/slice/Dashboard back/Department parts/GetallDepartment";
// import { getallstationsfn } from "@/Redux/slice/Dashboard back/Station folder/Getallstations";
// import { getalldetentionfn } from "@/Redux/slice/Dashboard back/Detention Folder/Getalldetentions";
// import { getallcasesfn } from "@/Redux/slice/Dashboard back/Case folder/Getallcases";
// import { getallcrimefn } from "@/Redux/slice/Dashboard back/Crime folder/Getallcrime";
// import { getallreportfn } from "@/Redux/slice/Dashboard back/Report folder/Getallreports";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../../components/ui/dropdown-menu";
import { getallteachers } from "../../Redux/slice/dashboard back/teachers folder/getallteachers";

interface SearchResult {
  type: string;
  id: number;
  title: string;
  subtitle: string;
  icon: any;
  color: string;
  path: string;
}

// Navigation items with colors
const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    color: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    name: "Teachers",
    href: "/dashboard/Getallteacher",
    icon: FolderKanban,
    color: "from-emerald-500 to-teal-500",
    bgColor: "bg-emerald-100 dark:bg-emerald-900/30",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    name: "Stations",
    href: "/dashboard/station",
    icon: Building2,
    color: "from-teal-500 to-cyan-500",
    bgColor: "bg-teal-100 dark:bg-teal-900/30",
    textColor: "text-teal-600 dark:text-teal-400",
  },
  {
    name: "Officer",
    href: "/dashboard/officer",
    icon: Users,
    color: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    name: "Case",
    href: "/dashboard/case",
    icon: Briefcase,
    color: "from-blue-600 to-indigo-600",
    bgColor: "bg-blue-100 dark:bg-blue-900/30",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    name: "Crime",
    href: "/dashboard/crime",
    icon: AlertCircle,
    color: "from-red-500 to-pink-500",
    bgColor: "bg-red-100 dark:bg-red-900/30",
    textColor: "text-red-600 dark:text-red-400",
  },
  {
    name: "Report",
    href: "/dashboard/report",
    icon: FileText,
    color: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-100 dark:bg-amber-900/30",
    textColor: "text-amber-600 dark:text-amber-400",
  },
  {
    name: "Detention",
    href: "/dashboard/detention",
    icon: UserCircle,
    color: "from-cyan-500 to-blue-500",
    bgColor: "bg-cyan-100 dark:bg-cyan-900/30",
    textColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
    color: "from-purple-600 to-pink-600",
    bgColor: "bg-purple-100 dark:bg-purple-900/30",
    textColor: "text-purple-600 dark:text-purple-400",
  },
];

const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showSearchDialog, setShowSearchDialog] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  const userMenuRef = useRef<HTMLDivElement>(null);
  
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  // Get data from Redux store
  const officersState = useSelector((state: any) => state.getallofficers);
  const departmentsState = useSelector((state: any) => state.getalldepartment);
  const stationsState = useSelector((state: any) => state.getallstations);
  const detentionsState = useSelector((state: any) => state.getalldetention);
  const casesState = useSelector((state: any) => state.getallcases);
  const crimesState = useSelector((state: any) => state.getallcrimes);
  const reportsState = useSelector((state: any) => state.getallreport);

  // Fetch all data on mount
  useEffect(() => {
    dispatch(getallteachers());
    // dispatch(getalldepartmentfn());
    // dispatch(getallstationsfn());
    // dispatch(getalldetentionfn());
    // dispatch(getallcasesfn());
    // dispatch(getallcrimefn());
    // dispatch(getallreportfn());
  }, [dispatch]);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Search functionality
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const results: SearchResult[] = [];

    // Search officers
    officersState?.data?.forEach((officer: any) => {
      if (officer.full_name?.toLowerCase().includes(query) || 
          officer.badgeNumber?.toLowerCase().includes(query) ||
          officer.email?.toLowerCase().includes(query)) {
        results.push({
          type: "Officer",
          id: officer.id,
          title: officer.full_name || "Unknown",
          subtitle: `Badge: ${officer.badgeNumber || "N/A"} • ${officer.rank || "Officer"}`,
          icon: Users,
          color: "from-purple-500 to-violet-500",
          path: `/dashboard/officer/one/${officer.id}`,
        });
      }
    });

    // Search departments
    departmentsState?.data?.forEach((dept: any) => {
      if (dept.name?.toLowerCase().includes(query) || 
          dept.location?.toLowerCase().includes(query)) {
        results.push({
          type: "Department",
          id: dept.id,
          title: dept.name || "Unknown",
          subtitle: `Location: ${dept.location || "N/A"}`,
          icon: FolderKanban,
          color: "from-emerald-500 to-teal-500",
          path: `/dashboard/department/one/${dept.id}`,
        });
      }
    });

    // Search stations
    stationsState?.data?.forEach((station: any) => {
      if (station.name?.toLowerCase().includes(query) || 
          station.location?.toLowerCase().includes(query)) {
        results.push({
          type: "Station",
          id: station.id,
          title: station.name || "Unknown",
          subtitle: `Location: ${station.location || "N/A"}`,
          icon: Building2,
          color: "from-teal-500 to-cyan-500",
          path: `/dashboard/station/one/${station.id}`,
        });
      }
    });

    // Search cases
    casesState?.data?.forEach((caseItem: any) => {
      if (caseItem.case_number?.toLowerCase().includes(query) || 
          caseItem.title?.toLowerCase().includes(query) ||
          caseItem.full_name?.toLowerCase().includes(query)) {
        results.push({
          type: "Case",
          id: caseItem.id,
          title: caseItem.case_number || "Unknown",
          subtitle: `${caseItem.title} • ${caseItem.full_name}`,
          icon: Briefcase,
          color: "from-blue-600 to-indigo-600",
          path: `/dashboard/case/getone/${caseItem.id}`,
        });
      }
    });

    // Search crimes
    crimesState?.data?.forEach((crime: any) => {
      if (crime.crime_type?.toLowerCase().includes(query) || 
          crime.full_name?.toLowerCase().includes(query)) {
        results.push({
          type: "Crime",
          id: crime.id,
          title: crime.crime_type || "Unknown",
          subtitle: `Reported by: ${crime.full_name || "N/A"}`,
          icon: AlertCircle,
          color: "from-red-500 to-pink-500",
          path: `/dashboard/crime/getone/${crime.id}`,
        });
      }
    });

    // Search detentions
    detentionsState?.data?.forEach((detention: any) => {
      if (detention.detention_number?.toLowerCase().includes(query) || 
          detention.full_name?.toLowerCase().includes(query)) {
        results.push({
          type: "Detention",
          id: detention.id,
          title: detention.detention_number || "Unknown",
          subtitle: `${detention.full_name} • Cell: ${detention.cell_number || "N/A"}`,
          icon: UserCircle,
          color: "from-cyan-500 to-blue-500",
          path: `/dashboard/detention/getone/${detention.id}`,
        });
      }
    });

    // Search reports
    reportsState?.data?.forEach((report: any) => {
      if (report.report_number?.toLowerCase().includes(query) || 
          report.title?.toLowerCase().includes(query) ||
          report.full_name?.toLowerCase().includes(query)) {
        results.push({
          type: "Report",
          id: report.id,
          title: report.report_number || "Unknown",
          subtitle: `${report.title} • ${report.full_name}`,
          icon: FileText,
          color: "from-amber-500 to-orange-500",
          path: `/dashboard/report/getone/${report.id}`,
        });
      }
    });

    setSearchResults(results.slice(0, 8));
  }, [searchQuery, officersState, departmentsState, stationsState, casesState, crimesState, detentionsState, reportsState]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
    setShowUserMenu(false);
  };

  const handleSettingsClick = () => {
    navigate("/dashboard/settings");
    setShowUserMenu(false);
  };

  const toggleSidebar = () => {
    if (isMobile) {
      setShowMobileSidebar(!showMobileSidebar);
    } else {
      setSidebarOpen(!sidebarOpen);
    }
  };

  const closeMobileSidebar = () => {
    setShowMobileSidebar(false);
  };

  const handleSearchClick = (result: SearchResult) => {
    setSearchQuery("");
    setShowSearchResults(false);
    setShowSearchDialog(false);
    navigate(result.path);
  };

  // Get current page info
  const currentPage = navigation.find(item => item.href === location.pathname) || navigation[0];

  // Remove unused setDropdownOpen function, now handled by useState above.

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-gray-50 to-gray-100 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 transition-all duration-300">
      {/* Mobile Sidebar Overlay */}
      {isMobile && showMobileSidebar && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 h-screen transition-all duration-300 ease-in-out",
          "bg-white/80 dark:bg-gray-900/90 backdrop-blur-xl",
          "border-r border-gray-200/50 dark:border-gray-700/50 shadow-2xl ",
          isMobile ? (
            showMobileSidebar ? "translate-x-0" : "-translate-x-full"
          ) : (
            sidebarOpen ? "w-72" : "w-24"
          )
        )}
      >
        {/* Gradient Decoration */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

        {/* Logo */}
        <div className={cn(
          "flex h-20 items-center border-b border-gray-200/50 dark:border-gray-700/50",
          sidebarOpen ? "justify-between px-6" : "justify-center px-2"
        )}>
          {sidebarOpen ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                Admin Dashboard
              </span>
            </div>
          ) : (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 flex items-center justify-center shadow-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
          )}
          
          {/* Close button for mobile */}
          {isMobile && showMobileSidebar && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="lg:hidden dark:text-gray-300 dark:hover:text-white"
            >
              <X size={20} />
            </Button>
          )}
        </div>

        {/* User Profile Summary - Only when sidebar open */}
        {sidebarOpen && (
          <div className="px-4 py-4 border-b border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-800/50">
              <Avatar className="w-12 h-12 border-2 border-white dark:border-gray-700 shadow-lg">
                <AvatarFallback className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                  SA
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                  Sacad Ahmed
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                  Administrator
                </p>
              </div>
              <Badge className="bg-green-500 text-white border-0 text-xs">Online</Badge>
            </div>
          </div>
        )}

        {/* Navigation */}
 <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-16rem)]">
  <TooltipProvider delayDuration={0}>
    {navigation.map((item) => {
      const isActive = location.pathname === item.href;
      return (
        <Tooltip key={item.name}>
          <TooltipTrigger asChild>
            <Link
              to={item.href}
              onClick={closeMobileSidebar}
              className={cn(
                "flex items-center rounded-xl transition-all duration-300 transform-gpu group relative overflow-hidden",
                sidebarOpen ? "px-4 py-3" : "px-3 py-3 justify-center",
                isActive 
                  ? `bg-gradient-to-r ${item.color} text-white shadow-lg scale-[1.02]`
                  : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:scale-[1.02] hover:shadow-md"
              )}
            >
              {/* Animated background hover effect */}
              <div className={cn(
                "absolute inset-0 opacity-0 transition-opacity duration-300",
                !isActive && "group-hover:opacity-100 bg-gradient-to-r from-white/10 to-transparent"
              )} />
              
              <div className={cn(
                "flex items-center justify-center transition-transform duration-300",
                isActive ? "text-white scale-110" : item.textColor,
                !isActive && "group-hover:scale-110"
              )}>
                <item.icon size={20} />
              </div>
              
              {sidebarOpen && (
                <span className={cn(
                  "ml-3 text-sm font-medium transition-all duration-300",
                  "transform translate-x-0 opacity-100"
                )}>
                  {item.name}
                </span>
              )}

              {isActive && sidebarOpen && (
                <ChevronRight className={cn(
                  "absolute right-2 w-4 h-4 text-white/70",
                  "transition-transform duration-300 transform group-hover:translate-x-1"
                )} />
              )}
            </Link>
          </TooltipTrigger>
          {!sidebarOpen && (
            <TooltipContent side="right" className="bg-gray-900 text-white border-0">
              {item.name}
            </TooltipContent>
          )}
        </Tooltip>
      );
    })}
  </TooltipProvider>
</nav>

        {/* Logout */}
        <div className="absolute bottom-4 left-0 right-0 px-3">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className={cn(
                    "w-full rounded-xl transition-all duration-200",
                    sidebarOpen 
                      ? "justify-start px-4 py-3" 
                      : "justify-center px-3 py-3",
                    "text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300",
                    "hover:bg-red-50 dark:hover:bg-red-900/20"
                  )}
                >
                  <LogOut size={20} />
                  {sidebarOpen && <span className="ml-3">Logout</span>}
                </Button>
              </TooltipTrigger>
              {!sidebarOpen && (
                <TooltipContent side="right" className="bg-gray-900 text-white border-0">
                  Logout
                </TooltipContent>
              )}
            </Tooltip>
          </TooltipProvider>
        </div>
      </aside>

      {/* Main Content */}
      <main
        className={cn(
          "transition-all duration-300 min-h-screen",
          !isMobile && (sidebarOpen ? "lg:ml-72" : "lg:ml-24")
        )}
      >
        {/* Top Header */}
        <header className="sticky top-0 z-30 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-700/50">
          {/* Gradient Decoration */}
          <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />

          <div className="flex items-center justify-between px-4 lg:px-6 py-3">
            {/* Left Section */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleSidebar}
                className="lg:flex dark:text-gray-300 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl"
              >
                <Menu size={20} />
              </Button>

              {/* Breadcrumb / Current Page */}
              <div className="hidden md:flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-lg bg-gradient-to-r flex items-center justify-center",
                  currentPage.color
                )}>
                  <currentPage.icon className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                  {currentPage.name}
                </span>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3">
              <DarkModeToggle />

              {/* User Menu with Dropdown */}
              <div className="relative flex items-center gap-3 pl-2 border-l border-gray-200 dark:border-gray-700">
                <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
                  <DropdownMenuTrigger asChild>
                    <div className="flex items-center gap-3 cursor-pointer group">
                      <div className="hidden md:block text-right">
                        <p className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          Sacad Ahmed
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">sacad@gmail.com</p>
                      </div>
                      <div className="relative">
                        <Avatar className="w-10 h-10 border-2 border-white dark:border-gray-700 shadow-lg cursor-pointer hover:opacity-80 transition-opacity ring-2 ring-transparent hover:ring-blue-500/50">
                          <AvatarFallback className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white">
                            SA
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-800 rounded-full"></div>
                      </div>
                    </div>
                  </DropdownMenuTrigger>
                    <DropdownMenuContent 
                      align="end" 
                      className="w-80 p-0 overflow-hidden rounded-xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 bg-white/95 dark:bg-gray-800/95 backdrop-blur-md"
                    >
                    {/* User Info Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar className="w-14 h-14 border-3 border-white shadow-xl">
                          <AvatarFallback className="bg-white/20 text-white text-xl font-bold">
                            SA
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="text-white font-semibold text-lg">Sacad Ahmed</p>
                          <p className="text-blue-100 text-sm">sacad@gmail.com</p>
                          <Badge className="mt-1 bg-white/20 text-white border-0 text-xs">
                            Administrator
                          </Badge>
                        </div>
                      </div>
                    </div>

                 

                    {/* Menu Items */}
                    <div className="p-2">
                      <DropdownMenuGroup>
                     

                        <DropdownMenuItem 
                          onClick={handleSettingsClick}
                          className="rounded-lg py-3 px-3 cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-cyan-50 dark:hover:from-blue-900/20 dark:hover:to-cyan-900/20 transition-all"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                            <Settings className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-1 ml-3">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">Settings</p>
                            <p className="text-xs text-gray-500">Account preferences & security</p>
                          </div>
                        </DropdownMenuItem>

                    
                      </DropdownMenuGroup>

                      <DropdownMenuSeparator className="my-2" />

                      <DropdownMenuItem 
                        onClick={handleLogout}
                        className="rounded-lg py-3 px-3 cursor-pointer hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-red-600 dark:text-red-400"
                      >
                        <div className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                          <LogOut className="w-4 h-4 text-red-600 dark:text-red-400" />
                        </div>
                        <div className="flex-1 ml-3">
                          <p className="text-sm font-medium">Logout</p>
                          <p className="text-xs text-red-500/70">Sign out of your account</p>
                        </div>
                      </DropdownMenuItem>
                    </div>

                    {/* Version Info */}
                    <div className="px-4 py-2 border-t border-gray-200/50 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-900/50">
                      <p className="text-xs text-center text-gray-500">Version 1.0.0 | © 2026 Officer Dashboard</p>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>

          {/* Quick Stats - Only on desktop when sidebar is collapsed */}
         
        </header>

        {/* Page Content */}
        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 to-transparent dark:via-gray-800/20 pointer-events-none" />
          
          {/* Content */}
          <div className="relative p-4 lg:p-6">
            <Outlet />
          </div>
        </div>
      </main>

      {/* Mobile Footer Navigation */}
      {isMobile && (
        <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-t border-gray-200/50 dark:border-gray-700/50 px-2 py-2">
          <div className="flex justify-around">
            {navigation.slice(0, 5).map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={closeMobileSidebar}
                  className={cn(
                    "flex flex-col items-center p-2 rounded-xl transition-colors",
                    isActive 
                      ? `bg-gradient-to-r ${item.color} text-white`
                      : "text-gray-600 dark:text-gray-400"
                  )}
                >
                  <item.icon size={20} />
                  <span className="text-xs mt-1">{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {/* Mobile Search Dialog */}
      <Dialog open={showSearchDialog} onOpenChange={setShowSearchDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Search</DialogTitle>
          </DialogHeader>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search officers, cases, reports..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowSearchResults(true);
              }}
              className="pl-10 pr-4 py-2 w-full"
              autoFocus
            />
          </div>

          {/* Mobile Search Results */}
          {searchResults.length > 0 && (
            <div className="mt-4 max-h-96 overflow-y-auto">
              <p className="text-xs text-gray-500 px-1 py-2">
                Found {searchResults.length} results
              </p>
              <div className="space-y-2">
                {searchResults.map((result, index) => (
                  <button
                    key={`${result.type}-${result.id}`}
                    onClick={() => {
                      handleSearchClick(result);
                      setShowSearchDialog(false);
                    }}
                    className="w-full flex items-start gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
                  >
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${result.color} flex items-center justify-center flex-shrink-0`}>
                      <result.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{result.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{result.subtitle}</p>
                      <Badge variant="outline" className="mt-1 text-xs">
                        {result.type}
                      </Badge>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {searchQuery && searchResults.length === 0 && (
            <div className="mt-4 p-4 text-center">
              <p className="text-gray-500">No results found for "{searchQuery}"</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default DashboardLayout;
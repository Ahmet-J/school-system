import { useDispatch, useSelector } from "react-redux"
import { RootState } from "../../../Redux/store"
import { AppDispatch } from "../../../Redux/store"
import { useEffect, useState } from "react"
import { getallteachers } from "../../../Redux/slice/dashboard back/teachers folder/getallteachers"
import { useNavigate } from "react-router-dom"
import { removeteacherfn } from "../../../Redux/slice/dashboard back/teachers folder/removeteacher"

const Getallteacher = () => {
    const allteacherstate = useSelector((state: RootState) => state.getallteacher)
    const disptach = useDispatch<AppDispatch>()
    const [searchTerm, setSearchTerm] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const [selectedFilter, setSelectedFilter] = useState("all")
    const itemsPerPage = 8

    useEffect(() => {
        disptach(getallteachers())
    }, [disptach])

    const navigate = useNavigate()

    const filteredTeachers = allteacherstate.data.filter((item) => {
        const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.qualification?.toLowerCase().includes(searchTerm.toLowerCase())
        
        const matchesFilter = selectedFilter === "all" || 
            (selectedFilter === "male" && item.gender === "Male") ||
            (selectedFilter === "female" && item.gender === "Female")
        
        return matchesSearch && matchesFilter
    })

    const indexOfLastItem = currentPage * itemsPerPage
    const indexOfFirstItem = indexOfLastItem - itemsPerPage
    const currentItems = filteredTeachers.slice(indexOfFirstItem, indexOfLastItem)
    const totalPages = Math.ceil(filteredTeachers.length / itemsPerPage)

    const handleEdit = (id) => {
        navigate(`/dashboard/Getallteacher/update/${id}`)
    }

    const handleGetOne = (id) => {
        navigate(`/dashboard/Getallteacher/view/${id}`)
    }

    const handleRemove = (id: any) => {
        if (window.confirm("⚠️ Ma hubtaa inaad tirtirto macalinkan?")) {
            disptach(removeteacherfn(id))
        }
    }

    const avatarGradients = [
        "from-violet-600 to-indigo-600",
        "from-blue-600 to-cyan-600",
        "from-emerald-600 to-teal-600",
        "from-rose-600 to-pink-600",
        "from-amber-600 to-orange-600",
        "from-fuchsia-600 to-purple-600",
        "from-sky-600 to-blue-700",
        "from-lime-600 to-green-600",
    ]

    const stats = [
        {
            label: "Total Teachers",
            value: allteacherstate.data.length,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            gradient: "from-violet-500 to-purple-600",
            bgGradient: "from-violet-500/20 to-purple-600/20",
            iconBg: "bg-gradient-to-br from-violet-500 to-purple-600",
            shadowColor: "shadow-violet-500/25",
            increase: "+12%",
            increaseColor: "text-emerald-400 bg-emerald-500/10"
        },
        {
            label: "Active Teachers",
            value: allteacherstate.data.filter(t => t.status === 'active').length || allteacherstate.data.length,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            gradient: "from-emerald-500 to-teal-600",
            bgGradient: "from-emerald-500/20 to-teal-600/20",
            iconBg: "bg-gradient-to-br from-emerald-500 to-teal-600",
            shadowColor: "shadow-emerald-500/25",
            increase: "95%",
            increaseColor: "text-emerald-400 bg-emerald-500/10"
        },
        {
            label: "Total Subjects",
            value: [...new Set(allteacherstate.data.map(t => t.subjectId))].length,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
            ),
            gradient: "from-blue-500 to-cyan-600",
            bgGradient: "from-blue-500/20 to-cyan-600/20",
            iconBg: "bg-gradient-to-br from-blue-500 to-cyan-600",
            shadowColor: "shadow-blue-500/25",
            increase: "+8",
            increaseColor: "text-blue-400 bg-blue-500/10"
        },
        {
            label: "Departments",
            value: [...new Set(allteacherstate.data.map(t => t.department || 'General'))].length || 5,
            icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
            gradient: "from-amber-500 to-orange-600",
            bgGradient: "from-amber-500/20 to-orange-600/20",
            iconBg: "bg-gradient-to-br from-amber-500 to-orange-600",
            shadowColor: "shadow-amber-500/25",
            increase: "+3",
            increaseColor: "text-amber-400 bg-amber-500/10"
        },
    ]

    return (
        <div className="min-h-screen bg-[#0f172a] p-4 md:p-6 lg:p-8">
            <div className="max-w-[1440px] mx-auto">
                {/* ===== HEADER SECTION ===== */}
                <div className="mb-8">
                    <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
                        {/* Left Side - Title */}
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <div className="w-14 h-14 bg-gradient-to-br from-violet-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-violet-500/30">
                                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-[#0f172a] animate-pulse"></div>
                            </div>
                            <div>
                                <h1 className="text-3xl lg:text-4xl font-bold text-white tracking-tight">
                                    Teachers
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400"> Management</span>
                                </h1>
                                <p className="text-slate-400 text-sm mt-1">Manage and organize all teacher information</p>
                            </div>
                        </div>

                        {/* Right Side - Actions */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            {/* Search */}
                            <div className="relative flex-1 sm:flex-none">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    placeholder="Search by name, email, qualification..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full sm:w-80 pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm"
                                />
                            </div>

                            {/* Filter Buttons */}
                            <div className="flex gap-2">
                                {[
                                    { value: "all", label: "All" },
                                    { value: "male", label: "Male" },
                                    { value: "female", label: "Female" },
                                ].map((filter) => (
                                    <button
                                        key={filter.value}
                                        onClick={() => setSelectedFilter(filter.value)}
                                        className={`px-4 py-3.5 rounded-2xl font-medium text-sm transition-all duration-300 ${
                                            selectedFilter === filter.value
                                                ? 'bg-violet-600 text-white shadow-lg shadow-violet-500/25'
                                                : 'bg-slate-900/80 border border-slate-700/80 text-slate-400 hover:border-slate-600 hover:text-white'
                                        }`}
                                    >
                                        {filter.label}
                                    </button>
                                ))}
                            </div>

                            {/* Add Button */}
                            <button
                                onClick={() => navigate('/dashboard/Getallteacher/newteacher')}
                                className="group relative px-6 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-2xl font-semibold shadow-xl shadow-violet-500/25 hover:shadow-violet-500/40 hover:scale-105 transition-all duration-300 flex items-center gap-2 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                <svg className="w-5 h-5 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                </svg>
                                <span className="relative z-10">Add Teacher</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* ===== STATISTICS CARDS ===== */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="group relative bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 hover:border-slate-700 transition-all duration-500 hover:shadow-2xl hover:shadow-slate-900/50 hover:-translate-y-1"
                        >
                            {/* Card Gradient Overlay */}
                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgGradient} opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-500`}></div>
                            
                            <div className="relative z-10">
                                {/* Icon and Increase Badge */}
                                <div className="flex items-center justify-between mb-5">
                                    <div className={`w-14 h-14 ${stat.iconBg} rounded-2xl flex items-center justify-center shadow-xl ${stat.shadowColor}`}>
                                        <div className="text-white">{stat.icon}</div>
                                    </div>
                                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-xl ${stat.increaseColor}`}>
                                        {stat.increase}
                                    </span>
                                </div>

                                {/* Value and Label */}
                                <div>
                                    <h3 className="text-4xl font-bold text-white mb-1 tracking-tight">{stat.value}</h3>
                                    <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                                </div>

                                {/* Progress Bar */}
                                <div className="mt-5 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full transition-all duration-1000 group-hover:w-full`}
                                        style={{ width: `${Math.min(stat.value * 10, 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ===== TEACHERS TABLE ===== */}
                <div className="bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl overflow-hidden shadow-2xl shadow-slate-900/50">
                    {/* Table Header Info */}
                    <div className="px-6 py-5 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-semibold text-white">Teachers List</h2>
                            <p className="text-slate-500 text-sm">{filteredTeachers.length} teachers found</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-xs text-slate-500">Show:</span>
                            <span className="px-3 py-1.5 bg-slate-800 rounded-xl text-sm text-white font-medium">{itemsPerPage}</span>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-slate-800">
                                    <th className="px-6 py-4 text-left">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Teacher Info</span>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Contact Details</span>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Qualification</span>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Gender</span>
                                    </th>
                                    <th className="px-6 py-4 text-left">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Subject</span>
                                    </th>
                                    <th className="px-6 py-4 text-center">
                                        <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</span>
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800/50">
                                {currentItems.map((item, index) => {
                                    const gradient = avatarGradients[index % avatarGradients.length]
                                    return (
                                        <tr
                                            key={item.id}
                                            onClick={() => handleGetOne(item.id)}
                                            className="group hover:bg-slate-800/40 transition-all duration-200 cursor-pointer"
                                        >
                                            {/* Teacher Info */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-11 h-11 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center text-white font-bold text-base shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                                        {item.name?.charAt(0)?.toUpperCase()}
                                                    </div>
                                                    <div className="min-w-0">
                                                        <p className="font-semibold text-white truncate">{item.name}</p>
                                                        <p className="text-xs text-slate-500">#{item.id}</p>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Contact */}
                                            <td className="px-6 py-4">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2">
                                                        <svg className="w-4 h-4 text-slate-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                        </svg>
                                                        <span className="text-sm text-slate-300 truncate">{item.email}</span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <svg className="w-4 h-4 text-slate-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                        </svg>
                                                        <span className="text-sm text-slate-400">{item.phone}</span>
                                                    </div>
                                                </div>
                                            </td>

                                            {/* Qualification */}
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-violet-500/10 border border-violet-500/20 text-violet-400 rounded-xl text-sm font-medium">
                                                    <span className="w-1.5 h-1.5 bg-violet-400 rounded-full"></span>
                                                    {item.qualification}
                                                </span>
                                            </td>

                                            {/* Gender */}
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium border ${
                                                    item.gender === 'Male'
                                                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/20'
                                                        : 'bg-pink-500/10 text-pink-400 border-pink-500/20'
                                                }`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${
                                                        item.gender === 'Male' ? 'bg-blue-400' : 'bg-pink-400'
                                                    }`}></span>
                                                    {item.gender}
                                                </span>
                                            </td>

                                            {/* Subject */}
                                            <td className="px-6 py-4">
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-sm font-medium">
                                                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
                                                    {item.subjectId}
                                                </span>
                                            </td>

                                            {/* Actions */}
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                                                    {/* View Button */}
                                                    <button
                                                        onClick={() => handleGetOne(item.id)}
                                                        className="p-2.5 bg-slate-800 hover:bg-blue-500/20 border border-slate-700 hover:border-blue-500/40 text-slate-400 hover:text-blue-400 rounded-xl transition-all duration-200 hover:scale-110 group/btn"
                                                        title="View Details"
                                                    >
                                                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                        </svg>
                                                    </button>

                                                    {/* Edit Button */}
                                                    <button
                                                        onClick={() => handleEdit(item.id)}
                                                        className="p-2.5 bg-slate-800 hover:bg-amber-500/20 border border-slate-700 hover:border-amber-500/40 text-slate-400 hover:text-amber-400 rounded-xl transition-all duration-200 hover:scale-110 group/btn"
                                                        title="Edit Teacher"
                                                    >
                                                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                        </svg>
                                                    </button>

                                                    {/* Delete Button */}
                                                    <button
                                                        onClick={() => handleRemove(item.id)}
                                                        className="p-2.5 bg-slate-800 hover:bg-red-500/20 border border-slate-700 hover:border-red-500/40 text-slate-400 hover:text-red-400 rounded-xl transition-all duration-200 hover:scale-110 group/btn"
                                                        title="Delete Teacher"
                                                    >
                                                        <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Empty State */}
                    {filteredTeachers.length === 0 && (
                        <div className="text-center py-16">
                            <div className="inline-flex p-6 bg-slate-800/50 rounded-3xl mb-6">
                                <svg className="w-20 h-20 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-white mb-2">No Teachers Found</h3>
                            <p className="text-slate-400 mb-6 max-w-md mx-auto">
                                {searchTerm ? 'No teachers match your search criteria. Try different keywords.' : 'Get started by adding your first teacher to the system.'}
                            </p>
                            {!searchTerm && (
                                <button
                                    onClick={() => navigate('/dashboard/Getallteacher/newteacher')}
                                    className="px-8 py-3.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-2xl font-semibold hover:shadow-xl hover:shadow-violet-500/25 transition-all duration-300"
                                >
                                    Add First Teacher
                                </button>
                            )}
                        </div>
                    )}

                    {/* Pagination */}
                    {filteredTeachers.length > itemsPerPage && (
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 border-t border-slate-800">
                            <p className="text-sm text-slate-500">
                                Showing <span className="text-white font-medium">{indexOfFirstItem + 1}</span>
                                <span className="text-slate-600"> - </span>
                                <span className="text-white font-medium">{Math.min(indexOfLastItem, filteredTeachers.length)}</span>
                                <span className="text-slate-600"> of </span>
                                <span className="text-white font-medium">{filteredTeachers.length}</span> teachers
                            </p>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                    disabled={currentPage === 1}
                                    className="p-2.5 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-slate-400"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>
                                
                                {/* Page Numbers */}
                                <div className="flex items-center gap-1">
                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={`min-w-[40px] h-10 rounded-xl font-medium text-sm transition-all duration-200 ${
                                                currentPage === i + 1
                                                    ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg shadow-violet-500/20'
                                                    : 'bg-slate-800 border border-slate-700 text-slate-400 hover:bg-slate-700 hover:text-white'
                                            }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="p-2.5 bg-slate-800 border border-slate-700 rounded-xl hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-slate-400"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Getallteacher
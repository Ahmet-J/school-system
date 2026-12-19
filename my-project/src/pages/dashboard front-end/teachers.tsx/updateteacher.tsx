import { useDispatch, useSelector } from "react-redux"
import { AppDispatch, RootState } from "../../../Redux/store"
import { useState, useEffect, useRef } from "react"
import { updateteacherfn } from "../../../Redux/slice/dashboard back/teachers folder/updateteacher"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-hot-toast"
import { getallteachers } from "../../../Redux/slice/dashboard back/teachers folder/getallteachers"

const Updateteacher = () => {
    const { id } = useParams()
    const updateteacherState = useSelector((state: RootState) => state.updateteacher)
    const allteacherstate = useSelector((state: RootState) => state.getallteacher)
    const dispatch = useDispatch<AppDispatch>()
    
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [qualification, setQualification] = useState("")
    const [gender, setGender] = useState("")
    const [phone, setPhone] = useState<number | string>("")
    const [address, setAddress] = useState("")
    const [subjectId, setSubjectId] = useState<number | string>("")
    const [isLoadingData, setIsLoadingData] = useState(true)
    
    // Use refs to prevent infinite loops
    const hasFetchedData = useRef(false)
    const hasPrefilled = useRef(false)
    const toastId = 'updateTeacher'

    // Fetch all teachers once
    useEffect(() => {
        if (!hasFetchedData.current && allteacherstate.data.length === 0 && !allteacherstate.isLoading) {
            hasFetchedData.current = true
            dispatch(getallteachers())
        }
    }, [allteacherstate.data.length, allteacherstate.isLoading, dispatch])

    // Pre-fill form only once when data is available
    useEffect(() => {
        if (!hasPrefilled.current && allteacherstate.data.length > 0 && id) {
            const teacher = allteacherstate.data.find((t) => t.id?.toString() === id?.toString())
            if (teacher) {
                hasPrefilled.current = true
                setName(teacher.name || "")
                setEmail(teacher.email || "")
                setQualification(teacher.qualification || "")
                setGender(teacher.gender || "")
                setPhone(teacher.phone || "")
                setAddress(teacher.address || "")
                setSubjectId(teacher.subjectId || "")
                setIsLoadingData(false)
            }
        }
    }, [allteacherstate.data, id])

    const handleupdate = (e: React.FormEvent) => {
        e.preventDefault()
        const data = {
            id: id,
            name,
            email,
            qualification,
            gender,
            phone: Number(phone),
            address,
            subjectId: Number(subjectId)
        }
        dispatch(updateteacherfn(data))
    }

    const navigate = useNavigate()

    useEffect(() => {
        if (updateteacherState.isSuccess) {
            toast.success('✅ Teacher updated successfully!', { id: toastId })
            navigate('/dashboard/Getallteacher')
        }
        if (updateteacherState.isError) {
            toast.error(`❌ ${updateteacherState.message}`, { id: toastId })
        }
    }, [updateteacherState.isSuccess, updateteacherState.isError, updateteacherState.message, navigate])

    useEffect(() => {
        if (updateteacherState.isLoading) {
            toast.loading('⏳ Updating teacher...', { id: toastId })
        }
    }, [updateteacherState.isLoading])

    // Check if any changes were made
    const hasChanges = () => {
        const teacher = allteacherstate.data.find((t) => t.id?.toString() === id?.toString())
        if (!teacher) return false
        return (
            name !== (teacher.name || "") ||
            email !== (teacher.email || "") ||
            qualification !== (teacher.qualification || "") ||
            gender !== (teacher.gender || "") ||
            phone.toString() !== (teacher.phone?.toString() || "") ||
            address !== (teacher.address || "") ||
            subjectId.toString() !== (teacher.subjectId?.toString() || "")
        )
    }

    return (
        <div className="min-h-screen bg-[#0f172a] p-4 md:p-6 lg:p-8 relative overflow-hidden">
            {/* ===== BACKGROUND EFFECTS ===== */}
            <div className="fixed inset-0 -z-10">
                <div className="absolute top-0 -right-20 w-[500px] h-[500px] bg-amber-600/10 rounded-full blur-3xl animate-pulse"></div>
                <div className="absolute bottom-0 -left-20 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-600/5 rounded-full blur-3xl"></div>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"></div>
            </div>

            <div className="max-w-4xl mx-auto">
                {/* ===== HEADER CARD ===== */}
                <div className="relative mb-8">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-yellow-500/20 rounded-3xl blur-xl"></div>
                    <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-8">
                        <div className="flex flex-col md:flex-row items-center gap-6">
                            {/* Icon */}
                            <div className="relative">
                                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-amber-500/30">
                                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                </div>
                                <div className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-2 border-slate-900 flex items-center justify-center">
                                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                    </svg>
                                </div>
                            </div>

                            {/* Title & Description */}
                            <div className="text-center md:text-left flex-1">
                                <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">
                                    Update <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">Teacher</span>
                                </h1>
                                <p className="text-slate-400 text-sm">Modify teacher information and update their profile</p>
                            </div>

                            {/* Teacher Info Badges */}
                            <div className="flex flex-col gap-2">
                                <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/80 border border-slate-700 rounded-2xl">
                                    <span className="text-slate-500 text-sm">ID:</span>
                                    <span className="text-amber-400 font-mono font-bold">{id}</span>
                                </div>
                                {!isLoadingData && (
                                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/80 border border-slate-700 rounded-2xl">
                                        <span className="text-slate-500 text-sm">Name:</span>
                                        <span className="text-white font-medium text-sm truncate max-w-[150px]">{name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ===== MAIN FORM CARD ===== */}
                <div className="relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500/20 via-orange-500/20 to-yellow-500/20 rounded-3xl blur-xl"></div>
                    <div className="relative bg-slate-900/60 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl">
                        {/* Loading State */}
                        {isLoadingData ? (
                            <div className="text-center py-16">
                                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-500/20 to-orange-500/20 rounded-3xl mb-6">
                                    <svg className="animate-spin h-10 w-10 text-amber-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                </div>
                                <h3 className="text-xl font-semibold text-white mb-2">Loading Teacher Data</h3>
                                <p className="text-slate-400">Fetching teacher information for editing...</p>
                            </div>
                        ) : (
                            <form onSubmit={handleupdate}>
                                {/* ===== SECTION: PERSONAL INFORMATION ===== */}
                                <div className="mb-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 bg-gradient-to-br from-violet-500/20 to-purple-500/20 border border-violet-500/20 rounded-2xl flex items-center justify-center">
                                            <svg className="w-5 h-5 text-violet-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-white">Personal Information</h3>
                                            <p className="text-xs text-slate-500">Update basic details about the teacher</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {/* Full Name */}
                                        <div className="md:col-span-2">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2.5">
                                                <span className="text-violet-400">👤</span>
                                                Full Name <span className="text-rose-400">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="text"
                                                    placeholder="Enter teacher's full name"
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    required
                                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm font-medium"
                                                />
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2.5">
                                                <span className="text-blue-400">✉️</span>
                                                Email Address <span className="text-rose-400">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="email"
                                                    placeholder="teacher@school.com"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm font-medium"
                                                />
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div>
                                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2.5">
                                                <span className="text-emerald-400">📞</span>
                                                Phone Number <span className="text-rose-400">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="tel"
                                                    placeholder="+252 63 1234567"
                                                    value={phone}
                                                    onChange={(e) => setPhone(e.target.value)}
                                                    required
                                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm font-medium"
                                                />
                                            </div>
                                        </div>

                                        {/* Gender */}
                                        <div>
                                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2.5">
                                                <span className="text-pink-400">⚧</span>
                                                Gender <span className="text-rose-400">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                </div>
                                                <select
                                                    value={gender}
                                                    onChange={(e) => setGender(e.target.value)}
                                                    required
                                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-pink-500/50 focus:ring-4 focus:ring-pink-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm font-medium appearance-none cursor-pointer"
                                                >
                                                    <option value="" className="bg-slate-900">Select gender</option>
                                                    <option value="Male" className="bg-slate-900">👨 Male</option>
                                                    <option value="Female" className="bg-slate-900">👩 Female</option>
                                                    <option value="Other" className="bg-slate-900">👤 Other</option>
                                                </select>
                                                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Address */}
                                        <div className="md:col-span-2">
                                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2.5">
                                                <span className="text-amber-400">📍</span>
                                                Address
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="text"
                                                    placeholder="Enter complete address"
                                                    value={address}
                                                    onChange={(e) => setAddress(e.target.value)}
                                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm font-medium"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* ===== DIVIDER ===== */}
                                <div className="relative my-8">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-slate-800"></div>
                                    </div>
                                    <div className="relative flex justify-center">
                                        <span className="bg-slate-900 px-4 text-xs font-medium text-slate-600 uppercase tracking-wider">
                                            Academic Details
                                        </span>
                                    </div>
                                </div>

                                {/* ===== SECTION: ACADEMIC DETAILS ===== */}
                                <div className="mb-8">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/20 rounded-2xl flex items-center justify-center">
                                            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l9-5-9-5-9 5 9 5z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-semibold text-white">Academic Details</h3>
                                            <p className="text-xs text-slate-500">Update teaching qualifications and subject assignment</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                        {/* Qualification */}
                                        <div>
                                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2.5">
                                                <span className="text-purple-400">🎓</span>
                                                Qualification
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="text"
                                                    placeholder="e.g., B.Ed, M.Sc, PhD"
                                                    value={qualification}
                                                    onChange={(e) => setQualification(e.target.value)}
                                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-purple-500/50 focus:ring-4 focus:ring-purple-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm font-medium"
                                                />
                                            </div>
                                        </div>

                                        {/* Subject ID */}
                                        <div>
                                            <label className="flex items-center gap-2 text-sm font-semibold text-slate-300 mb-2.5">
                                                <span className="text-cyan-400">📚</span>
                                                Subject ID <span className="text-rose-400">*</span>
                                            </label>
                                            <div className="relative">
                                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                                    <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                                                    </svg>
                                                </div>
                                                <input
                                                    type="number"
                                                    placeholder="Enter subject ID"
                                                    value={subjectId}
                                                    onChange={(e) => setSubjectId(e.target.value)}
                                                    required
                                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-900/80 border border-slate-700/80 rounded-2xl focus:border-cyan-500/50 focus:ring-4 focus:ring-cyan-500/10 transition-all duration-300 text-white placeholder-slate-500 outline-none text-sm font-medium [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* ===== CHANGES SUMMARY ===== */}
                                {hasChanges() && (
                                    <div className="mb-8 p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl">
                                        <div className="flex items-center gap-2 mb-3">
                                            <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <span className="text-sm font-semibold text-amber-400">Changes Detected</span>
                                        </div>
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                                            {name !== (allteacherstate.data.find((t) => t.id?.toString() === id?.toString())?.name || "") && (
                                                <div className="bg-slate-800/50 rounded-xl p-3">
                                                    <p className="text-xs text-slate-500 mb-1">Name</p>
                                                    <p className="text-sm text-amber-400 font-medium truncate">{name}</p>
                                                </div>
                                            )}
                                            {email !== (allteacherstate.data.find((t) => t.id?.toString() === id?.toString())?.email || "") && (
                                                <div className="bg-slate-800/50 rounded-xl p-3">
                                                    <p className="text-xs text-slate-500 mb-1">Email</p>
                                                    <p className="text-sm text-amber-400 font-medium truncate">{email}</p>
                                                </div>
                                            )}
                                            {phone.toString() !== (allteacherstate.data.find((t) => t.id?.toString() === id?.toString())?.phone?.toString() || "") && (
                                                <div className="bg-slate-800/50 rounded-xl p-3">
                                                    <p className="text-xs text-slate-500 mb-1">Phone</p>
                                                    <p className="text-sm text-amber-400 font-medium">{phone}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* ===== FORM ACTIONS ===== */}
                                <div className="flex flex-col-reverse sm:flex-row gap-4 pt-6 border-t border-slate-800">
                                    <button
                                        type="button"
                                        onClick={() => navigate('/dashboard/Getallteacher')}
                                        className="flex-1 px-6 py-3.5 bg-slate-800/80 border border-slate-700/80 text-slate-400 rounded-2xl font-semibold hover:bg-slate-700/80 hover:text-white hover:border-slate-600 transition-all duration-300 flex items-center justify-center gap-2 group"
                                    >
                                        <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                        </svg>
                                        Back to Teachers
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={updateteacherState.isLoading || !hasChanges()}
                                        className={`flex-[2] px-6 py-3.5 rounded-2xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group ${
                                            hasChanges()
                                                ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white hover:from-amber-400 hover:to-orange-500 shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40'
                                                : 'bg-slate-700/50 text-slate-500 cursor-not-allowed shadow-none'
                                        } disabled:opacity-60 disabled:cursor-not-allowed`}
                                    >
                                        {updateteacherState.isLoading ? (
                                            <>
                                                <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                Updating...
                                            </>
                                        ) : (
                                            <>
                                                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                                </svg>
                                                {hasChanges() ? 'Update Teacher' : 'No Changes'}
                                            </>
                                        )}
                                    </button>
                                </div>

                                {/* ===== FOOTER NOTE ===== */}
                                <p className="mt-6 text-center text-xs text-slate-600">
                                    <span className="text-rose-400">*</span> Required fields • All information is securely encrypted and stored
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Updateteacher
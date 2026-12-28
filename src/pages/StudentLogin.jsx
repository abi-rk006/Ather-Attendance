import { Link, useNavigate } from "react-router-dom"
import Button from "@/component/button"

export default function StudentLogin() {

    const navigate = useNavigate()
    function handleAction() {
        navigate('/student')
    }

    return (
        <div className="bg-white p-5 rounded-2xl space-y-4 w-full max-w-md">
            <div className="flex flex-col justify-center items-center p-5 space-y-2">
                <span className="text-2xl lg:text-3xl font-bold text-crimson/80">Ather Attendance</span>
                <span className="text-base">Academic Management System</span>
                <span className="text-md lg:text-lg text-black font-semibold" >Students Login</span>
            </div>
            <div className="space-y-4">
                <div>
                    <div>Email Address</div>
                    <input type="email" placeholder="name@gmail.com" className="px-2 py-1 border-1 rounded-md border-gray-400 w-full" />
                </div>
                <div><div>Password</div>
                    <input type="password" placeholder="Enter the password" className="px-2 py-1 border-1 rounded-md border-gray-400 w-full" />
                </div>
            </div>
            <div className="border-b-1 border-gray-300 p-5">
                <Button size="md" className="w-full" onClick={() => { handleAction() }}>Login</Button>
            </div>
            <div className="flex flex-col items-center space-y-2">
                <span className="text-sm text-center text-gray-500">Access is restricted to authorized personnel. Student and
                    Staff accounts are provisioned exclusively by system administrators.
                </span>
                <Link to="/login/faculty" className="text-sm transition duration-300 ease-out text-gray-500 hover:text-black cursor-pointer">Login as Staff</Link>
            </div>
        </div>
    )
}
import { Outlet } from "react-router-dom"
import btn from "@/component/button";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center px-5">
            <Outlet />
        </div>
    )
}
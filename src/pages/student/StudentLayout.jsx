import { Outlet } from "react-router-dom";
import NavBar from "@/component/navcom";

const studentLinks = [
    { label: "Dashboard", to: "/student", end: true },
    { label: "My Attendance", to: "/student/attendance" },
    { label: "Attendance Histroy", to: "/student/history" }
];

export default function StudentLayout() {
    return (
        <NavBar
            brand="Ather Attendance"
            portal="Student Portal"
            links={studentLinks}
            navigations="/login"
            buttonText="Logout"
        >
            <div className="p-4 sm:p-6 lg:p-8">
                <Outlet />
            </div>
        </NavBar>
    );
}


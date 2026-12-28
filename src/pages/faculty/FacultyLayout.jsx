import { Outlet } from 'react-router-dom';
import NavBar from '@/component/navcom';

const facultyLinks = [
    { label: "Dashboard", to: "/faculty", end: true },
    { label: "My Students", to: "/faculty/mystudents" },
    { label: "Classes & Subjects", to: "/faculty/classsubject" },
    { label: "Schedule Attendance", to: "/faculty/scheduleattendance" },
    { label: "Attendance Session", to: "/faculty/attendancesession" },
    { label: "Attendance History", to: "/faculty/attendancehistory" }
];


export default function FacultyLayaout() {
    return (
        <NavBar
            brand="Ather Attendance"
            portal="Staff Portal"
            links={facultyLinks}
            navigate="/Logout"
            buttonText="Logout"
        >
            <div className="p-4 sm:p-6 lg:p-8">
                <Outlet />
            </div>
        </NavBar>
    )
}
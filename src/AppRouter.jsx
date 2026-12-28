import { Routes, Route, BrowserRouter, Outlet } from 'react-router-dom'
import LandingPage from './pages/LandingPage';
import StudentLogin from './pages/StudentLogin';
import LoginPage from './pages/LoginPage';
import FacultyLogin from './pages/FacultyLogin';
import PracticalPage from './practicalpage';

// Student
import StudentLayout from '@/pages/student/StudentLayout';
import StudentDashboard from '@/pages/student/StudentDashboard';
import StudentAttendance from '@/pages/student/StudentAttendance';
import AttendanceHistory from '@/pages/student/AttendanceHistory';

//faculty
import FacultyLayout from '@/pages/faculty/FacultyLayout';
import FacultyDashboard from '@/pages/faculty/FacultyDashboard';
import FacultyAttendanceHistory from '@/pages/faculty/AttendanceHistory';
import AttendanceSession from '@/pages/faculty/AttendanceSessions';
import ScheduleAttendance from '@/pages/faculty/ScheduleAttendance';
import StudentDetails from '@/pages/faculty/StudentDetails';
import ClassSubject from '@/pages/faculty/ClassSubject';

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route index element={<LandingPage />} />
                <Route path='/login' element={<LoginPage />}>
                    <Route index element={<StudentLogin />} />
                    <Route path='faculty' element={<FacultyLogin />} />
                </Route>
                <Route path="/info" element={
                    <div>
                        <h1>info page</h1>
                    </div>} />
                <Route path="/demo" element={<PracticalPage />} />

                <Route path="/student" element={<StudentLayout />}>
                    <Route index element={<StudentDashboard />} />
                    <Route path='attendance' element={<StudentAttendance />} />
                    <Route path='history' element={<AttendanceHistory />} />
                </Route>

                <Route path="/faculty" element={<FacultyLayout />}>
                    <Route index element={<FacultyDashboard />} />
                    <Route path="mystudents" element={<StudentDetails />} />
                    <Route path="classsubject" element={<ClassSubject />} />
                    <Route path="scheduleattendance" element={<ScheduleAttendance />} />
                    <Route path="attendancesession" element={<AttendanceSession />} />
                    <Route path="attendancehistory" element={<FacultyAttendanceHistory />} />
                </Route>
            </Routes>
        </BrowserRouter >
    );
}
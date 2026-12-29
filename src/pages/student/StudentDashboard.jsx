export default function StudentDashboard() {

    let todayAttendance = [
        { period: "1", class: "Data Structure & Algorithm", time: "09.00", is: "Present" },
        { period: "2", class: "Operating System", time: "10.15", is: "Absent" },
        { period: "3", class: "Database Management System", time: "11.30", is: "Present" },
        { period: "4", class: "Computer Network", time: "2.00", is: "Absent" }
    ]

    let RecentAttendanceHistory = [
        { day: "Yesterday", detail: "3 of 4 period. Missed Computer Networks", percentage: "75%" },
        { day: "Monday, May 12", detail: "4 of 4 periods attended . Full attendance", percentage: "100%" },
        { day: "Friday, May 9", detail: "2 of 4 periods attended . Missed OS & Networks", percentage: "50%" },
        { day: "Thursday, May 8", detail: "4 of 4 periods attended . Full attendance", percentage: "100%" },
    ]

    return (
        <div className="space-y-5">
            <div className="space-y-4">
                <h1 className="text-2xl font-bold font-oswald text-crimson">
                    Student Dashboard
                </h1>
                <p className="text-sm text-ink/80">
                    Hello! Welcome to your student portal.
                </p>
            </div>
            <div className="grid lg:grid-cols-3 gap-10">
                <div className="flex flex-col bg-white px-3 py-5 rounded-2xl gap-3 transitio ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                    <span className="font-base text-sm tracking-wider">Overall Percentage</span>
                    <div>
                        <span className="font-bold text-2xl">100%</span>
                        <span className="text-sm px-3">target 75%</span>
                    </div>
                </div>
                <div className="flex flex-col bg-white px-3 py-5 rounded-2xl gap-3 transitio ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                    <span className="font-base text-sm tracking-wider">Total Class Attend</span>
                    <div>
                        <span className="font-bold text-2xl">10</span>
                        <span className="text-sm px-3">out of 20 classes</span>
                    </div>
                </div>
                <div className="flex flex-col bg-white px-3 py-5 rounded-2xl gap-3 transitio ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                    <span className="font-base text-sm tracking-wider">Total Class Absent</span>
                    <div>
                        <span className="font-bold text-2xl">10</span>
                        <span className="text-sm px-3">missed sessions</span>
                    </div>
                </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-5">
                <div className="space-y-5">
                    <div className="flex justify-between px-5">
                        <span className="text-lg font-bold text-crimson">Today's Attendance</span>
                        <span className="text-gray-500">{todayAttendance.length} Periods</span>
                    </div>
                    <div className="bg-white rounded-lg p-5 space-y-5">
                        {
                            todayAttendance.map((info) => (
                                <div className="flex justify-between items-center py-2 border-b border-gray-300">
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-lg">{`Period ${info.period}`}</span>
                                        <span className="text-gray-800">{`${info.class} . ${info.time}`}</span>
                                    </div>
                                    <div className="bg-crimson/20 px-2 rounded-2xl text-crimson text-sm">{`${info.is}`}</div>
                                </div>
                            ))
                        }
                    </div>
                </div>
                <div className="space-y-5">
                    <div className="flex justify-between px-5">
                        <span className="text-lg font-bold text-crimson">Recent Attendance History</span>
                        <span className="text-gray-500">Last {RecentAttendanceHistory.length} Days</span>
                    </div>
                    <div className="space-y-5">
                        {
                            RecentAttendanceHistory.map((history) => (
                                <div className="bg-white rounded-lg px-5 py-4 flex justify-between items-center">
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-lg">{`${history.day}`}</span>
                                        <span className="text-gray-800">{`${history.detail}`}</span>
                                    </div>
                                    <div className="bg-crimson/20 px-2 rounded-2xl text-center text-crimson text-sm">{`${history.percentage} Day`}</div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </div>
    );
}
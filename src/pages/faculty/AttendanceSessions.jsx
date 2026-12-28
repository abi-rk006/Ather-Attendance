import Button from "@/component/button";

export default function AttendanceSessions() {
    return (
        <div className="space-y-5">
            <h1 className="border-b border-gray-300 pb-2 text-2xl font-bold font-oswald text-crimson">
                Attendance Session
            </h1>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                <div className="flex flex-col ">
                    <span className="text-gray-500 text-sm">Manage your upcoming class periods, record daily attendance, and review completed session logs.</span>
                    <span className="text-3xl font-bold font-Roboto">Attendance Session</span>
                </div>
                <Button className="w-fit" size="md">+ Schedule Attendance</Button>
            </div >
            <div className="space-y-5">
                <div className="flex space-x-2">
                    <span className="font-semibold text-lg">Scheduled Sessions</span>
                    <div className="flex items-center space-x-2 bg-crimson/10 px-2 rounded-2xl text-sm text-crimson">3 Upcoming</div>
                </div>
                <div className="grid lg:grid-cols-3 gap-5">
                    <div className="bg-white p-3 space-y-3 rounded-2xl shadow-[0_0_2px_rgba(0,0,0,0.3)]">
                        <div className="flex justify-between">
                            <span className="text-gray-500">AD3301 - Seciton-I A</span>
                            <div className="flex items-center space-x-2 bg-crimson/20 px-2 rounded-2xl">
                                <div className="w-2 h-2 rounded-full bg-crimson" />
                                <span className="text-crimson">Scheduled</span>
                            </div>
                        </div>
                        <div className="font-bold text-2xl border-b pb-2">Deep<br />Learning</div>
                        <div className="flex justify-around">
                            <span className="text-sm text-gray-500">Oct 24, 2024</span>
                            <span className="text-sm text-gray-500">Period 1</span>
                        </div>
                        <div className="flex justify-between">
                            <Button size="md">Mark Attendance</Button>
                            <button className="sm border-1 p-2 rounded-lg">Cancel Session</button>
                        </div>
                    </div>
                    <div className="bg-white p-3 space-y-3 rounded-2xl shadow-[0_0_2px_rgba(0,0,0,0.3)]">
                        <div className="flex justify-between">
                            <span className="text-gray-500">AD3301 - Seciton-I A</span>
                            <div className="flex items-center space-x-2 bg-crimson/20 px-2 rounded-2xl">
                                <div className="w-2 h-2 rounded-full bg-crimson" />
                                <span className="text-crimson">Scheduled</span>
                            </div>
                        </div>
                        <div className="font-bold text-2xl border-b pb-2">Deep<br />Learning</div>
                        <div className="flex justify-around">
                            <span className="text-sm text-gray-500">Oct 24, 2024</span>
                            <span className="text-sm text-gray-500">Period 1</span>
                        </div>
                        <div className="flex justify-between">
                            <Button size="md">Mark Attendance</Button>
                            <button className="sm border-1 p-2 rounded-lg">Cancel Session</button>
                        </div>
                    </div>
                </div>
            </div>
            <div className="space-y-5">
                <div className="flex space-x-2">
                    <span className="font-semibold text-lg">Completed Sessions</span>
                    <div className="flex items-center space-x-2 bg-crimson/10 px-2 rounded-2xl text-sm text-crimson">3 Recorded</div>
                </div>
                <div className="grid lg:grid-cols-3 gap-5">
                    <div className="bg-[rgba(239,224,201,1)] p-3 space-y-3 rounded-2xl border-1 border-gray-300 hover:shadow-[0_0_2px_rgba(0,0,0,0.3)]">
                        <div className="flex justify-between">
                            <span className="text-gray-500">AD3301 - Seciton-I A</span>
                            <div className="flex items-center space-x-2 bg-[rgba(225,213,195,1)] px-2 rounded-2xl">
                                <div className="w-2 h-2 rounded-full bg-black" />
                                <span className="text-black">Completed</span>
                            </div>
                        </div>
                        <div className="font-bold text-2xl border-b pb-2">Deep<br />Learning</div>
                        <div className="flex justify-around">
                            <span className="text-sm text-gray-500">Oct 24, 2024</span>
                            <span className="text-sm text-gray-500">Period 1</span>
                        </div>
                        <div className="flex justify-between">
                            <Button size="md">Mark Attendance</Button>
                            <button className="sm border-1 p-2 rounded-lg bg-white">Cancel Session</button>
                        </div>
                    </div>
                    <div className="bg-[rgba(239,224,201,1)] p-3 space-y-3 rounded-2xl border-1 border-gray-300 hover:shadow-[0_0_2px_rgba(0,0,0,0.3)]">
                        <div className="flex justify-between">
                            <span className="text-gray-500">AD3301 - Seciton-I A</span>
                            <div className="flex items-center space-x-2 bg-[rgba(225,213,195,1)] px-2 rounded-2xl">
                                <div className="w-2 h-2 rounded-full bg-black" />
                                <span className="text-black">Completed</span>
                            </div>
                        </div>
                        <div className="font-bold text-2xl border-b pb-2">Deep<br />Learning</div>
                        <div className="flex justify-around">
                            <span className="text-sm text-gray-500">Oct 24, 2024</span>
                            <span className="text-sm text-gray-500">Period 1</span>
                        </div>
                        <div className="flex justify-between">
                            <Button size="md">Mark Attendance</Button>
                            <button className="sm border-1 p-2 rounded-lg bg-white">Cancel Session</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
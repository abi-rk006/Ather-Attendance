export default function StudentDashboard() {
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
                        <span className="text-gray-500">4 Periods</span>
                    </div>
                    <div className="bg-white rounded-lg p-5 space-y-5">
                        <div className="flex justify-between items-center py-2 border-b border-gray-300">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Period 1</span>
                                <span className="text-gray-800">Data Structures & Algorithms . 09:00 AM</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-crimson text-sm">Present</div>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-300">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Period 2</span>
                                <span className="text-gray-800">Operating Systems . 10:15 AM</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-crimson text-sm">Absent</div>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-300">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Period 3</span>
                                <span className="text-gray-800">Database Management Systems . 11:30 AM</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-crimson text-sm">Present</div>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-gray-300">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Period 4</span>
                                <span className="text-gray-800">Computer Networks . 02:00 PM</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-crimson text-sm">Present</div>
                        </div>
                    </div>
                </div>
                <div className="space-y-5">
                    <div className="flex justify-between px-5">
                        <span className="text-lg font-bold text-crimson">Recent Attendance History</span>
                        <span className="text-gray-500">Last 4 Days</span>
                    </div>
                    <div className="space-y-5">
                        <div className="bg-white rounded-lg px-5 py-4 flex justify-between items-center">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Yesterday</span>
                                <span className="text-gray-800">3 of 4 periods attended . Missed Computer Networks</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-center text-crimson text-sm">75% Day</div>
                        </div>
                        <div className="bg-white rounded-lg px-5 py-4 flex justify-between items-center">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Monday, May 12</span>
                                <span className="text-gray-800">4 of 4 periods attended . Full attendance</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-center text-crimson text-sm">100 Day%</div>
                        </div>
                        <div className="bg-white rounded-lg px-5 py-4 flex justify-between items-center">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Friday, May 9</span>
                                <span className="text-gray-800">2 of 4 periods attended . Missed OS & Networks</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-center text-crimson text-sm">50% Day</div>
                        </div>
                        <div className="bg-white rounded-lg px-5 py-4 flex justify-between items-center">
                            <div className="flex flex-col">
                                <span className="font-semibold text-lg">Thursday, May 8</span>
                                <span className="text-gray-800">4 of 4 periods attended . Full attendance</span>
                            </div>
                            <div className="bg-crimson/20 px-2 rounded-2xl text-center text-crimson text-sm">100% Day</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


/* 
Yesterday
3 of 4 periods attended . Missed Computer Networks

75% Day

Monday, May 12
4 of 4 periods attended . Full attendance

100% Day

Friday, May 9
2 of 4 periods attended . Missed OS & Networks
50% Day



*/
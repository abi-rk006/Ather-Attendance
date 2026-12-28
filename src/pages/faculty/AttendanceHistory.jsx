export default function AttendanceHistroy() {
    return (
        <div className="space-y-5">
            <div className="border-b border-gray-400 pb-3">
                <h1 className="text-2xl font-bold font-oswald text-crimson">
                    Attendance History
                </h1>
            </div>
            <div className="flex flex-col">
                <span className="text-crimson text-sm font-semibold">New Session</span>
                <span className="text-md text-gray-600">Review past lecture sessions, attendance ratios, and completion status across your classes.</span>
            </div>
            <div className="grid lg:grid-cols-4 bg-white rounded-lg p-3 gap-5">
                <div className="flex flex-col space-y-2">
                    <label>Filter By Class</label>
                    <select className="border-1 border-gray-500 p-2 rounded-lg">
                        <option value="" >Select the Class</option>
                        <option value="I A">I Year A</option>
                        <option value="I B">I Year B</option>
                        <option value="II A">II Year A</option>
                        <option value="II B">II Year B</option>
                    </select>
                </div>
                <div className="flex flex-col space-y-2">
                    <label>Filter By Subject</label>
                    <select className="border-1 border-gray-500 p-2 rounded-lg">
                        <option value="">All Subject</option>
                        <option value="Math">Maths</option>
                        <option value="DL">Deep Learning</option>
                        <option value="ML">Machine Learning</option>
                    </select>
                </div>
                <div className="flex flex-col space-y-2">
                    <label>Filter By Date</label>
                    <select className="border-1 border-gray-500 p-2 rounded-lg">
                        <option value="">All Dates</option>
                        <option value="Math">Maths</option>
                        <option value="DL">Deep Learning</option>
                        <option value="ML">Machine Learning</option>
                    </select>
                </div>
                <button className="border-1 border-gray-300 p-2 rounded-lg w-fit h-fit mt-auto">Reset Filters</button>
            </div>
            <div className="space-y-5">
                <div className="bg-white rounded-lg grid lg:grid-cols-2 p-3 gap-1">
                    <div className="flex flex-col space-y-1">
                        <div className="flex justify-between lg:justify-start lg:space-x-5">
                            <span className="bg-crimson/10 text-crimson rounded-lg px-1">Period 2</span>
                            <span>Oct 24, 2026</span>
                        </div>
                        <span className="text-lg font-bold">Deep Learning</span>
                        <span className="text-gray-500 text-md">B.Tech AI</span>
                    </div>
                    <div className="flex justify-between lg:justify-evenly gap-2 items-center">
                        <div className="flex flex-col">
                            <span className="text-gray-500">Attendance Summary</span>
                            <span className="text-lg">Present / Absent</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-crimson/20 px-2 rounded-2xl w-fit shrink-0">
                            <div className="w-2 h-2 rounded-full bg-crimson" />
                            <div className="text-crimson">Completed</div>
                        </div>
                    </div>
                </div>
                <div className="bg-white rounded-lg grid lg:grid-cols-2 p-3 gap-1">
                    <div className="flex flex-col space-y-1">
                        <div className="flex justify-between lg:justify-start lg:space-x-5">
                            <span className="bg-crimson/10 text-crimson rounded-lg px-1">Period 2</span>
                            <span>Oct 24, 2026</span>
                        </div>
                        <span className="text-lg font-bold">Machine Learning</span>
                        <span className="text-gray-500 text-md">B.Tech AI</span>
                    </div>
                    <div className="flex justify-between lg:justify-evenly gap-2 items-center">
                        <div className="flex flex-col">
                            <span className="text-gray-500">Attendance Summary</span>
                            <span className="text-lg">Present / Absent</span>
                        </div>
                        <div className="flex items-center space-x-2 bg-crimson/20 px-2 rounded-2xl w-fit shrink-0">
                            <div className="w-2 h-2 rounded-full bg-crimson" />
                            <div className="text-crimson">Completed</div>
                        </div>
                    </div>
                </div>           </div>
        </div>
    )
}
import Button from '@/component/button';

export default function FacultyDashboard() {
    return (
        <div className="space-y-5">
            <div className="space-y-3">
                <div className="space-y-2 border-b border-gray-300 pb-2">
                    <h1 className="text-2xl font-bold font-oswald text-crimson">
                        Faculty Dashboard
                    </h1>
                    <p className="text-sm text-ink/80">
                        Hello! Welcome to your Faculty portal.
                    </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                    <div className="flex flex-col ">
                        <span className="text-gray-500 text-sm">Wednesday, December 28</span>
                        <span className="text-2xl font-bold font-Roboto">Hello, Abishek</span>
                    </div>
                    <Button className="w-fit" size="md">Schedule Attendance</Button>
                </div >
                <div className="grid lg:grid-cols-4 gap-5">
                    <div className="flex flex-col bg-white p-5 rounded-2xl gap-3 transition ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                        <span className="font-base text-sm tracking-wider">Today Schedule Sessions</span>
                        <div>
                            <span className="font-bold text-2xl">3</span>
                        </div>
                    </div>
                    <div className="flex flex-col bg-white p-5 rounded-2xl gap-3 transition ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                        <span className="font-base text-sm tracking-wider">Today Completed Sessions</span>
                        <div>
                            <span className="font-bold text-2xl">2</span>
                        </div>
                    </div>
                    <div className="flex flex-col bg-white p-5 rounded-2xl gap-3 transition ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                        <span className="font-base text-sm tracking-wider">My Classes</span>
                        <div>
                            <span className="font-bold text-2xl">2</span>
                        </div>
                    </div>
                    <div className="flex flex-col bg-white p-5 rounded-2xl gap-3 transition ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                        <span className="font-base text-sm tracking-wider">My Subjects</span>
                        <div>
                            <span className="font-bold text-2xl">4</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="space-y-5">
                <div className="gap-1 flex flex-col sm:flex-row sm:justify-between">
                    <span className="text-2xl font-bold text-crimson">Today's Session</span>
                    <span className="text-gray-500">3 Session Total</span>
                </div>
                <div className="grid sm:grid-cols-3 bg-white p-3 py-4 rounded-2xl gap-y-2 ">
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Class</span>
                            <span className="text-lg font-semibold">B.tech AI</span>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Subject</span>
                            <span className="text-lg font-semibold">Maths</span>
                        </div>
                    </div>
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Period</span>
                            <span className="text-lg font-semibold">Period 1</span>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Time</span>
                            <span className="text-lg font-semibold">9.00 - 10.00</span>
                        </div>
                    </div>
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-800 bg-cream px-2 rounded-lg">Completed</span>
                        </div>
                        <div className="flex flex-col">
                            <button className="border-1 border-gray-500 px-2 rounded-sm">View Attendance</button>
                        </div>
                    </div>
                </div>
                <div className="grid sm:grid-cols-3 bg-white p-3 py-4 rounded-2xl gap-y-2 ">
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Class</span>
                            <span className="text-lg font-semibold">B.tech AI</span>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Subject</span>
                            <span className="text-lg font-semibold">Maths</span>
                        </div>
                    </div>
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Period</span>
                            <span className="text-lg font-semibold">Period 1</span>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Time</span>
                            <span className="text-lg font-semibold">9.00 - 10.00</span>
                        </div>
                    </div>
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-800 bg-cream px-2 rounded-lg">Completed</span>
                        </div>
                        <div className="flex flex-col">
                            <button className="border-1 border-gray-500 px-2 rounded-sm">View Attendance</button>
                        </div>
                    </div>
                </div>
                <div className="grid sm:grid-cols-3 bg-white p-3 py-4 rounded-2xl gap-y-2 ">
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Class</span>
                            <span className="text-lg font-semibold">B.tech AI</span>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Subject</span>
                            <span className="text-lg font-semibold">Maths</span>
                        </div>
                    </div>
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Period</span>
                            <span className="text-lg font-semibold">Period 1</span>
                        </div>
                        <div className="flex flex-col items-center justify-center">
                            <span className="text-sm text-gray-600">Time</span>
                            <span className="text-lg font-semibold">9.00 - 10.00</span>
                        </div>
                    </div>
                    <div className="flex justify-around items-center px-3">
                        <div className="flex flex-col">
                            <span className="text-sm text-gray-800 bg-cream px-2 rounded-lg">Completed</span>
                        </div>
                        <div className="flex flex-col">
                            <button className="border-1 border-gray-500 px-2 rounded-sm">View Attendance</button>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
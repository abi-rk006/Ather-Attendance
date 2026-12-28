import Button from "@/component/button";

export default function ScheduleAttendance() {
    return (
        <div className="space-y-2">
            <h1 className="border-b border-gray-300 pb-5 text-2xl font-bold font-oswald text-crimson">
                Schedule Attendance
            </h1>
            <div className="w-[90%] lg:w-[60%] max-w-2xl mx-auto min-h-[calc(100vh-9rem)] flex flex-col justify-center space-y-4">
                <div className="flex flex-col">
                    <span className="text-crimson">New Session</span>
                    <span className="text-lg font-bold">Plan an attedance session</span>
                    <span className="text-sm text-gray-500">Select a class, subject, date, and period to open a scheduled attendance window.</span>
                </div>
                <div className="bg-white p-3 lg:p-5 rounded-2xl flex flex-col space-y-3">
                    <div className="flex flex-col space-y-2">
                        <label>Class</label>
                        <select className="border-1 border-gray-500 p-2 rounded-lg">
                            <option value="" disabled >Select the Class</option>
                            <option value="I A">I Year A</option>
                            <option value="I B">I Year B</option>
                            <option value="II A">II Year A</option>
                            <option value="II B">II Year B</option>
                        </select>
                    </div>
                    <div className="flex flex-col space-y-2">
                        <label>Subject</label>
                        <select className="border-1 border-gray-500 p-2 rounded-lg">
                            <option value="" disabled>Select the Subject</option>
                            <option value="Math">Maths</option>
                            <option value="DL">Deep Learning</option>
                            <option value="ML">Machine Learning</option>
                        </select>
                    </div>
                    <div className="grid lg:grid-cols-2 space-y-2">
                        <div className="flex flex-col">
                            <label>Date</label>
                            <input type="date" className="border-1 border-gray-400 rounded-md lg:w-[90%] p-2"></input>
                        </div>
                        <div className="flex flex-col ">
                            <label>Period Number</label>
                            <input type="number" placeholder="Enter Period" className="border-1 border-gray-400 rounded-md lg:w-[90%] p-2" min={1} max={8}></input>
                        </div>
                    </div>
                    <Button className="py-3">Schedule Session</Button>
                </div>
            </div>
        </div>
    )
}
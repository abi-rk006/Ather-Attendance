import Button from "@/component/button";
export default function StudentDetails() {
    let StudentDetails = [
        { id: "STU-2025-41", name: "Julian Mercer", gmail: "j.mether@ather.edu", class: "B.Tech AI", subjects: ["Deep Learning", "Machine Learning"] },
        { id: "STU-2025-41", name: "Julian Mercer", gmail: "j.mether@ather.edu", class: "B.Tech AI", subjects: ["Deep Learning", "Machine Learning"] }]

    return (
        <div className="space-y-5">
            <div className="space-y-2">
                <div className="space-y-2 border-b border-gray-300 pb-2">
                    <h1 className="text-2xl font-bold font-oswald text-crimson">
                        My Students Details
                    </h1>
                    <p className="text-sm text-ink/80">
                        Infomation about the Assigned Students
                    </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                    <div className="flex flex-col ">
                        <span className="text-gray-500 text-sm">Accademic Roosters 28</span>
                        <span className="text-2xl font-bold font-Roboto">Student Directory & ID Assignment</span>
                    </div>
                    <Button className="w-fit" size="md">+ Add Students</Button>
                </div >
            </div>
            <div className="space-y-5">
                <div className="bg-white rounded-2xl p-3 lg:p-6 space-y-2">
                    <div className="border-b pb-2 lg:pb-4 border-gray-300">
                        <div className="text-2xl font-semibold">Add student</div>
                        <span className="text-gray-500">Enroll the student in your classes and assign a unique institutuional ID</span>
                    </div>
                    <div className="grid lg:grid-cols-3 gap-5">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm">Full Name</label>
                            <input type="text" className="border-1 border-gray-400 rounded-lg p-2" placeholder="Enter Name" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm">Student ID</label>
                            <input type="text" className="border-1 border-gray-400 rounded-lg p-2" placeholder="Register Number" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm">Email Address</label>
                            <input type="email" pattern="^[a-zA-Z0-9._%+-]+@gmail\.com$" className="border-1 border-gray-400 rounded-lg p-2" placeholder="abc123@gmail.com" />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm">Assign Class</label>
                            <select type="class" className="border-1 border-gray-400 rounded-lg p-2">
                                <option value="" disabled>select the class</option>
                                <option value="I A">I Year A</option>
                                <option value="I B">I Year B</option>
                                <option value="II A">II Year A</option>
                                <option value="II B">II Year B</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm">Assign Subjects</label>
                            <select type="class" className="border-1 border-gray-400 rounded-lg p-2">
                                <option value="" disabled>Select the Subject</option>
                                <option value="Math">Maths</option>
                                <option value="DL">Deep Learning</option>
                                <option value="ML">Machine Learning</option>
                            </select>
                        </div>
                        <div className="flex justify-end lg:justify-start items-end">
                            <Button size="md" className="w-fit">Save & Assign</Button>
                        </div>
                    </div>
                </div>
                <div className="space-y-5">
                    <div className="grid lg:grid-cols-2 gap-2 lg:gap-8">
                        <input className="border-1 border-gray-400 p-2 bg-white rounded-lg" placeholder="Search Student by name or ID" />
                        <div className="grid grid-cols-2 gap-2">
                            <select type="class" className="bg-white border-1 border-gray-400 rounded-lg p-2">
                                <option value="" disabled>select the class</option>
                                <option value="I A">I Year A</option>
                                <option value="I B">I Year B</option>
                                <option value="II A">II Year A</option>
                                <option value="II B">II Year B</option>
                                <option value="first year A">First Year</option>
                            </select>
                            <select type="class" className="bg-white border-1 border-gray-400 rounded-lg p-2">
                                <option value="" disabled>Select the Subject</option>
                                <option value="Math">Maths</option>
                                <option value="DL">Deep Learning</option>
                                <option value="ML">Machine Learning</option>
                            </select>
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-3 gap-5">
                        {
                            StudentDetails.map((detail) => (
                                <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                                    <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">{detail.id}</div>
                                    <div className="border-b border-gray-300 pb-3">
                                        <span className="text-lg font-bold">{detail.name}</span><br />
                                        <span className="text-sm text-gray-600">{detail.gmail}</span>
                                    </div>
                                    <div className="space-y-3">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-sm text-gray-350">Assigned Class</span>
                                            <span className="text-lg font-semibold">{detail.class}</span>
                                        </div>
                                        <div className="flex flex-col space-y-2">
                                            <span className="text-sm text-gray-500">Enrolled Subject</span>
                                            <div className="space-x-5">
                                                {
                                                    detail.subjects.map((subject) => (
                                                        <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">{subject}</span>))
                                                }
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                            <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">STU-2025-41</div>
                            <div className="border-b border-gray-300 pb-3">
                                <span className="text-lg font-bold">Julian Mercer</span><br />
                                <span className="text-sm text-gray-600">j.mether@ather.edu</span>
                            </div>
                            <div className="space-y-3">
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm text-gray-350">Assigned Class</span>
                                    <span className="text-lg font-semibold">B.Tech AI</span>
                                </div>
                                <div className="flex flex-col space-y-2">
                                    <span className="text-sm text-gray-500">Enrolled Subject</span>
                                    <div className="space-x-5">
                                        <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">Deep Learning</span>
                                        <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">Machine Learning</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}
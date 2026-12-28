import Button from "@/component/button";
import { Link } from "react-router-dom"

export default function ClassSubject() {
    return (
        <div className="space-y-5">
            <div className="space-y-2">
                <h1 className="border-b border-gray-300 pb-2 text-2xl font-bold font-oswald text-crimson">
                    Class & Subject
                </h1>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
                    <div className="flex flex-col ">
                        <span className="text-2xl font-bold font-Roboto">Manage Classes & Subjects</span>
                        <span className="text-gray-500 text-sm">Manage the multiple classes and subjects you teach</span>
                    </div>
                    <div className="space-x-5 flex justify-end">
                        <Button className="w-fit" size="md">+ Add subject</Button>
                        <Button className="w-fit" size="md">+ Add Class</Button>
                    </div>
                </div >
            </div>
            <div className="grid lg:grid-cols-3 gap-5">
                <div className="flex flex-col bg-white px-3 py-5 rounded-2xl gap-3 transitio ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                    <span className="font-base text-sm tracking-wider">Total Class</span>
                    <div>
                        <span className="font-bold text-2xl">4</span>
                        <span className="text-sm px-3 text-gray-500">Active Academic Cohort</span>
                    </div>
                </div>
                <div className="flex flex-col bg-white px-3 py-5 rounded-2xl gap-3 transitio ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                    <span className="font-base text-sm tracking-wider">Total Subject</span>
                    <div>
                        <span className="font-bold text-2xl">5</span>
                        <span className="text-sm px-3 text-gray-500">Assigned this Semester</span>
                    </div>
                </div>
                <div className="flex flex-col bg-white px-3 py-5 rounded-2xl gap-3 transitio ease-out duration-300 hover:shadow-[5px_5px_10px_rgba(0,0,0,0.3)]">
                    <span className="font-base text-sm tracking-wider">Total Enrolled Student</span>
                    <div>
                        <span className="font-bold text-2xl">148</span>
                        <span className="text-sm px-3 text-gray-500">Across All Active Sessions</span>
                    </div>
                </div>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-2xl font-bold">My Classes</span>
                <span className="text-sm text-gray-500">3 of 4 Classes</span>
            </div>
            <div className="grid lg:grid-cols-3 gap-5">
                <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                    <div className="flex justify-between items-center">
                        <div>
                            <span className="text-lg font-bold">Julian Mercer</span><br />
                            <span className="text-sm text-gray-600">j.mether@ather.edu</span>
                        </div>
                        <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md">STU-2025-41</div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex flex-col space-y-2 border-b border-gray-300 pb-5">
                            <span className="text-sm text-gray-500">42 Students</span>
                            <div className="space-x-3">
                                <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">AD3301</span>
                                <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">AD3391</span>
                            </div>
                        </div>
                        <div>
                            <Link to="/faculty/mystudents" className="text-crimson cursor-pointer"> View Students</Link>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                    <div className="flex justify-between items-center">
                        <div>
                            <span className="text-lg font-bold">Julian Mercer</span><br />
                            <span className="text-sm text-gray-600">j.mether@ather.edu</span>
                        </div>
                        <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md">STU-2025-41</div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex flex-col space-y-2 border-b border-gray-300 pb-5">
                            <span className="text-sm text-gray-500">42 Students</span>
                            <div className="space-x-3">
                                <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">AD3301</span>
                                <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">AD3391</span>
                            </div>
                        </div>
                        <div>
                            <Link to="/faculty/mystudents" className="text-crimson cursor-pointer"> View Students</Link>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                    <div className="flex justify-between items-center">
                        <div>
                            <span className="text-lg font-bold">Julian Mercer</span><br />
                            <span className="text-sm text-gray-600">j.mether@ather.edu</span>
                        </div>
                        <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md">STU-2025-41</div>
                    </div>
                    <div className="space-y-3">
                        <div className="flex flex-col space-y-2 border-b border-gray-300 pb-5">
                            <span className="text-sm text-gray-500">42 Students</span>
                            <div className="space-x-3">
                                <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">AD3301</span>
                                <span className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">AD3391</span>
                            </div>
                        </div>
                        <div>
                            <Link to="/faculty/mystudents" className="text-crimson cursor-pointer"> View Students</Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex justify-between items-center">
                <span className="text-2xl font-bold">My Subjects</span>
                <span className="text-sm text-gray-500">5 active subjects</span>
            </div>
            <div className="grid lg:grid-cols-3 gap-5">
                <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                    <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">STU-2025-41</div>
                    <div className="border-b border-gray-300 pb-3">
                        <span className="text-lg font-bold">CS-201: Data Structures & Algorithms</span><br />
                        <span className="text-sm text-gray-600">Taught in: B.Sc. Computer Science - Year 2</span><br />
                        <span className="text-sm text-gray-600">4 Weekly Periods</span>
                    </div>
                    <div>
                        <Link to="/faculty/mystudents" className="text-crimson cursor-pointer"> View Students</Link>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                    <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">STU-2025-41</div>
                    <div className="border-b border-gray-300 pb-3">
                        <span className="text-lg font-bold">CS-201: Data Structures & Algorithms</span><br />
                        <span className="text-sm text-gray-600">Taught in: B.Sc. Computer Science - Year 2</span><br />
                        <span className="text-sm text-gray-600">4 Weekly Periods</span>
                    </div>
                    <div>
                        <Link to="/faculty/mystudents" className="text-crimson cursor-pointer"> View Students</Link>
                    </div>
                </div>
                <div className="bg-white p-4 rounded-lg space-y-3 transition ease-out duration-300 hover:shadow-[1px_1px_3px_rgba(225,20,50,0.8)]">
                    <div className="text-sm text-crimson bg-crimson/20 p-1 rounded-md w-fit">STU-2025-41</div>
                    <div className="border-b border-gray-300 pb-3">
                        <span className="text-lg font-bold">CS-201: Data Structures & Algorithms</span><br />
                        <span className="text-sm text-gray-600">Taught in: B.Sc. Computer Science - Year 2</span><br />
                        <span className="text-sm text-gray-600">4 Weekly Periods</span>
                    </div>
                    <div>
                        <Link to="/faculty/mystudents" className="text-crimson cursor-pointer"> View Students</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
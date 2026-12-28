export default function History() {
    return (
        <div className="w-[90%] mx-auto lg:w-full lg:mx-0 space-y-5" >
            <div className="space-y-4 lg:flex lg:justify-between lg:items-center">
                <div className="">
                    <h1 className="text-2xl font-bold font-oswald text-crimson">
                        Attendance History
                    </h1>
                    <p className="text-sm text-ink/80">
                        Review your recorded attendance across all subject.
                    </p>
                </div>
                <div className="flex bg-cream/80 p-3 border-1 border-gray-300 rounded-2xl justify-around">
                    <div className="flex flex-col border-r border-gray-400 px-6">
                        <span className="text-sm text-gray-500">showing</span>
                        <span className="font-bold">8 Records</span>
                    </div>
                    <div className="flex flex-col px-6">
                        <span className="text-sm text-gray-500">Present Rate</span>
                        <span className="text-crimson font-bold">75%</span>
                    </div>
                </div>
            </div>
            <div className="grid lg:grid-cols-2  bg-white rounded-2xl py-3 px-5 gap-3 lg:gap-10">
                <div className="flex flex-col space-y-2">
                    <label className="text-sm text-gray-500">Filter by Subject</label>
                    <select
                        name="role"
                        defaultValue=""
                        className="border-1 border-gray-500 rounded-lg px-3 py-1">
                        <option value="" disabled >Select the subject</option>
                        <option value="eng">english</option>
                        <option value="eng">english</option>
                    </select>
                </div>
                <div className="flex flex-col space-y-2">
                    <label className="text-sm text-gray-500">Filter by Subject</label>
                    <select
                        name="role"
                        defaultValue=""
                        className="border-1 border-gray-500 rounded-lg px-3 py-1">
                        <option value="" disabled >Filter by Attendance Status</option>
                        <option value="eng">Low</option>
                        <option value="eng">Medium</option>
                        <option value="eng">High</option>
                    </select>
                </div>
            </div>
            <div className="grid gap-5">
                <div className="lg:flex bg-white rounded-2xl p-3 space-y-1 justify-between items-center transitio ease-out duration-300 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                    <div className="space-y-1">
                        <div className="text-lg lg:text-2xl font-bold text-crimson">Data Structure and Algorithms</div>
                        <div className="flex justify-between">
                            <span className="text-sm">Feb 24, 2026</span>
                            <span className="text-sm">Period 1</span>
                        </div>
                    </div>
                    <div className="w-fit px-1 flex justify-center bg-crimson/20 text-crimson rounded-2xl">Present</div>
                </div>
                <div className="lg:flex bg-white rounded-2xl p-3 space-y-1 justify-between items-center transitio ease-out duration-300 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                    <div className="space-y-1">
                        <div className="text-lg lg:text-2xl font-bold text-crimson">Deep Learning</div>
                        <div className="flex justify-between">
                            <span className="text-sm">Feb 25, 2026</span>
                            <span className="text-sm">Period 2</span>
                        </div>
                    </div>
                    <div className="w-fit px-1 flex justify-center bg-crimson/20 text-crimson rounded-2xl">Present</div>
                </div>
                <div className="lg:flex bg-white rounded-2xl p-3 space-y-1 justify-between items-center transitio ease-out duration-300 hover:shadow-[0_0_10px_rgba(0,0,0,0.3)]">
                    <div className="space-y-1">
                        <div className="text-lg lg:text-2xl font-bold text-crimson">Machine learning</div>
                        <div className="flex justify-between">
                            <span className="text-sm">Feb 26, 2026</span>
                            <span className="text-sm">Period 3</span>
                        </div>
                    </div>
                    <div className="w-fit px-1 flex justify-center bg-crimson/20 text-crimson rounded-2xl">Present</div>
                </div>
            </div>
        </div >
    )
}
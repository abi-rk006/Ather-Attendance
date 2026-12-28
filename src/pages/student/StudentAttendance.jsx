export default function Attendance() {
    return (
        <div className="space-y-4">
            <div className="space-y-4">
                <h1 className="text-2xl font-bold font-oswald text-crimson tracking-wider">
                    My Attendance
                </h1>
                <p className="text-sm text-ink/80">
                    Comprehensive overview of your semester attendance, subject standing, and daily records.
                </p>
            </div>
            <div className="bg-white rounded-2xl p-3">
                <div className="flex flex-col gap-y-2 lg:flex-row lg:justify-between lg:items-center">
                    <div className="flex flex-col gap-y-2">
                        <span className="text-2xl font-bold">Monthly Attendance Overview</span>
                        <span className="text-sm text-gray-600">October 2024 . Daily Attendance Pattern</span>
                    </div>
                    <div className="flex space-x-5">
                        <div className="flex space-x-1 justify-center items-center">
                            <div className="w-3 h-3 bg-[rgba(233,10,51,0.8)] rounded-full"></div>
                            <span>Present</span>
                        </div>
                        <div className="flex space-x-1 justify-center items-center">
                            <div className="w-3 h-3 bg-[rgba(183,10,41,0.98)] rounded-full"></div>
                            <span>Absent</span>
                        </div>
                        <div className="flex space-x-1 justify-center items-center">
                            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
                            <span>No Class</span>
                        </div>
                    </div>
                </div>
                <div>
                    <div className="bg-cream/30 flex">
                        <span>1</span>
                        <div className="w-3 h-3 bg-[rgba(183,10,41,0.98)] rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    )
}
import { useEffect, useState } from "react";
import NavBar from "@/component/navbar";

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const Navbar = [
    { label: "Home", href: "#home" },
    { label: "Feature & work", href: "#feature" },
    { label: "Contact Us", href: "#contact" }
  ];

  return (
    <NavBar brand="Ather Attendance" links={Navbar}>
      <div className="space-y-16">
        {/* Hero Section */}
        <section
          id="home"
          className="min-h-[calc(100vh-6rem)] flex flex-col items-center px-4"
        >
          <div className="my-auto space-y-5 flex flex-col items-center text-center">
            <div className="text-3xl font-normal lg:text-7xl font-oswald">
              Welcome to Attendance Management System
            </div>
            <h1 className="text-3xl lg:text-8xl font-bold text-crimson">
              Ather Attendance
            </h1>
            <p className="text-lg lg:text-3xl max-w-3xl mx-auto leading-relaxed text-gray-500">
              Track attendance for every period, monitor subject-wise percentages, and never miss your attendance cutoff.
            </p>
          </div>

          <span
            className={`pb-4 text-sm text-gray-500 transition-opacity duration-300 pointer-events-none select-none ${isScrolled ? "opacity-0" : "opacity-100"
              }`}
          >
            ↓ Scroll to view
          </span>
        </section>

        {/* Features & Roles Section */}
        <section id="feature" className="space-y-12 py-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto w-full px-3 sm:px-0">
            <div className="flex flex-col justify-center items-center text-center p-6 bg-white/40 rounded-xl shadow-[0_0_5px_rgba(0,0,0,0.2)] space-y-2 hover:shadow-[5px_7px_5px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 transition-all duration-300 ease-out">
              <h2 className="text-xl font-medium text-black">Hour-Wise Attendance</h2>
              <p className="text-sm text-gray-500">Status: Present for Period 3</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center  p-6 bg-white/40 rounded-xl shadow-[0_0_5px_rgba(0,0,0,0.2)] space-y-2 hover:shadow-[5px_7px_5px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 transition-all duration-300 ease-out">
              <h2 className="text-xl font-medium text-black">Percentage for each subject</h2>
              <p className="text-sm text-gray-500">BDA : 50%, DC : 50%</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center  p-6 bg-white/40 rounded-xl shadow-[0_0_5px_rgba(0,0,0,0.2)] space-y-2 hover:shadow-[5px_7px_5px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 transition-all duration-300 ease-out">
              <h2 className="text-xl font-medium text-black">Teacher Usage</h2>
              <p className="text-sm text-gray-500">Log hourly arrivals/departures, generate payroll &amp; compliance reports</p>
            </div>
            <div className="flex flex-col justify-center items-center text-center p-6 bg-white/40 rounded-xl shadow-[0_0_5px_rgba(0,0,0,0.2)] space-y-2 hover:shadow-[5px_7px_5px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 transition-all duration-300 ease-out">
              <h2 className="text-xl font-medium text-black">Students Oriented</h2>
              <p className="text-sm text-gray-500">Auto-log class periods, view weekly time summaries</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 max-w-6xl mx-auto gap-6">
            <div className="bg-black/15 rounded-xl overflow-hidden">
              <div className="flex space-x-1.5 px-3 py-2 bg-black/25">
                <div className="w-3 h-3 bg-[rgba(255,10,10,0.8)] rounded-full"></div>
                <div className="w-3 h-3 bg-[rgba(10,255,10,0.8)] rounded-full"></div>
                <div className="w-3 h-3 bg-[rgba(10,10,225,0.8)] rounded-full"></div>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-lg font-bold font-oswald text-crimson/90">Staff Role</h3>
                <p className="text-sm sm:text-base leading-relaxed indent-5 text-justify text-ink/90">
                  As an Attendance Manager, you oversee daily hour tracking with precision. Using our real-time system, I log each employee’s arrival and departure times, ensuring accurate payroll calculations and compliance with labor regulations. The dashboard provides live visibility into attendance patterns, overtime alerts, and any discrepancies for immediate resolution. This role ensures fair treatment of all team members through reliable, automated monitoring of hourly presence and absence.
                </p>
              </div>
            </div>

            <div className="bg-black/15 rounded-xl overflow-hidden">
              <div className="flex space-x-1.5 px-3 py-2 bg-black/25">
                <div className="w-3 h-3 bg-[rgba(255,10,10,0.8)] rounded-full"></div>
                <div className="w-3 h-3 bg-[rgba(10,255,10,0.8)] rounded-full"></div>
                <div className="w-3 h-3 bg-[rgba(10,10,225,0.8)] rounded-full"></div>
              </div>
              <div className="p-4 space-y-2">
                <h3 className="text-lg font-bold font-oswald text-crimson/90">Student Role</h3>
                <p className="text-sm sm:text-base leading-relaxed indent-5 text-justify text-ink/90">
                  As a Student Time Tracker, you use the mobile app to log your daily class sessions automatically. The system captures check-in times when classes begin and end, generating an accurate record of your attendance for each subject period. You can view your weekly time usage through personalized reports, helping you manage commitments and avoid burnout. This role empowers students with transparency into their academic schedule efficiency.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer id="contact" className="bg-cream/60 rounded-xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto p-6">
            <div className="flex flex-col space-y-2">
              <span className="font-semibold text-lg text-crimson/80">About Us</span>
              <p className="text-sm font-light indent-5 text-justify">
                We believe time is valuable whether at work or school. That’s why we built the Attendance Manager System to give you full control over how your hours are tracked, fairly and accurately.
              </p>
              <span className="text-sm font-medium text-center pt-1">Your time. Tracked.</span>
            </div>

            <div className="flex flex-col space-y-1">
              <span className="font-semibold text-lg text-crimson/80">Contact Us</span>
              <span className="text-sm">Drago</span>
              <span className="text-sm">eaglegaming068@gmail.com</span>
              <span className="text-sm">+91 9159944867</span>
            </div>

            <div className="flex flex-col space-y-2">
              <span className="font-semibold text-lg text-crimson/80">Need Help?</span>
              <p className="text-sm indent-5 text-justify">
                If you have any questions about attendance tracking whether at work or school we’re here to help. Need support with logging hours, resolving discrepancies, or using the system? Just reach out!
              </p>
            </div>
          </div>
        </footer>
      </div>
    </NavBar>
  );
}

export function AttendanceCard() {
  return (
    <div className="p-6 max-w-sm bg-white rounded-xl shadow-md flex items-center space-x-4">
      <div>
        <div className="text-xl font-medium text-black">Hour-Wise Attendance</div>
        <p className="text-gray-500">Status: Present for Period 3</p>
      </div>
    </div>
  );
}




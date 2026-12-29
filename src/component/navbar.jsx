import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import Button from "./button";

function NavItem({ link, onNavigate, variant = "drawer" }) {
    const target = link.to ?? link.href ?? "#";
    const isHashOrExternal =
        target.startsWith("#") ||
        target.startsWith("http://") ||
        target.startsWith("https://");

    const baseClasses =
        variant === "topbar"
            ? "flex items-center gap-2 text-md font-semibold transition-colors cursor-pointer"
            : "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors";

    const inactiveClasses =
        variant === "topbar"
            ? "text-ink/80 hover:text-crimson"
            : "text-ink/80 hover:text-crimson hover:bg-white/50";

    const activeClasses =
        variant === "topbar"
            ? "text-crimson"
            : "bg-crimson/15 text-crimson font-semibold";

    const content = (
        <>
            {link.icon && <span className="shrink-0">{link.icon}</span>}
            <span className="truncate">{link.label}</span>
        </>
    );

    if (isHashOrExternal) {
        return (
            <a
                href={target}
                onClick={onNavigate}
                className={`${baseClasses} ${inactiveClasses}`}
            >
                {content}
            </a>
        );
    }

    return (
        <NavLink
            to={target}
            end={link.end}
            onClick={onNavigate}
            className={({ isActive }) =>
                `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`
            }
        >
            {content}
        </NavLink>
    );
}

export default function Navbar({
    brand = "brand",
    portal = "",
    links = [],
    variant = "topbar",
    navigations = "/login",
    buttonText = "Login",
    onAction,
    children,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();
    const isSidebar = variant === "sidebar";

    function handleAction() {
        setIsOpen(false);
        if (onAction) {
            onAction();
            return;
        }
        navigate(navigations);
    }

    return (
        <div className={`min-h-screen flex flex-col ${isSidebar ? "lg:flex-row" : ""} bg-cream/70`}>
            {/* Mobile Header (Topbar mode) or Floating Menu Button (Sidebar mode) */}
            {isSidebar ? (
                <button
                    aria-label="Open sidebar"
                    onClick={() => setIsOpen(true)}
                    className={`fixed top-4 right-4 z-30 lg:hidden p-2 rounded-lg bg-cream/90 backdrop-blur-sm border border-black/10 text-red-500 hover:text-red-800 hover:bg-cream transition-colors ${isOpen ? "invisible" : ""}`}
                >
                    ☰
                </button>
            ) : (
                <header className={`flex flex-row justify-between items-center p-5 lg:hidden ${isOpen ? "invisible" : ""}`}>
                    <div className="font-bold text-crimson text-lg truncate">{brand}</div>
                    <button
                        aria-label="Open sidebar"
                        onClick={() => setIsOpen(true)}
                        className="p-2 rounded-md text-red-500 hover:text-red-800 hover:bg-cream/90 transition-colors shrink-0"
                    >
                        ☰
                    </button>
                </header>
            )}

            {/* Mobile Backdrop */}
            {
                isOpen && (
                    <div
                        onClick={() => setIsOpen(false)}
                        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    />
                )
            }

            {/* Mobile Drawer (and Persistent Desktop Sidebar when variant="sidebar") */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 bg-cream border-r border-black/10 flex flex-col transform transition-transform duration-300 ease-out
                ${isOpen ? "translate-x-0" : "-translate-x-full"}
                ${isSidebar ? "lg:translate-x-0 lg:static lg:inset-auto lg:shrink-0" : "lg:hidden"}`}
            >
                <div className="flex justify-between items-center p-5 border-b border-black/10">
                    <div className="flex flex-col min-w-0">
                        <div className="text-lg text-crimson/80 font-bold truncate">
                            {brand}
                        </div>
                        {portal && (
                            <div className="text-sm text-ink/70 truncate">
                                {portal}
                            </div>
                        )}
                    </div>
                    <button
                        aria-label="Close sidebar"
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden p-2 rounded-md text-red-500 hover:text-red-800 hover:bg-cream/90 transition-colors"
                    >
                        X
                    </button>
                </div>

                <nav className="flex-1 flex flex-col overflow-y-auto px-3 py-4 space-y-1">
                    {links.map((link) => (
                        <NavItem
                            key={link.to ?? link.href ?? link.label}
                            link={link}
                            variant="drawer"
                            onNavigate={() => setIsOpen(false)}
                        />
                    ))}
                </nav>

                <div className="p-4 border-t border-black/10">
                    <Button className="w-full" onClick={handleAction}>
                        {buttonText}
                    </Button>
                </div>
            </aside>

            {/* Desktop Top Bar (only when variant="topbar") */}
            {
                !isSidebar && (
                    <header className="hidden sticky top-0 z-50 lg:bg-cream/85 lg:backdrop-blur-sm lg:flex lg:justify-between lg:items-center lg:py-5 lg:px-5 border-b border-black/5">
                        <div className="text-base text-lg text-crimson font-medium font-oswald shrink-0">
                            {brand}
                        </div>
                        <nav className="flex items-center gap-x-6">
                            {links.map((link) => (
                                <NavItem
                                    key={link.to ?? link.href ?? link.label}
                                    link={link}
                                    variant="topbar"
                                />
                            ))}
                        </nav>
                        <Button onClick={handleAction}>
                            {buttonText}
                        </Button>
                    </header>
                )
            }

            {/* Main Page Content */}
            <main className="flex-1 min-w-0">
                {children}
            </main>
        </div >
    );
}



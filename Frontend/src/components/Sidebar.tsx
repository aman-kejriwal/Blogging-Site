import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    userName?: string;
}

export const Sidebar = ({ isOpen, onClose, userName }: SidebarProps) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [visible, setVisible] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setMounted(true);
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    setVisible(true);
                });
            });
        } else {
            setVisible(false);
            const timer = setTimeout(() => setMounted(false), 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    function handleClose() {
        onClose();
    }

    function handleNav(path: string) {
        onClose();
        setTimeout(() => navigate(path), 320);
    }

    if (!mounted) return null;

    const isActive = (path: string) => location.pathname === path;

    const navItemClass = "flex items-center gap-3 w-full px-3 py-2.5 rounded-xl border-none outline-none text-sm font-inherit cursor-pointer transition-all duration-200 ";
    const navItemInactive = "bg-transparent text-[#57534e] hover:bg-[#f5f5f4] hover:text-[#1c1917] dark:text-[#a3a3a3] dark:hover:bg-[#2a2a2a] dark:hover:text-[#e5e5e5] ";
    const navItemActiveClass = "bg-[rgba(26,137,23,0.08)] text-[#1a8917] font-medium dark:bg-[rgba(74,222,128,0.1)] dark:text-[#4ade80] ";

    const getNavItemClass = (path: string) => navItemClass + (isActive(path) ? navItemActiveClass : navItemInactive);

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed left-0 right-0 top-[74px] h-[calc(100vh-74px)] bg-transparent sidebar-backdrop z-[998]"
                onClick={handleClose}
            />

            {/* Sidebar Panel */}
            <aside
                className="fixed left-0 top-[74px] h-[calc(100vh-74px)] w-[280px] max-w-[85vw] bg-[#fafaf9] flex flex-col border-r border-[#e7e5e4] overflow-y-auto sidebar-panel z-[999]"
                style={{
                    transform: visible ? 'translateX(0)' : 'translateX(-100%)',
                    transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
            >
                {/* Navigation */}
                <nav className="p-2 lg:p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#a8a29e] dark:text-[#737373] px-3 py-2 m-0">Navigation</p>

                    <button className={getNavItemClass("/blogs")} onClick={() => handleNav("/blogs")}>
                        <svg className={`w-5 h-5 shrink-0 ${isActive("/blogs") ? "text-[#1a8917] dark:text-[#4ade80]" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                        </svg>
                        <span>Home</span>
                    </button>

                    <button className={getNavItemClass("/library")} onClick={() => handleNav("/library")}>
                        <svg className={`w-5 h-5 shrink-0 ${isActive("/library") ? "text-[#1a8917] dark:text-[#4ade80]" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                        </svg>
                        <span>Library</span>
                    </button>

                    <button className={getNavItemClass("/publish")} onClick={() => handleNav("/publish")}>
                        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                        </svg>
                        <span>Write</span>
                    </button>
                </nav>

                <div className="h-px bg-gradient-to-r from-transparent via-[#d6d3d1] dark:via-[#404040] to-transparent mx-4" />

                {/* Explore section */}
                <nav className="p-2 lg:p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#a8a29e] dark:text-[#737373] px-3 py-2 m-0">Discover</p>

                    <button className={navItemClass + navItemInactive} onClick={() => handleNav("/blogs")}>
                        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                        </svg>
                        <span>Reading List</span>
                    </button>

                    <button className={navItemClass + navItemInactive}>
                        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                        </svg>
                        <span>Explore Topics</span>
                    </button>
                </nav>

                <div className="h-px bg-gradient-to-r from-transparent via-[#d6d3d1] dark:via-[#404040] to-transparent mx-4" />

                {/* Settings section */}
                <nav className="p-2 lg:p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#a8a29e] dark:text-[#737373] px-3 py-2 m-0">Account</p>

                    <button className={navItemClass + navItemInactive}>
                        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>Settings</span>
                    </button>

                    <button className={navItemClass + navItemInactive}>
                        <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
                        </svg>
                        <span>Help</span>
                    </button>
                </nav>

                {/* Footer */}
                <div className="mt-auto pb-4">
                    <div className="h-px bg-gradient-to-r from-transparent via-[#d6d3d1] dark:via-[#404040] to-transparent" />
                    <div className="px-2 lg:px-3 pt-2">
                        <button
                            className={`${navItemClass} bg-transparent text-[#57534e] hover:bg-[#fef2f2] hover:text-[#dc2626] dark:text-[#a3a3a3] dark:hover:bg-[rgba(220,38,38,0.1)]`}
                            onClick={() => {
                                localStorage.removeItem("token");
                                handleClose();
                                setTimeout(() => navigate("/getstarted"), 320);
                            }}
                        >
                            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                            </svg>
                            <span>Sign out</span>
                        </button>
                    </div>
                    {userName && (
                        <p className="text-xs text-[#a8a29e] dark:text-[#737373] px-6 py-1 m-0">{userName}</p>
                    )}
                </div>
            </aside>
        </>
    );
};

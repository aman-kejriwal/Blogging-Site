import { useState, useEffect, useRef } from "react";
import { Avatar } from "../components/Avatar";
import { useLibrary, useUser } from "../hooks";
import { NewListDialog } from "../components/NewListDialog";
import { useNavigate } from "react-router-dom";

const THUMB_IMAGES = [
    "https://picsum.photos/seed/blog1/120/160",
    "https://picsum.photos/seed/blog2/120/160",
    "https://picsum.photos/seed/blog3/120/160",
    "https://picsum.photos/seed/blog4/120/160",
    "https://picsum.photos/seed/blog5/120/160",
];

const StackedImages = ({ count }: { count: number }) => {
    const numImages = Math.min(count, 3);
    const transforms = [
        { rotate: "-6deg", translateX: "-8px", translateY: "4px", zIndex: 1 },
        { rotate: "0deg", translateX: "0px", translateY: "0px", zIndex: 2 },
        { rotate: "6deg", translateX: "8px", translateY: "4px", zIndex: 3 },
    ];
    // If fewer than 3, take only the last N transforms (centered look)
    const activeTransforms = transforms.slice(3 - numImages);

    return (
        <div className="relative flex-shrink-0" style={{ width: "100px", height: "120px" }}>
            {activeTransforms.map((t, i) => (
                <img
                    key={i}
                    src={THUMB_IMAGES[(count + i) % THUMB_IMAGES.length]}
                    alt=""
                    className="absolute rounded-md shadow-md object-cover"
                    style={{
                        width: "72px",
                        height: "96px",
                        top: "50%",
                        left: "50%",
                        transform: `translate(-50%, -50%) rotate(${t.rotate}) translateX(${t.translateX}) translateY(${t.translateY})`,
                        zIndex: t.zIndex,
                        border: "2px solid white",
                    }}
                />
            ))}
        </div>
    );
};

export const Library = () => {
    const { library, loading } = useLibrary(); const { user } = useUser();
    const [openDropdownId, setOpenDropdownId] = useState<String | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const [isNewListDialogOpen, setIsNewListDialogOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setOpenDropdownId(null);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="p-14 w-full items-center flex justify-center group">
            <div className="flex flex-col w-full max-w-3xl ">
                <div className="flex py-2">
                    <p className="text-5xl font-bold dark:text-neutral-100">
                        Your library
                    </p>
                    <button className="bg-green-600 dark:bg-green-700 ml-auto rounded-full px-4 text-white text-lg" onClick={() => {
                        setIsNewListDialogOpen(true);
                    }}>New List</button>
                </div>
                {
                    library.map((item) => {
                        // if (item.blogs.length == 0)
                        //     return null;
                        return <div key={item.id} className="mt-6 pl-6 pr-4 py-5 rounded-md bg-gray-100 dark:bg-neutral-800 my-2 border border-gray-200 dark:border-neutral-700 cursor-pointer flex items-center"
                            onClick={() => { navigate(`/library/:${item.id}`) }}>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <Avatar name={user.name} size={8} />
                                    <span className="text-ink-300 dark:text-neutral-300 text-sm font-medium">{user.name}</span>
                                </div>
                                <p className="font-bold py-4 text-lg dark:text-neutral-100">{item.name}</p>
                                <div className="text-ink-300 dark:text-neutral-400 text-sm">{item.blogs.length} stories</div>
                            </div>
                            <div className="relative mt-auto" ref={openDropdownId == item.id ? dropdownRef : undefined}>
                                <button className="mt-auto" onClick={(e) => {
                                    e.stopPropagation();
                                    setOpenDropdownId(openDropdownId == item.id ? null : item.id);
                                }}>
                                    <img className="h-4 w-4 mr-10 hover:brightness-0 transition-all duration-200" src="/more.png" alt="" />
                                </button>
                                {openDropdownId == item.id && <DropDown />}
                            </div>
                            <StackedImages count={item.blogs.length} />
                        </div>
                    })
                }
            </div>
            <NewListDialog
                isOpen={isNewListDialogOpen}
                onClose={() => setIsNewListDialogOpen(false)}
                onSuccess={() => window.location.reload()}
            />
        </div>
    );
}

function DropDown() {
    return (
        <div className="absolute right-0 translate-x-1/2 mt-1 bg-white dark:bg-neutral-800 rounded-md shadow-lg border border-gray-200 dark:border-neutral-700 min-w-max z-50">
            <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-neutral-700 dark:text-neutral-200 transition-colors" onClick={() => {
                alert("thanks for sharing")
            }}>Copy Link</button>
            <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-neutral-700 dark:text-neutral-200 transition-colors">Edit list info</button>
            <button className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-neutral-700 dark:text-neutral-200 transition-colors">Remove items</button>
        </div>
    );
}
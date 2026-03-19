import { useState } from "react";
import { createPortal } from "react-dom";
import axios from "axios";
import { Backend_URL } from "../../config";

interface NewListDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: () => void; // Callback to trigger refetch of libraries
}

export const NewListDialog = ({ isOpen, onClose, onSuccess }: NewListDialogProps) => {
    const [newListName, setNewListName] = useState("");
    const [creating, setCreating] = useState(false);

    if (!isOpen) return null;

    const handleCreateLibrary = async () => {
        if (!newListName.trim()) return;

        const token = localStorage.getItem("token");
        if (!token) return;

        setCreating(true);
        try {
            await axios.post(
                `${Backend_URL}/api/v1/blog/library`,
                { name: newListName.trim() },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setNewListName("");
            onSuccess?.();
            onClose();
        } catch (err) {
            alert(err);
            console.error("Failed to create library:", err);
        } finally {
            setCreating(false);
        }
    };

    return createPortal(
        <div className="fixed inset-0 z-[10000] flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            {/* Dialog Content */}
            <div className="relative w-full max-w-md bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 p-6 animate-droplet rounded-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold font-serif text-ink-400 dark:text-neutral-100">Create a new list</h2>
                    <button
                        onClick={onClose}
                        className="text-ink-400 hover:text-ink-500 dark:text-neutral-400 dark:hover:text-neutral-200 transition-colors"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="mb-6">
                    <input
                        type="text"
                        value={newListName}
                        onChange={(e) => setNewListName(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") handleCreateLibrary();
                            if (e.key === "Escape") onClose();
                        }}
                        placeholder="Give it a name"
                        autoFocus
                        className="w-full px-4 py-3 bg-white/40 dark:bg-black/40 border border-white/60 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 text-ink-400 dark:text-white placeholder-ink-100 dark:placeholder-neutral-400 transition-all backdrop-blur-md"
                    />
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 text-sm font-medium text-ink-400 dark:text-neutral-200 hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleCreateLibrary}
                        disabled={!newListName.trim() || creating}
                        className="px-5 py-2.5 text-sm font-medium bg-brand-600 hover:bg-brand-700 text-white rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg disabled:hover:shadow-md"
                    >
                        {creating ? "Creating..." : "Create list"}
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};

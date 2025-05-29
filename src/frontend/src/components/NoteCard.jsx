import { useState, useRef, useEffect } from "react";
import { Pencil, MoreVertical } from "lucide-react";
import NoteMenu from "./NoteMenu";
import { formatDateTime } from "../utils/formatDate";


const NoteCard = ({ id, text, created_at, color, pinned, onDelete, onTogglePin, onEdit }) => {

    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef(null);

    const toggleMenu = () => setMenuOpen((prev) => !prev);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setMenuOpen(false);
            }
        };

        if (menuOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuOpen]);

    return (
        <div
            className={`p-4 rounded-2xl shadow-md relative min-h-[120px] flex flex-col justify-between ${color}`}
        >
            <div className="absolute top-2 right-2 cursor-pointer text-gray-700" ref={menuRef}>
                <MoreVertical
                    size={28}
                    onClick={toggleMenu}
                    className="hover:text-white rounded-full p-1 transition duration-300 ease-in-out"
                />

                {menuOpen && <NoteMenu pinned={pinned} onDelete={onDelete} onTogglePin={onTogglePin} />}
            </div>

            <div className="text-sm font-medium text-black pr-6">
                {text}
            </div>
            <div className="flex items-center justify-between text-xs text-gray-700 mt-4">
                <span>{formatDateTime(created_at)}</span>
                <div className="flex items-center gap-2">
                    <Pencil size={16} className="hover:text-white cursor-pointer" onClick={() => onEdit()} />
                </div>
            </div>
        </div>
    );
};

export default NoteCard;

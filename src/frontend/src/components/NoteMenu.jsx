import { Pin, Trash2 } from "lucide-react";

const NoteMenu = ({ pinned, onDelete, onTogglePin }) => {
    return (
        <div className="absolute top-6 right-0 bg-white shadow-md rounded-md py-2 px-3 text-sm z-10">
            <div className="flex items-center gap-2 py-1 cursor-pointer hover:text-blue-600" onClick={onTogglePin}>
                <Pin size={14} />
                {pinned ? "Unpin" : "Pin"}
            </div>
            <div
                className="flex items-center gap-2 py-1 cursor-pointer hover:text-red-500"
                onClick={onDelete}
            >
                <Trash2 size={14} />
                Delete
            </div>
        </div>
    );
};

export default NoteMenu;

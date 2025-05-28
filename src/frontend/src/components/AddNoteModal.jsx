import { X } from "lucide-react";
import { useState } from "react";

const COLORS = [
  { name: "Orange", value: "bg-orange-300" },
  { name: "Purple", value: "bg-purple-300" },
  { name: "Lime", value: "bg-lime-200" },
  { name: "Cyan", value: "bg-cyan-400" },
  { name: "Yellow", value: "bg-yellow-300" },
];

const AddNoteModal = ({ onClose, onAddNote }) => {
  const [text, setText] = useState("");
  const [color, setColor] = useState(COLORS[0].value);
  const [pinned, setPinned] = useState(false);

  const handleSubmit = () => {
    if (!text.trim()) return;
    const newNote = {
      id: Math.floor(Math.random() * (10 - 1 + 1)) + 1,
      text,
      color,
      time: new Date().toLocaleString(),
      pinned: pinned,
    };
    onAddNote(newNote);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-lg relative">
        <button
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
          onClick={onClose}
        >
          <X />
        </button>
        <h2 className="text-xl font-bold mb-4">Add a Note</h2>
        <textarea
          className="w-full p-3 border rounded-md mb-4 resize-none focus:outline-none"
          rows={4}
          placeholder="Write your note..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="mb-4">
          <p className="mb-1 text-sm font-medium">Choose a color:</p>
          <div className="flex gap-2">
            {COLORS.map((c) => (
              <div
                key={c.value}
                className={`w-6 h-6 rounded-full cursor-pointer border-2 ${color === c.value ? "border-black" : "border-transparent"
                  } ${c.value}`}
                onClick={() => setColor(c.value)}
              ></div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between mb-4">
          <label htmlFor="pinned" className="text-sm font-medium">
            Pin this note?
          </label>
          <button
            onClick={() => setPinned(!pinned)}
            className={`w-10 h-6 flex items-center rounded-full p-1 transition-colors duration-300 ${pinned ? "bg-blue-600" : "bg-gray-300"}`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${pinned ? "translate-x-4" : "translate-x-0"}`}
            />
          </button>
        </div>
        <button
          className="bg-black text-white px-4 py-2 rounded-md hover:opacity-90 w-full"
          onClick={handleSubmit}
        >
          Add Note
        </button>
      </div>
    </div>
  );
};

export default AddNoteModal;

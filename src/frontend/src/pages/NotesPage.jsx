import { useState } from "react";
import Sidebar from "../components/Sidebar";
import NoteCard from "../components/NoteCard";
import AddNoteModal from "../components/AddNoteModal";


const NotesPage = () => {
    const [showModal, setShowModal] = useState(false);
    const [notes, setNotes] = useState([
        {
            id: 1,
            color: "bg-orange-300",
            text: "Follow Frontend_edy",
            time: "05/03/2025, 15:48 AM",
            pinned: true,
        },
        {
            id: 2,
            color: "bg-purple-300",
            text: "Save this post",
            time: "05/03/2024, 15:48:43",
            pinned: false,
        },
        {
            id: 3,
            color: "bg-lime-200",
            text: "Write Something",
            time: "05/03/2023, 16:13:56",
            pinned: false,
        },
    ]);

    const handleAddNote = (newNote) => {
        setNotes((prev) => [newNote, ...prev]);
    };
    const handleDeleteNote = (id) => {
        setNotes((prev) => prev.filter((note) => note.id !== id));
    };

    const handleTogglePin = (id) => {
        setNotes((prevNotes) =>
            prevNotes.map((note) =>
                note.id === id ? { ...note, pinned: !note.pinned } : note
            )
        );
    };


    return (
        <>
            <Sidebar onAddClick={() => setShowModal(true)} />
            <div className="flex-1 p-6">
                <h1 className="text-3xl font-bold mb-6">Notes</h1>

                {/* 🔸 Pinned Notes Section */}
                {notes.some(note => note.pinned) && (
                    <>
                        <h2 className="text-xl font-semibold mb-4">Pinned Notes 📌</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch mb-10">
                            {notes
                                .filter(note => note.pinned)
                                .map(note => (
                                    <NoteCard
                                        key={note.id}
                                        {...note}
                                        onDelete={() => handleDeleteNote(note.id)}
                                        onTogglePin={() => handleTogglePin(note.id)}
                                    />
                                ))}
                        </div>
                    </>
                )}

                {/* 🔹 Other Notes Section */}
                {notes.some(note => !note.pinned) && (
                    <>
                        <h2 className="text-xl font-semibold mb-4">Other Notes 📄</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                            {notes
                                .filter(note => !note.pinned)
                                .map(note => (
                                    <NoteCard
                                        key={note.id}
                                        {...note}
                                        onDelete={() => handleDeleteNote(note.id)}
                                        onTogglePin={() => handleTogglePin(note.id)}
                                    />
                                ))}
                        </div>
                    </>
                )}
            </div>

            {showModal && (
                <AddNoteModal
                    onClose={() => setShowModal(false)}
                    onAddNote={handleAddNote}
                />
            )}
        </>
    );

};

export default NotesPage;

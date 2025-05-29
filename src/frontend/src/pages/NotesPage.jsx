import { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import NoteCard from "../components/NoteCard";
import AddNoteModal from "../components/AddNoteModal";


const API_URL = "http://localhost:8000/api/v1/notes/";

const NotesPage = () => {
    const [showModal, setShowModal] = useState(false);
    const [notes, setNotes] = useState([]);
    const [noteToEdit, setNoteToEdit] = useState(null);


    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const response = await axios.get(API_URL);

                setNotes(response.data);
            } catch (error) {
                console.error("Error fetching notes:", error);
            }
        };

        fetchNotes();
    }, []);


    const handleAddNote = async (newNote) => {
        await axios.post(API_URL, newNote).then(res => {
            setNotes((prev) => [res.data, ...prev]);
        });
    };

    const handleUpdateNote = async (updatedNote) => {
        await axios.patch(`${API_URL}${updatedNote.id}/`, updatedNote).then(res => {
            setNotes((prevNotes) =>
                prevNotes.map((note) => (note.id === res.data.id ? res.data : note))
            );
        });
    };


    const handleDeleteNote = async (id) => {
        await axios.delete(`${API_URL}${id}/`).then(() => {
            setNotes((prev) => prev.filter((note) => note.id !== id));
        });
    };

    const handleTogglePin = async (id) => {
        const note = notes.find(n => n.id === id);
        await axios.patch(`${API_URL}${id}/`, { pinned: !note.pinned }).then(res => {
            setNotes((prevNotes) =>
                prevNotes.map((note) =>
                    note.id === id ? { ...res.data, pinned: !note.pinned } : note
                )
            );
        });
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
                                        onEdit={() => {
                                            setNoteToEdit(note);
                                            setShowModal(true);
                                        }}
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
                                        onEdit={() => {
                                            setNoteToEdit(note);
                                            setShowModal(true);
                                        }}
                                    />
                                ))}
                        </div>
                    </>
                )}
            </div>

            {(showModal || noteToEdit) && (
                <AddNoteModal
                    onClose={() => {
                        setShowModal(false);
                        setNoteToEdit(null);
                    }}
                    onAddNote={handleAddNote}
                    onUpdateNote={handleUpdateNote}
                    noteToEdit={noteToEdit}
                />
            )}
        </>
    );

};

export default NotesPage;

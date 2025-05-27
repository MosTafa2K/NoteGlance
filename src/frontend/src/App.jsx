import NotesPage from "./pages/NotesPage";
import Header from "./components/Header";

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <div className="flex flex-1">
        <NotesPage />
      </div>
    </div>
  );
}

export default App;

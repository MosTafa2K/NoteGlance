import { RiAddFill } from 'react-icons/ri';


const colors = ["bg-yellow-300", "bg-orange-400", "bg-purple-300", "bg-cyan-400", "bg-lime-200"];

const Sidebar = ({ onAddClick }) => {
    return (
        <div className="w-20 border-r border-gray-200 flex flex-col items-center pt-6 gap-4">
            <RiAddFill
                className="text-green-600 text-xl rounded-full cursor-pointer hover:bg-gray-200 hover:shadow-xl transition duration-300 ease-in-out shadow-[0_0_15px_rgba(0,0,0,0.2)] p-3 w-12 h-12 flex items-center justify-center"
                onClick={onAddClick}
            />
            {colors.map((c, i) => (
                <div key={i} className={`w-6 h-6 rounded-full ${c}`}></div>
            ))}
        </div>
    );
};

export default Sidebar;

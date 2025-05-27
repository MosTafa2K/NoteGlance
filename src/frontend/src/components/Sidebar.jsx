import { RiAddFill } from 'react-icons/ri';


const colors = ["bg-yellow-300", "bg-orange-400", "bg-purple-300", "bg-cyan-400", "bg-lime-200"];

const Sidebar = ({ onAddClick }) => {
    return (
        <div className="w-20 border-r border-gray-200 flex flex-col items-center pt-6 gap-4">
            <RiAddFill size={24}
                className="bg-black text-white w-12 h-12 rounded-full text-2xl cursor-pointer"
                onClick={onAddClick}
            />
            {colors.map((c, i) => (
                <div key={i} className={`w-6 h-6 rounded-full ${c}`}></div>
            ))}
        </div>
    );
};

export default Sidebar;

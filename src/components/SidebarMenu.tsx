type Props = {
    current: string;
    onChange: (page: string) => void;
    menuOptions: any[];
};
export default function SidebarMenu({ current, onChange, menuOptions }: Props) {
    
    return (
        
        <div className="space-y-4">
            <h2 className="text-xl font-bold">MiniPOS</h2>
            <nav className="flex flex-col gap-2">
                {
                    menuOptions.map((option) => (
                        <button
                            key={option.id}
                            className={`text-left p-2 rounded ${current === option.nombre
                                ? "bg-black text-white" : "hover:bg-gray-100"}`}
                            onClick={() => onChange(option.nombre)}
                        >
                            {option.nombre}
                        </button>
                    ))
                }
            </nav>
        </div>
    );
}
                
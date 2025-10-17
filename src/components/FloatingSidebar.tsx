import menuItem from '../assets/imgs/app-bar-list.png';
import menuItem1 from '../assets/imgs/app-bar-list-1.png';
import menuItem2 from '../assets/imgs/app-bar-list-2.png';
import menuItem3 from '../assets/imgs/app-bar-list-3.png';

export default function FloatingSidebar() {

    const menuItems = [
    { label: "Link in Bio", icon: menuItem },
    { label: "Store", icon: menuItem1 },
    { label: "Media Kit", icon: menuItem2 },
    { label: "Invoicing", icon: menuItem3 },
  ];

  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40">
      <div
        className={`bg-white border border-gray-200 rounded-[100px] shadow-lg transition-all duration-300 px-2`}
      >
        <div className="flex flex-col items-center py-2 gap-4">
            {menuItems.map((item, index) => (
                <div key={index} className="relative group">
                <button className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
                    <img src={item.icon} alt={item.label} />
                </button>

                {/* Tooltip */}
                <div
                    className="absolute left-full ml-3 top-1/2 -translate-y-1/2 
                       bg-gray-800 text-white text-xs rounded px-2 py-1
                       opacity-0 group-hover:opacity-100 transition-opacity
                       whitespace-nowrap z-10
                       before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2
                       before:-ml-1.5 before:border-4 before:border-transparent before:border-r-gray-800"
                >
                    {item.label}
                </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  )
}

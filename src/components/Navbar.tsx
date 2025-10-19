import { Menu, ChevronDown, ChevronRight, Settings, LogOut, Share2, Bug, Users, ShoppingBag, X } from "lucide-react"
import logo from '../assets/imgs/mainstack-logo.png';
import home from '../assets/imgs/home.svg';
import analytics from '../assets/imgs/insert_chart.svg';
import revenue from '../assets/imgs/payments.svg';
import crm from '../assets/imgs/group.svg';
import apps from '../assets/imgs/widgets.svg';
import bell from '../assets/imgs/icon.svg';
import comment from '../assets/imgs/comment.svg';
import { useState } from "react";
import { AppItem } from "../models/data";
import { useApi } from "../hooks/useApi"
import { UserData } from "../models/data"

// border-gray-200
export default function Navbar() {
  const [activeTab, setActiveTab] = useState("revenue");
  const [appsOpen, setAppsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const { data: userData } = useApi<UserData>("/user")

  const tabs = [
    { name: "Home", icon: home, activeIcon: home },
    { name: "Analytics", icon: analytics, activeIcon: analytics },
    { name: "Revenue", icon: revenue, activeIcon: revenue },
    { name: "CRM", icon: crm, activeIcon: crm },
    { name: "Apps", icon: apps, activeIcon: apps },
  ];

  const appsMenu: AppItem[] = [
    { id: "1", name: "Link in Bio", description: "Manage your Link in Bio", icon: "🔗" },
    { id: "2", name: "Store", description: "Manage your Store activities", icon: "🏪" },
    { id: "3", name: "Media Kit", description: "Manage your Media Kit", icon: "📁" },
    { id: "4", name: "Invoicing", description: "Manage your Invoices", icon: "📄" },
    { id: "5", name: "Bookings", description: "Manage your Bookings", icon: "📅" },
  ]

  const AppsDropDown = () => {
    return (
      <div className="absolute top-full mt-6 right-0 bg-white rounded-lg shadow-nav w-80 z-50">
        <div className="p-4">
          <div className="space-y-3">
            {appsMenu.map((app) => (
              <div
                key={app.id}
                className="group flex items-center gap-3 p-3 hover:border rounded-lg cursor-pointer transition-colors"
              >
                <div className="text-2xl">{app.icon}</div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{app.name}</p>
                  <p className="text-sm text-gray-600">{app.description}</p>
                </div>
                <ChevronRight size={16} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const ProfileDropDown = () => {
    return (
      <div className="absolute top-full mt-6 right-0 bg-white rounded-lg shadow-nav w-64 z-50">
        <div className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gray-800 text-white rounded-full flex items-center justify-center font-bold">
              {`${userData?.first_name[0]} ${userData?.last_name[0]}`}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{`${userData?.first_name} ${userData?.last_name}`}</p>
              <p className="text-sm text-gray-600">{`${userData?.email}`}</p>
            </div>
          </div>
        </div>

        <div>
          <button className="w-full px-4 py-4 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
            <Settings size={18} />
            <span>Settings</span>
          </button>
          <button className="w-full px-4 py-4 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
            <ShoppingBag size={18} />
            <span>Purchase History</span>
          </button>
          <button className="w-full px-4 py-4 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
            <Share2 size={18} />
            <span>Refer and Earn</span>
          </button>
          <button className="w-full px-4 py-4 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
            <span>🔗</span>
            <span>Integrations</span>
          </button>
          <button className="w-full px-4 py-4 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
            <Bug size={18} />
            <span>Report Bug</span>
          </button>
          <button className="w-full px-4 py-4 text-left text-gray-700 hover:bg-gray-50 flex items-center gap-3 transition-colors">
            <Users size={18} />
            <span>Switch Account</span>
          </button>
          <button className="w-full px-4 py-4 text-left text-gray-600 hover:bg-gray-50 flex items-center gap-3 transition-colors">
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>  
    )
  }

  const toggleNav = (tabName: string, value:boolean) => {
    setAppsOpen(false);
    setProfileOpen(false);

    switch (tabName) {
      case "Apps":
        setAppsOpen(value);
        break;
      case "Profile":
        setProfileOpen(value);
        break;
    
      default:
        break;
    };
  }

  return (
    <nav className="bg-white border-2 border-white px-8 py-4 rounded-[100px] shadow-nav mt-4 mx-4">
      <div className="flex items-center justify-between">
        <div className="text-2xl font-bold">
            <img src={logo} alt="Logo" />
        </div>
        <div className="flex items-center gap-8">
          <div className="flex items-center text-gray-400 gap-1 font-semibold">
            {tabs.map((tab) => (
              <div key={tab.name} className="relative">
                <button
                  onClick={() => (setActiveTab(tab.name), toggleNav(tab.name, !appsOpen) )}
                  className={`flex items-center gap-1 px-4 py-2 rounded-full hover:bg-[#EFF1F6] transition-colors duration-150
                    ${activeTab === tab.name 
                      ? "bg-black text-white hover:bg-black" 
                      : ""} ${tab.name === "Revenue" ? "bg-black text-white hover:bg-black" : ""}`}
                >
                  <span>
                    <img src={activeTab === tab.name ? tab.activeIcon : tab.icon} alt={tab.name} />
                  </span>
                  {tab.name}
                  {tab.name === "Apps" && appsOpen && (
                    <div className="flex items-center gap-1 ml-2 border-l pl-2">
                      <span>Link in Bio</span>
                      <ChevronDown size={16} className={`transition-transform ${appsOpen ? "rotate-0" : "rotate-180"}`} />
                    </div>
                    ) }
                </button>
                {appsOpen && tab.name === "Apps" && <AppsDropDown /> }
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center text-gray-400">
          <div><img src={bell} alt="Bell" /></div>
          <div><img src={comment} alt="Comment" /></div>
          <div className="relative">
            <div className="flex items-center gap-4 ml-2 p-1 bg-[#EFF1F6] rounded-[100px] cursor-pointer" onClick={() => toggleNav('Profile', !profileOpen)}>
              <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-sm font-bold">OJ</div>
              <Menu size={20} className="cursor-pointer pr-1" />
            </div>
            {profileOpen && <ProfileDropDown /> }
          </div>
        </div>
      </div>
    </nav>
  )
}

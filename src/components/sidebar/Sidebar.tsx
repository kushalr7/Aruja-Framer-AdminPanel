import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { IoIosPersonAdd, IoMdDocument } from "react-icons/io";
import { HiHome, HiUserGroup, HiCurrencyRupee } from "react-icons/hi";
import { FaTruck, FaWarehouse, FaRegAddressCard, FaBus, FaBox, FaThList, FaSitemap, FaProductHunt } from "react-icons/fa";
import { HiMiniArrowPathRoundedSquare } from "react-icons/hi2";
import { MdEmojiTransportation } from "react-icons/md";
import { ChevronsLeftRightEllipsis } from "lucide-react";

type SidebarProps = {
  isCollapsed: boolean;
};

type MenuItem = {
  icon: React.ReactNode;
  name: string;
  path: string;
  children?: SubMenuItem[];
};

type SubMenuItem = {
  icon: React.ReactNode;
  name: string;
  path: string;
};

const Sidebar: React.FC<SidebarProps> = ({ isCollapsed }) => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const currentMenu = menu.find((item) =>
      item.children?.some((child) => location.pathname === child.path)
    );
    if (currentMenu) {
      setOpenMenu(currentMenu.name);
    } else {
      setOpenMenu(null); // agar koi submenu match nahi ho raha
    }
  }, [location.pathname]);

  const menu: MenuItem[] = [
    // {
    //   icon: <HiHome />,
    //   name: "Home",
    //   path: "/",
    // },

    {
      icon: <HiUserGroup />,
      name: "Users",
      path: "#",
      children: [
        {
          icon: <FaRegAddressCard />,
          name: "Add User",
          path: "/admin/user/register",
        },
        {
          icon: <FaRegAddressCard />,
          name: "User List",
          path: "/admin/users/list",
        },
      ],
    },

    {
      icon: <FaBus />,
      name: "Vehicle",
      path: "#",
      children: [
        {
          icon: <FaRegAddressCard />,
          name: "Add Vehicle",
          path: "/admin/vehicle/add",
        },
        {
          icon: <FaRegAddressCard />,
          name: "Vehicle List",
          path: "/admin/vehicles/list",
        },
      ],
    },
    {
      icon: <FaBox/>,
      name: "Brand",
      path: "#",
      children: [
        {
          icon: <FaRegAddressCard />,
          name: "Add Brand", 
          path: "/admin/brand/add",
        },
        {
          icon: <FaRegAddressCard />,
          name: "Brand List",
          path: "/admin/brand/list",
        },
      ],
    },
    {
      icon: <FaSitemap/>,
      name: "Category",
      path: "#",
      children: [
        {
          icon: <FaRegAddressCard />,
          name: "Add Category", 
          path: "/admin/category/add",
        },
        {
          icon: <FaRegAddressCard />,
          name: "Category List",
          path: "/admin/category/list",
        },
      ],
    },
    {
      icon: <FaThList/>,
      name: "Sub Category",
      path: "#",
      children: [
        {
          icon: <FaRegAddressCard />,
          name: "Add Sub Category", 
          path: "/admin/subcategory/add",
        },
        {
          icon: <FaRegAddressCard />,
          name: "Sub Category List",
          path: "/admin/subcategory/list",
        },
      ],
    },
    {
      icon: <FaProductHunt/>,
      name: "Product",
      path: "#",
      children: [
        {
          icon: <FaRegAddressCard />,
          name: "Add Product", 
          path: "/admin/product/add",
        },
        {
          icon: <FaRegAddressCard />,
          name: "Product List",
          path: "/admin/product/list",
        },
      ],
    },
  ];

  return (
    <aside
      className={`h-screen bg-white dark:bg-zinc-800 text-gray-900 dark:text-white transition-[width] duration-300 ease-in-out ${
        isCollapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Sidebar Title */}
      <div className="flex items-center justify-center h-14 mt-1 border-b border-white dark:border-zinc-800 px-2">
        <div className="flex items-center gap-2">
          <h2
            className={`text-lg font-bold text-primary transition-all origin-left duration-300 ${
              isCollapsed
                ? "opacity-0 scale-95 w-0 overflow-hidden"
                : "opacity-100 scale-100 w-auto"
            }`}
          >
            📊 Dashboard
          </h2>
          {isCollapsed && <span className="text-xl">📊</span>}
        </div>
      </div>

      <nav className="flex flex-col gap-2 py-2">
        {menu.map((item, index) => {
          const hasChildren = item.children && item.children.length > 0;
          const isOpen = openMenu === item.name;

          const isActive = location.pathname === item.path;
          const isChildActive = item.children?.some((sub) =>
            location.pathname.startsWith(sub.path)
          );
          const toggleMenu = () => {
            setOpenMenu(openMenu === item.name ? null : item.name);
          };

          return (
            <div key={index}>
              <div
                onClick={hasChildren ? toggleMenu : undefined}
                className={`flex items-center gap-4 px-4 h-8 text-sm font-medium cursor-pointer transition-colors ${
                  location.pathname.startsWith(item.path) ||
                  item.children?.some((sub) => location.pathname === sub.path)
                    ? "bg-gray-100 text-primary dark:bg-gray-800 dark:text-white"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {!isCollapsed && (
                  <span className="transition-all duration-300 origin-left whitespace-nowrap overflow-hidden">
                    {item.name}
                  </span>
                )}
              </div>

              {/* Submenu */}
              {!isCollapsed && hasChildren && (
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <div className="ml-10 flex flex-col gap-1 py-2">
                    {item.children.map((sub, subIndex) => {
                      const isSubActive = location.pathname === sub.path;
                      return (
                        <Link
                          to={sub.path}
                          key={subIndex}
                          className={`flex items-center gap-2 px-2 py-1 text-sm rounded-md transition-colors ${
                            isSubActive
                              ? "bg-gray-100 text-primary dark:bg-gray-700 dark:text-white"
                              : "text-gray-600 dark:text-gray-400 hover:text-primary"
                          }`}
                        >
                          {sub.icon}
                          <span>{sub.name}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;

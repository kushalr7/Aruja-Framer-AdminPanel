import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { FiUser, FiSettings, FiLogOut } from "react-icons/fi";
import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import ThemeToggle from "../ThemeToggle";
import NotificationBell from "../common/NotificationBell";
import { logout } from "../../store/slices/authSlice";
import type { AppDispatch } from "../../store/index";
import { Link } from "react-router-dom"; // Add this import
import { getAppName } from "../../utils/envUtils";

interface HeaderProps {
  onToggleSidebar: () => void;
  isCollapsed: boolean;
  user?: {
    name: string;
    role: string;
  } | null;
}

const Header: React.FC<HeaderProps> = ({
  onToggleSidebar,
  isCollapsed,
  user,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-2 md:px-6 py-2 dark:border-gray-700 bg-white dark:bg-zinc-800 shadow-sm">
      {/* Left: Sidebar Toggle + Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onToggleSidebar}
          className="text-primary dark:text-primary-light text-xl"
        >
          {isCollapsed ? <FaArrowRight /> : <FaArrowLeft />}
        </button>
        <Link to="/">
          <h1 className="text-2xl font-bold text-gray-600 dark:text-white">
            {getAppName()}
          </h1>
        </Link>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-200 relative">
        <NotificationBell />
        <ThemeToggle />

        {user && (
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-1 rounded-md hover:bg-gray-100 dark:hover:bg-zinc-700 transition"
            >
              <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center font-semibold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs text-gray-400 dark:text-gray-300">
                  Welcome
                </div>
                <div className="font-semibold capitalize">{user.name}</div>
              </div>
              <MdOutlineKeyboardArrowDown className="text-lg" />
            </button>

            {/* Dropdown */}

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white dark:bg-zinc-700 border dark:border-zinc-600 rounded-md shadow-lg z-50">
                <Link
                  to="/admin/profile"
                  className="w-full px-4 py-2 flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-zinc-600 text-left"
                >
                  <FiUser /> Profile
                </Link>

                <Link
                  to="/admin/settings"
                  className="w-full px-4 py-2 flex items-center gap-2 hover:bg-gray-100 dark:hover:bg-zinc-600 text-left"
                >
                  <FiSettings /> Settings
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 flex items-center gap-2 hover:bg-red-100 dark:hover:bg-red-600 text-left text-red-600 dark:text-red-400"
                >
                  <FiLogOut /> Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

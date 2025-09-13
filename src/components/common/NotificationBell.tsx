// src/components/NotificationBell.tsx
import { useState, useRef, useEffect } from "react";
import { FaBell } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const dummyNotifications = [
  { id: 1, message: "New trip assigned." },
  { id: 2, message: "Driver uploaded invoice." },
  { id: 3, message: "Fuel expense updated." },
  { id: 4, message: "Vehicle added to fleet." },
  { id: 5, message: "Expense approved." },
];

const NotificationBell: React.FC = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    if (showDropdown) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showDropdown]);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setShowDropdown((prev) => !prev)}
        className="relative text-xl text-primary dark:text-primary-light"
      >
        <FaBell className="animate-bounce" />
        {dummyNotifications.length > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
            {dummyNotifications.length}
          </span>
        )}
      </button>

      <AnimatePresence>
        {showDropdown && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute right-0 mt-2 w-72 bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-600 rounded-md shadow-lg z-50"
          >
            <div className="p-3 border-b dark:border-zinc-600 font-semibold text-sm text-gray-800 dark:text-gray-100">
              Notifications
            </div>

            <div className="max-h-60 overflow-y-auto custom-scrollbar">
              {dummyNotifications.length > 0 ? (
                dummyNotifications.map((note) => (
                  <div
                    key={note.id}
                    className="px-4 py-2 text-sm text-gray-800 dark:text-gray-100 hover:bg-gray-100 dark:hover:bg-zinc-700 cursor-pointer"
                  >
                    {note.message}
                  </div>
                ))
              ) : (
                <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                  No notifications
                </div>
              )}
            </div>

            <div className="p-2 border-t dark:border-zinc-600 text-right text-xs text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">
              View all
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;

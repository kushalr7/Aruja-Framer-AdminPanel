import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex justify-center sm:justify-end items-center gap-1 sm:gap-2 mt-6">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1 text-sm rounded-md shadow-sm transition disabled:opacity-50 disabled:cursor-default
                   bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 
                   hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-3 py-1 text-sm rounded-md shadow-sm transition
            ${
              currentPage === page
                ? "bg-blue-600 text-white dark:bg-blue-500"
                : "bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
            }`}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1 text-sm rounded-md shadow-sm transition disabled:opacity-50 disabled:cursor-default
                   bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 
                   hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        Next
      </button>
    </div>
  );
}

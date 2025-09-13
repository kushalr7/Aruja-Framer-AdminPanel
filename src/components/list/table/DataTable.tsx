import React from "react";

export type Column<T> = {
  header: string;
  accessor: keyof T | string;
  cell?: (value: any, row: T) => React.ReactNode;
  // Optional: Add className to customize column styles
  className?: string;
};

type Props<T> = {
  columns: Column<T>[];
  data: T[];
};

export default function DataTable<T>({ columns, data }: Props<T>) {
  return (
    <table className="w-full border border-gray-300 dark:border-gray-700 text-sm">
      <thead>
        <tr className="bg-gray-100 dark:bg-gray-800">
          {columns.map((col, idx) => (
            <th
              key={idx}
              className={`px-3 py-2 border text-center ${col.className ?? ""}`}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, rowIndex) => (
          <tr key={rowIndex} className="hover:bg-gray-50 dark:hover:bg-gray-800">
            {columns.map((col, colIndex) => {
              const value =
                typeof col.accessor === "string"
                  ? (row as any)[col.accessor]
                  : row[col.accessor];
              return (
                <td
                  key={colIndex}
                  className={`px-3 py-2 border text-center ${col.className ?? ""}`}
                >
                  {col.cell ? col.cell(value, row) : value}
                </td>
              );
            })}
        </tr>
        ))}
      </tbody>
    </table>
  );
}
// features/admin/UserList.tsx
import { useEffect, useState } from 'react';
import { getAllUsers } from '../auth/api';

export default function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    (async () => {
      const data = await getAllUsers();
      console.log('Fetched users:', data);
      if (data) setUsers(data);
    })();
  }, []);

 return (
  <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-xl shadow p-4 text-dark dark:text-light">
    <h2 className="text-lg font-bold mb-3">All Registered Users</h2>
    <table className="w-full border border-gray-300 dark:border-gray-700 text-sm">
      <thead>
        <tr className="bg-gray-100 dark:bg-gray-800">
          <th className="px-3 py-2 border border-gray-300 dark:border-gray-700">ID</th>
          <th className="px-3 py-2 border border-gray-300 dark:border-gray-700">Name</th>
          <th className="px-3 py-2 border border-gray-300 dark:border-gray-700">Email</th>
          <th className="px-3 py-2 border border-gray-300 dark:border-gray-700">Role</th>
          <th className="px-3 py-2 border border-gray-300 dark:border-gray-700">Created At</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user: any) => (
          <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
            <td className="px-3 py-2 border border-gray-300 dark:border-gray-700">{user.id}</td>
            <td className="px-3 py-2 border border-gray-300 dark:border-gray-700">{user.name}</td>
            <td className="px-3 py-2 border border-gray-300 dark:border-gray-700">{user.email}</td>
            <td className="px-3 py-2 border border-gray-300 dark:border-gray-700">{user.role}</td>
            <td className="px-3 py-2 border border-gray-300 dark:border-gray-700">
              {new Date(user.createdAt).toLocaleDateString()}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);
}
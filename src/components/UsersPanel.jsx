import React from "react";
import { Users } from "lucide-react";

const UsersPanel = ({ users, myUserId, operations }) => (
  <div className="w-64 bg-white shadow-lg p-6">
    <div className="flex items-center space-x-2 mb-6">
      <Users size={20} className="text-gray-600" />
      <h2 className="text-lg font-semibold text-gray-800">Active Users</h2>
      <span className="ml-auto bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">
        {users.length}
      </span>
    </div>
    <div className="space-y-3">
      {users.map(user => (
        <div key={user.id} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
          <div className="w-4 h-4 rounded-full shadow-sm" style={{ backgroundColor: user.color }} />
          <span className="text-sm font-medium text-gray-700">{user.name}</span>
          {user.id === myUserId && (
            <span className="ml-auto text-xs text-blue-600 font-semibold">(You)</span>
          )}
        </div>
      ))}
    </div>
    <div className="mt-8 p-4 bg-blue-50 rounded-lg">
      <div className="text-xs font-semibold text-blue-900 mb-2">Instructions</div>
      <ul className="text-xs text-blue-700 space-y-1">
        <li>• Draw with mouse/touch</li>
        <li>• Use tools in left panel</li>
        <li>• Changes sync in real-time</li>
        <li>• Undo/Redo affects all users</li>
      </ul>
    </div>
    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
      <div className="text-xs text-gray-500">Operations: {operations.length}</div>
      <div className="text-xs text-gray-500">Network: <span className="text-green-600 font-semibold">Connected</span></div>
    </div>
  </div>
);

export default UsersPanel;

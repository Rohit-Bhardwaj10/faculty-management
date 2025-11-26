import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    facultyCount: 0,
    courseCount: 0,
    pendingLeaves: 0,
    departmentCount: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (user?.role === 'admin') {
          const [users, courses, leaves, departments] = await Promise.all([
            api.get('/users'),
            api.get('/courses'),
            api.get('/leaves?status=pending'),
            api.get('/departments'),
          ]);
          setStats({
            facultyCount: users.data.filter((u) => u.role === 'faculty').length,
            courseCount: courses.data.length,
            pendingLeaves: leaves.data.length,
            departmentCount: departments.data.length,
          });
        }
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };
    fetchStats();
  }, [user]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="mb-4">
        <p className="text-lg">Welcome, {user?.name}!</p>
        <p className="text-gray-600">Role: {user?.role}</p>
      </div>

      {user?.role === 'admin' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Faculty</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.facultyCount}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Departments</h3>
            <p className="text-3xl font-bold text-green-600">{stats.departmentCount}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Courses</h3>
            <p className="text-3xl font-bold text-purple-600">{stats.courseCount}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-semibold text-gray-700">Pending Leaves</h3>
            <p className="text-3xl font-bold text-orange-600">{stats.pendingLeaves}</p>
          </div>
        </div>
      )}

      {user?.role === 'faculty' && (
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a
              href="/timetable"
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <h3 className="font-semibold">View Timetable</h3>
              <p className="text-sm text-gray-600">Check your class schedule</p>
            </a>
            <a
              href="/attendance"
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <h3 className="font-semibold">Mark Attendance</h3>
              <p className="text-sm text-gray-600">Record your class attendance</p>
            </a>
            <a
              href="/leaves"
              className="p-4 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              <h3 className="font-semibold">Apply for Leave</h3>
              <p className="text-sm text-gray-600">Submit a leave request</p>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;


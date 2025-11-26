import { useEffect, useState } from 'react';
import api from '../services/api';
import Papa from 'papaparse';

const Reports = () => {
  const [loading, setLoading] = useState(false);

  const exportFaculty = async () => {
    setLoading(true);
    try {
      const response = await api.get('/users');
      const faculty = response.data.filter((u) => u.role === 'faculty' || u.role === 'head');
      const csv = Papa.unparse(
        faculty.map((user) => ({
          Name: user.name,
          Email: user.email,
          Role: user.role,
          Department: user.department?.name || 'N/A',
          Designation: user.designation || 'N/A',
          Phone: user.phone || 'N/A',
        }))
      );
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `faculty_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('Failed to export faculty data');
    } finally {
      setLoading(false);
    }
  };

  const exportAttendance = async () => {
    setLoading(true);
    try {
      const response = await api.get('/attendance');
      const csv = Papa.unparse(
        response.data.map((record) => ({
          Date: new Date(record.date).toLocaleDateString(),
          Faculty: record.faculty?.name || 'N/A',
          Course: record.course?.title || 'N/A',
          CourseCode: record.course?.code || 'N/A',
          Status: record.present ? 'Present' : 'Absent',
          Notes: record.notes || '',
        }))
      );
      const blob = new Blob([csv], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `attendance_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert('Failed to export attendance data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Reports & Exports</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Faculty List</h2>
          <p className="text-gray-600 mb-4">Export all faculty members to CSV</p>
          <button
            onClick={exportFaculty}
            disabled={loading}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Exporting...' : 'Export Faculty CSV'}
          </button>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Attendance Records</h2>
          <p className="text-gray-600 mb-4">Export attendance data to CSV</p>
          <button
            onClick={exportAttendance}
            disabled={loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:opacity-50"
          >
            {loading ? 'Exporting...' : 'Export Attendance CSV'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;


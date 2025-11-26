import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Attendance = () => {
  const { user } = useAuth();
  const [slots, setSlots] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [user, selectedDate]);

  const fetchData = async () => {
    try {
      const [slotsRes, attendanceRes] = await Promise.all([
        api.get('/slots', { params: { faculty: user?.id } }),
        api.get('/attendance', {
          params: { faculty: user?.id, date: selectedDate },
        }),
      ]);
      setSlots(slotsRes.data);
      setAttendance(attendanceRes.data);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAttendance = async (slotId, present) => {
    try {
      const slot = slots.find((s) => s._id === slotId);
      if (!slot) return;

      const existing = attendance.find(
        (a) => a.slot?._id === slotId && new Date(a.date).toISOString().split('T')[0] === selectedDate
      );

      if (existing) {
        await api.put(`/attendance/${existing._id}`, { present });
      } else {
        await api.post('/attendance', {
          slot: slotId,
          course: slot.course?._id,
          faculty: user?.id,
          date: selectedDate,
          present,
        });
      }
      fetchData();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to mark attendance');
    }
  };

  const getAttendanceStatus = (slotId) => {
    const record = attendance.find(
      (a) => a.slot?._id === slotId && new Date(a.date).toISOString().split('T')[0] === selectedDate
    );
    return record ? record.present : null;
  };


  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Attendance</h1>
        <div>
          <label className="block text-sm font-medium mb-1">Date</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-3 py-2 border rounded"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Day</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {slots.map((slot) => {
              const status = getAttendanceStatus(slot._id);
              return (
                <tr key={slot._id}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {slot.course?.code} - {slot.course?.title}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{slot.day}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {slot.startTime} - {slot.endTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">{slot.room || '-'}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {status === true && (
                      <span className="text-green-600 font-semibold">Present</span>
                    )}
                    {status === false && (
                      <span className="text-red-600 font-semibold">Absent</span>
                    )}
                    {status === null && <span className="text-gray-400">Not Marked</span>}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex gap-2">
                      <button
                        onClick={() => markAttendance(slot._id, true)}
                        className={`px-3 py-1 rounded text-sm ${
                          status === true
                            ? 'bg-green-600 text-white'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => markAttendance(slot._id, false)}
                        className={`px-3 py-1 rounded text-sm ${
                          status === false
                            ? 'bg-red-600 text-white'
                            : 'bg-red-100 text-red-700 hover:bg-red-200'
                        }`}
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {slots.length === 0 && (
          <div className="p-8 text-center text-gray-500">No slots assigned</div>
        )}
      </div>
    </div>
  );
};

export default Attendance;


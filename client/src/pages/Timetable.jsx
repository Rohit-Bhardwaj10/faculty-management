import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Timetable = () => {
  const { user } = useAuth();
  const [slots, setSlots] = useState([]);
  const [courses, setCourses] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({
    course: '',
    faculty: user?.role === 'admin' ? '' : user?.id,
    day: 'Mon',
    startTime: '',
    endTime: '',
    room: '',
  });

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  useEffect(() => {
    fetchData();
  }, [user]);

  const fetchData = async () => {
    try {
      const params = user?.role === 'admin' ? {} : { faculty: user?.id };
      const [slotsRes, coursesRes, usersRes] = await Promise.all([
        api.get('/slots', { params }),
        api.get('/courses'),
        user?.role === 'admin' ? api.get('/users') : Promise.resolve({ data: [] }),
      ]);
      setSlots(slotsRes.data || []);
      setCourses(coursesRes.data || []);
      setFaculty((usersRes.data || []).filter((u) => u.role === 'faculty' || u.role === 'head'));
    } catch (error) {
      console.error('Failed to fetch data:', error);
      alert(error.response?.data?.message || 'Failed to load timetable data');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.course) {
      alert('Please select a course');
      return;
    }
    if (!formData.faculty) {
      alert('Please select a faculty member');
      return;
    }
    if (!formData.startTime || !formData.endTime) {
      alert('Please enter both start and end times');
      return;
    }
    
    try {
      if (editing) {
        await api.put(`/slots/${editing}`, formData);
      } else {
        await api.post('/slots', formData);
      }
      setShowModal(false);
      setEditing(null);
      setFormData({
        course: '',
        faculty: user?.role === 'admin' ? '' : user?.id,
        day: 'Mon',
        startTime: '',
        endTime: '',
        room: '',
      });
      await fetchData();
    } catch (error) {
      console.error('Slot operation error:', error);
      alert(error.response?.data?.message || error.message || 'Operation failed. Please check console for details.');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this slot?')) return;
    try {
      await api.delete(`/slots/${id}`);
      fetchData();
    } catch (error) {
      alert('Failed to delete');
    }
  };

  const getSlotsByDay = (day) => {
    return slots.filter((slot) => slot.day === day).sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  if (loading) return <div className="p-8">Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Timetable</h1>
        {user?.role === 'admin' && (
          <button
            onClick={() => {
              setEditing(null);
              setFormData({
                course: '',
                faculty: '',
                day: 'Mon',
                startTime: '',
                endTime: '',
                room: '',
              });
              setShowModal(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add Slot
          </button>
        )}
      </div>

      {slots.length === 0 && !loading && (
        <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
          No timetable slots found. {user?.role === 'admin' && 'Click "Add Slot" to create one.'}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {days.map((day) => (
          <div key={day} className="bg-white rounded-lg shadow p-4">
            <h3 className="font-bold text-lg mb-3 text-center">{day}</h3>
            <div className="space-y-2">
              {getSlotsByDay(day).length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-2">No classes</p>
              ) : (
                getSlotsByDay(day).map((slot) => (
                <div
                  key={slot._id}
                  className="bg-blue-50 p-2 rounded text-sm border border-blue-200"
                >
                  <p className="font-semibold">{slot.course?.title || 'N/A'}</p>
                  <p className="text-xs text-gray-600">
                    {slot.startTime} - {slot.endTime}
                  </p>
                  <p className="text-xs text-gray-600">Room: {slot.room || 'N/A'}</p>
                  {user?.role === 'admin' && (
                    <div className="mt-2 flex gap-2">
                      <button
                        onClick={() => {
                          setEditing(slot._id);
                          setFormData({
                            course: slot.course?._id || '',
                            faculty: slot.faculty?._id || '',
                            day: slot.day,
                            startTime: slot.startTime,
                            endTime: slot.endTime,
                            room: slot.room || '',
                          });
                          setShowModal(true);
                        }}
                        className="text-xs text-blue-600 hover:text-blue-800"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(slot._id)}
                        className="text-xs text-red-600 hover:text-red-800"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg w-full max-w-md">
            <h2 className="text-2xl font-bold mb-4">{editing ? 'Edit' : 'Add'} Slot</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Course</label>
                <select
                  required
                  value={formData.course}
                  onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  <option value="">Select Course</option>
                  {courses.map((course) => (
                    <option key={course._id} value={course._id}>
                      {course.code} - {course.title}
                    </option>
                  ))}
                </select>
              </div>
              {user?.role === 'admin' && (
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-1">Faculty</label>
                  <select
                    required
                    value={formData.faculty}
                    onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                    className="w-full px-3 py-2 border rounded"
                  >
                    <option value="">Select Faculty</option>
                    {faculty.map((user) => (
                      <option key={user._id} value={user._id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Day</label>
                <select
                  required
                  value={formData.day}
                  onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                >
                  {days.map((day) => (
                    <option key={day} value={day}>
                      {day}
                    </option>
                  ))}
                </select>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Start Time</label>
                <input
                  type="time"
                  required
                  value={formData.startTime}
                  onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">End Time</label>
                <input
                  type="time"
                  required
                  value={formData.endTime}
                  onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Room</label>
                <input
                  type="text"
                  value={formData.room}
                  onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  {editing ? 'Update' : 'Create'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowModal(false);
                    setEditing(null);
                  }}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Timetable;


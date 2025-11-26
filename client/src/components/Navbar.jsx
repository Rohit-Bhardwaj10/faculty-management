import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/dashboard" className="text-xl font-bold">
            Faculty Management
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm">
              {user?.name} ({user?.role})
            </span>
            {user?.role === 'admin' && (
              <>
                <Link to="/faculty" className="hover:text-blue-200">Faculty</Link>
                <Link to="/departments" className="hover:text-blue-200">Departments</Link>
                <Link to="/courses" className="hover:text-blue-200">Courses</Link>
                <Link to="/leaves" className="hover:text-blue-200">Leaves</Link>
                <Link to="/announcements" className="hover:text-blue-200">Announcements</Link>
                <Link to="/reports" className="hover:text-blue-200">Reports</Link>
              </>
            )}
            {(user?.role === 'faculty' || user?.role === 'head') && (
              <>
                <Link to="/profile" className="hover:text-blue-200">Profile</Link>
                <Link to="/timetable" className="hover:text-blue-200">Timetable</Link>
                <Link to="/attendance" className="hover:text-blue-200">Attendance</Link>
                <Link to="/leaves" className="hover:text-blue-200">Leaves</Link>
                <Link to="/announcements" className="hover:text-blue-200">Announcements</Link>
              </>
            )}
            <button
              onClick={handleLogout}
              className="bg-blue-700 hover:bg-blue-800 px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


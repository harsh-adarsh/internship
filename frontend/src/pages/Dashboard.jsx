import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import TaskItem from '../components/TaskItem';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'pending', _id: null });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (err) {
      console.error('Failed to fetch tasks', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (formData._id) {
        await api.put(`/tasks/${formData._id}`, formData);
      } else {
        await api.post('/tasks', formData);
      }
      setFormData({ title: '', description: '', status: 'pending', _id: null });
      fetchTasks();
    } catch (err) {
      alert(err.response?.data?.message || 'Error saving task');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        alert(err.response?.data?.message || 'Error deleting task');
      }
    }
  };

  const handleEdit = (task) => {
    setFormData({ ...task });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading tasks...</div>;

  const isAdmin = user?.role === 'admin';

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '10px' }}>
      <header style={{ borderBottom: '2px solid black', paddingBottom: '10px', marginBottom: '20px' }}>
        <h1 style={{ margin: '0' }}>
          {isAdmin ? 'Admin Workspace' : 'Task Dashboard'} {isAdmin && <span style={{ color: 'red', fontSize: '14px' }}>(Admin Mode)</span>}
        </h1>
        <p style={{ margin: '5px 0' }}>
          Welcome, {user?.name} <button onClick={logout} style={{ marginLeft: '20px' }}>Logout</button>
        </p>
      </header>
      
      <main>
        <div style={{ border: '2px dashed gray', padding: '15px', marginBottom: '20px', width: '400px', backgroundColor: '#eef' }}>
          <h3>{formData._id ? 'Edit Task' : (isAdmin ? 'Assign Global Task' : 'Create New Task')}</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '10px' }}>
              <label>Title:</label><br/>
              <input type="text" placeholder="Task Title" required style={{ width: '95%' }} value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Description:</label><br/>
              <textarea placeholder="Description" rows="3" style={{ width: '95%' }} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </div>
            <div style={{ marginBottom: '10px' }}>
              <label>Status:</label><br/>
              <select style={{ width: '98%' }} value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })}>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div>
              <button type="submit" style={{ backgroundColor: 'green', color: 'white', padding: '5px 10px' }}>
                {formData._id ? 'Update Task' : 'Save Task'}
              </button>
              {formData._id && (
                <button type="button" onClick={() => setFormData({ title: '', description: '', status: 'pending', _id: null })} style={{ marginLeft: '5px' }}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>
        
        <div>
          <h2>Task List</h2>
          {tasks.length === 0 ? (
            <p>No tasks found. Create one above.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {tasks.map((task) => (
                <TaskItem key={task._id} task={task} onEdit={handleEdit} onDelete={handleDelete} isAdmin={isAdmin} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;

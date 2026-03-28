const TaskItem = ({ task, onEdit, onDelete, isAdmin }) => {
  const statusColors = {
    pending: 'yellow',
    'in-progress': 'lightblue',
    completed: 'lightgreen',
  };

  return (
    <div style={{ border: '1px solid black', padding: '10px', backgroundColor: isAdmin ? '#ffe' : 'white', width: '400px' }}>
      <div style={{ paddingBottom: '5px', borderBottom: '1px dashed #ccc', marginBottom: '10px' }}>
        <h4 style={{ margin: '0' }}>{task.title}</h4>
        {isAdmin && task.user && (
          <small style={{ color: 'gray' }}>({task.user.email})</small>
        )}
      </div>
      
      <p style={{ margin: '5px 0' }}>{task.description}</p>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ backgroundColor: statusColors[task.status] || 'white', border: '1px solid gray', padding: '2px 5px', fontSize: '12px' }}>
          {task.status}
        </span>
        
        <div>
          <button onClick={() => onEdit(task)} style={{ marginRight: '5px' }}>
            Edit
          </button>
          <button onClick={() => onDelete(task._id)} style={{ color: 'red' }}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;

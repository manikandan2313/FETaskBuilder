import React from 'react';
import TaskCard from './TaskCard';

const TaskColumn = ({ title, status, tasks, onUpdate, onDelete }) => {
  const columnTasks = tasks.filter(task => task.status === status);

  const columnColors = {
    Todo: 'border-gray-300 bg-gray-50',
    InProgress: 'border-blue-300 bg-blue-50',
    Done: 'border-green-300 bg-green-50',
  };

  return (
    <div className={`flex-1 min-w-0 border-2 rounded-lg p-4 ${columnColors[status]}`}>
      <h2 className="font-bold text-lg mb-4 text-gray-800">
        {title} ({columnTasks.length})
      </h2>
      <div className="space-y-3 min-h-[200px]">
        {columnTasks.length === 0 ? (
          <div className="text-center text-gray-500 py-8">
            <p className="text-sm">No tasks in {title.toLowerCase()}</p>
          </div>
        ) : (
          columnTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onUpdate={onUpdate}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TaskColumn;

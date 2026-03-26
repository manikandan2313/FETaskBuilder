import React from 'react';
import { useTasks } from '../hooks/useTasks';
import { useActivities } from '../hooks/useActivities';
import { useToast } from '../hooks/useToast';
import TaskColumn from '../components/TaskColumn';
import CreateTaskForm from '../components/CreateTaskForm';
import ActivityTimeline from '../components/ActivityTimeline';
import Toast from '../components/Toast';
import LoadingSpinner from '../components/LoadingSpinner';

const TaskBoard = () => {
  const {
    tasks,
    loading: tasksLoading,
    error: tasksError,
    createTask,
    updateTask,
    deleteTask,
    refetch: refetchTasks,
  } = useTasks();

  const {
    activities,
    loading: activitiesLoading,
    refetch: refetchActivities,
  } = useActivities();

  const { toasts, addToast } = useToast();

  const handleCreateTask = async (taskData) => {
    try {
      await createTask(taskData);
      addToast('Task created successfully!', 'success');
      refetchActivities();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      const originalTask = tasks.find(task => task.id === id);
      await updateTask(id, updates);
      
      if (updates.status && updates.status !== originalTask.status) {
        addToast(`Task status changed to ${updates.status}`, 'success');
      } else {
        addToast('Task updated successfully!', 'success');
      }
      refetchActivities();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      await deleteTask(id);
      addToast('Task deleted successfully!', 'success');
      refetchActivities();
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  if (tasksLoading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner size="large" />
      </div>
    );
  }

  if (tasksError) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Error loading tasks</h3>
            <p className="mt-1 text-sm text-red-700">{tasksError}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Toast toasts={toasts} />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <CreateTaskForm onCreate={handleCreateTask} />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
            <TaskColumn
              title="To Do"
              status="Todo"
              tasks={tasks}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
            <TaskColumn
              title="In Progress"
              status="InProgress"
              tasks={tasks}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
            <TaskColumn
              title="Done"
              status="Done"
              tasks={tasks}
              onUpdate={handleUpdateTask}
              onDelete={handleDeleteTask}
            />
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <ActivityTimeline 
            activities={activities} 
            loading={activitiesLoading} 
          />
        </div>
      </div>
    </div>
  );
};

export default TaskBoard;

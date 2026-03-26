import { useState, useEffect } from 'react';
import { taskService } from '../services/taskService';

export const useTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await taskService.getAllTasks();
      setTasks(Array.isArray(data) ? data : []);
      setError(null);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError(err.message);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (taskData) => {
    const optimisticTask = {
      ...taskData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    
    setTasks(prev => [...prev, optimisticTask]);
    
    try {
      const newTask = await taskService.createTask(taskData);
      setTasks(prev => prev.map(task => 
        task.id === optimisticTask.id ? newTask : task
      ));
      return newTask;
    } catch (error) {
      setTasks(prev => prev.filter(task => task.id !== optimisticTask.id));
      throw error;
    }
  };

  const updateTask = async (id, updates) => {
    const originalTask = tasks.find(task => task.id === id);
    
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, ...updates } : task
    ));
    
    try {
      let updatedTask;
      
      if (Object.keys(updates).length === 1 && 'status' in updates) {
        updatedTask = await taskService.updateTaskStatus(id, updates.status);
      } else {
        updatedTask = await taskService.updateTask(id, updates);
      }
      
      setTasks(prev => prev.map(task => 
        task.id === id ? updatedTask : task
      ));
      return updatedTask;
    } catch (error) {
      setTasks(prev => prev.map(task => 
        task.id === id ? originalTask : task
      ));
      throw error;
    }
  };

  const deleteTask = async (id) => {
    const originalTasks = [...tasks];
    
    setTasks(prev => prev.filter(task => task.id !== id));
    
    try {
      await taskService.deleteTask(id);
    } catch (error) {
      setTasks(originalTasks);
      throw error;
    }
  };

  return {
    tasks,
    loading,
    error,
    createTask,
    updateTask,
    deleteTask,
    refetch: fetchTasks,
  };
};

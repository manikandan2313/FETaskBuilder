import axios from 'axios';

const API_BASE_URL = 'https://localhost:58184/api/tasks';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const taskService = {
  getAllTasks: async () => {
    try {
      const response = await api.get('');
      
      const tasksData = response.data?.data?.data || [];
      
      const statusMap = {
        0: 'Todo',
        1: 'InProgress', 
        2: 'Done'
      };
      
      const priorityMap = {
        0: 'Low',
        1: 'Medium',
        2: 'High'
      };
      
      const transformedTasks = tasksData.map(task => ({
        ...task,
        status: statusMap[task.status] || 'Todo',
        priority: priorityMap[task.priority] || 'Low'
      }));
      
      return transformedTasks;
    } catch (error) {
      console.error("API Error:", error);
      throw new Error(`Failed to fetch tasks: ${error.message}`);
    }
  },

  createTask: async (taskData) => {
    try {
      const statusMap = {
        'Todo': 0,
        'InProgress': 1, 
        'Done': 2
      };
      
      const priorityMap = {
        'Low': 0,
        'Medium': 1,
        'High': 2
      };
      
      const apiData = {
        ...taskData,
        status: statusMap[taskData.status] || 0,
        priority: priorityMap[taskData.priority] || 0
      };
      
      const response = await api.post('', apiData);
      
      const createdTask = response.data?.data?.data || response.data?.data;
      console.log("CreateTask - API Response:", response.data);
      console.log("CreateTask - Extracted Task:", createdTask);
      
      if (createdTask) {
        const reverseStatusMap = {
          0: 'Todo',
          1: 'InProgress',
          2: 'Done'
        };
        
        const reversePriorityMap = {
          0: 'Low',
          1: 'Medium',
          2: 'High'
        };
        
        console.log("CreateTask - Original status:", createdTask.status, "->", reverseStatusMap[createdTask.status]);
        console.log("CreateTask - Original priority:", createdTask.priority, "->", reversePriorityMap[createdTask.priority]);
        
        const result = {
          ...createdTask,
          status: reverseStatusMap[createdTask.status] || 'Todo',
          priority: reversePriorityMap[createdTask.priority] || 'Low'
        };
        
        console.log("CreateTask - Final Result:", result);
        return result;
      }
      
      return response.data;
    } catch (error) {
      throw new Error(`Failed to create task: ${error.message}`);
    }
  },

  updateTask: async (id, taskData) => {
    try {
      const statusMap = {
        'Todo': 0,
        'InProgress': 1, 
        'Done': 2
      };
      
      const priorityMap = {
        'Low': 0,
        'Medium': 1,
        'High': 2
      };
      
      const { status, ...otherFields } = taskData;
      const apiData = {
        ...otherFields,
        priority: priorityMap[taskData.priority] || 0
      };
      
      const response = await api.put(`/${id}`, apiData);
      
      const updatedTask = response.data?.data?.data || response.data?.data;
      if (updatedTask) {
        const reverseStatusMap = {
          0: 'Todo',
          1: 'InProgress',
          2: 'Done'
        };
        
        const reversePriorityMap = {
          0: 'Low',
          1: 'Medium',
          2: 'High'
        };
        
        return {
          ...updatedTask,
          status: reverseStatusMap[updatedTask.status] || 'Todo',
          priority: reversePriorityMap[updatedTask.priority] || 'Low'
        };
      }
      
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update task: ${error.message}`);
    }
  },

  updateTaskStatus: async (id, status) => {
    try {
      const statusMap = {
        'Todo': 0,
        'InProgress': 1, 
        'Done': 2
      };
      
      const apiData = {
        status: statusMap[status] || 0
      };
      
      const response = await api.patch(`/${id}/status`, apiData);
      
      const updatedTask = response.data?.data?.data || response.data?.data;
      console.log("UpdateTaskStatus - API Response:", response.data);
      console.log("UpdateTaskStatus - Extracted Task:", updatedTask);
      
      if (updatedTask) {
        const reverseStatusMap = {
          0: 'Todo',
          1: 'InProgress',
          2: 'Done'
        };
        
        const reversePriorityMap = {
          0: 'Low',
          1: 'Medium',
          2: 'High'
        };
        
        console.log("UpdateTaskStatus - Original status:", updatedTask.status, "->", reverseStatusMap[updatedTask.status]);
        console.log("UpdateTaskStatus - Original priority:", updatedTask.priority, "->", reversePriorityMap[updatedTask.priority]);
        
        const result = {
          ...updatedTask,
          status: reverseStatusMap[updatedTask.status] || 'Todo',
          priority: reversePriorityMap[updatedTask.priority] || 'Low'
        };
        
        console.log("UpdateTaskStatus - Final Result:", result);
        return result;
      }
      
      return response.data;
    } catch (error) {
      throw new Error(`Failed to update task status: ${error.message}`);
    }
  },

  deleteTask: async (id) => {
    try {
      await api.delete(`/${id}`);
    } catch (error) {
      throw new Error(`Failed to delete task: ${error.message}`);
    }
  },

  getTaskActivities: async () => {
    try {
      const response = await api.get('/activities');
      
      const activitiesData = response.data?.data || [];
      
      return activitiesData;
    } catch (error) {
      console.error("Activities API Error:", error);
      throw new Error(`Failed to fetch activities: ${error.message}`);
    }
  },
};

import React from 'react';

const ActivityTimeline = ({ activities, loading }) => {
  // Ensure activities is always an array
  const safeActivities = Array.isArray(activities) ? activities : [];
  
  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  const getActivityIcon = (action) => {
    switch (action) {
      case 'created':
        return '✨';
      case 'updated':
        return '✏️';
      case 'deleted':
        return '🗑️';
      case 'status_changed':
        return '🔄';
      default:
        return '📝';
    }
  };

  const getActivityColor = (action) => {
    switch (action) {
      case 'created':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'updated':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'deleted':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'status_changed':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="font-semibold text-lg mb-4">Activity Timeline</h3>
        <div className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
      <h3 className="font-semibold text-lg mb-4">Activity Timeline</h3>
      {safeActivities.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          <p className="text-sm">No activities yet</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {safeActivities.map((activity) => (
            <div
              key={activity.id}
              className={`flex items-start space-x-3 p-3 rounded-lg border ${getActivityColor(
                activity.action
              )}`}
            >
              <span className="text-lg">{getActivityIcon(activity.action)}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">
                  {activity.taskTitle ? `"${activity.taskTitle}"` : 'A task'}{' '}
                  {activity.action.replace('_', ' ')}
                  {activity.oldStatus && activity.newStatus && (
                    <span>
                      {' '}from {activity.oldStatus} to {activity.newStatus}
                    </span>
                  )}
                </p>
                <p className="text-xs opacity-75 mt-1">
                  {formatTimestamp(activity.timestamp)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ActivityTimeline;

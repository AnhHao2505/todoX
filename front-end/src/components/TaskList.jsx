import React from "react";
import TaskEmptyStates from "./TaskEmptyStates";
import TaskCard from "./TaskCard";

const TaskList = ({ filterTasks, filter, handleTaskChange }) => {
  if (!filterTasks || filterTasks.length === 0) {
    return <TaskEmptyStates filter={filter} />;
  }
  return (
    <div className="space-y-3">
      {filterTasks.map((task, index) => (
        <TaskCard
          key={task.id ?? index}
          task={task}
          index={index}
          handleTaskChange={handleTaskChange}
        />
      ))}
    </div>
  );
};

export default TaskList;

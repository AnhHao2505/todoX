import React from "react";
import { Card } from "./ui/card";
import { Circle } from "lucide-react";

const TaskEmptyStates = ({ filter }) => {
  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
      <Circle className="mx-auto size-12 text-muted-foreground" />
      <div>
        <h3 className="font-medium text-foreground">
          {filter === "active"
            ? "No active tasks found"
            : filter === "completed"
            ? "No completed tasks found"
            : "No tasks found"}
        </h3>

        <p className="text-sm text-muted-foreground">
          {filter === "all"
            ? "Add a new task to start"
            : `Change the mode to all to see tasks ${
                filter === "active" ? "completed" : "in progress"
              }`}
        </p>
      </div>
    </Card>
  );
};

export default TaskEmptyStates;

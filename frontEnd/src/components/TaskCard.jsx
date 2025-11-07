import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Trash2, CheckCircle2, Circle } from "lucide-react";

// Simple task item. Props are optional so the list can render with placeholder data.
const TaskCard = ({ task = {}, index = 0, handleTaskChanged }) => {
  const isCompleted = (task?.status || task?.completed) === "completed";

  const toggleComplete = () => {
    if (typeof handleTaskChanged === "function") {
      const next = {
        ...task,
        status: isCompleted ? "active" : "completed",
        completedAt: isCompleted ? null : new Date().toISOString(),
      };
      handleTaskChanged(next, index);
    }
  };

  const handleDelete = () => {
    if (typeof handleTaskChanged === "function") {
      handleTaskChanged({ ...task, _delete: true }, index);
    }
  };

  return (
    <Card className="flex items-center justify-between gap-3 px-4 py-3">
      <button
        className="flex items-center gap-3 text-left flex-1"
        onClick={toggleComplete}
        aria-label={isCompleted ? "Mark as active" : "Mark as completed"}
      >
        {isCompleted ? (
          <CheckCircle2 className="size-5 text-success" />
        ) : (
          <Circle className="size-5 text-muted-foreground" />
        )}
        <span
          className={
            isCompleted
              ? "line-through text-muted-foreground"
              : "text-foreground"
          }
        >
          {task?.title ?? `Task ${index + 1}`}
        </span>
      </button>

      <Button
        variant="ghost"
        size="icon"
        onClick={handleDelete}
        aria-label="Delete task"
      >
        <Trash2 className="size-4" />
      </Button>
    </Card>
  );
};

export default TaskCard;

import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, toggleTask }) {

  return (

    <div className="taskList">

      {tasks.map(task => (

        <TaskItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
        />

      ))}

    </div>

  );
}

export default TaskList;
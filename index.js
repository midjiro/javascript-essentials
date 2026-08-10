const containers = document.querySelectorAll(".container");
const tasks = document.querySelectorAll(".task");

function handleDragStart(event) {
  const { currentTarget: draggingTask } = event;
  draggingTask.classList.add("dragging");
}

function handleDragEnd(event) {
  const { currentTarget: draggingTask } = event;
  draggingTask.classList.remove("dragging");
}

function handleDragOver(event) {
  event.preventDefault();

  const draggingTask = document.querySelector(".dragging");
  const { currentTarget: container } = event;

  const afterTask = getDraggablePosition(container, event.clientY);

  if (afterTask.element) {
    container.insertBefore(draggingTask, afterTask.element);
  } else {
    container.appendChild(draggingTask);
  }
}

function getDraggablePosition(container, mouseY) {
  const draggableTasks = [
    ...container.querySelectorAll(".task:not(.dragging)"),
  ];

  const closestTask = draggableTasks.reduce(
    (closest, task) => {
      const taskBox = task.getBoundingClientRect();
      const offset = mouseY - taskBox.y - taskBox.height / 2;

      if (offset < 0 && offset > closest.closest) {
        return {
          closest: offset,
          element: task,
        };
      }

      return closest;
    },
    {
      closest: Number.NEGATIVE_INFINITY,
      element: null,
    },
  );

  return closestTask;
}

tasks.forEach((task) => {
  task.addEventListener("dragstart", handleDragStart);
  task.addEventListener("dragend", handleDragEnd);
});

containers.forEach((container) => {
  container.addEventListener("dragover", handleDragOver);
});

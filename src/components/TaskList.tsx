
import type { Task } from '../types/task.types'

interface TaskListProps {
  tasks: Task[]
  onToggle: (task: Task) => void
  onDelete: (id: string) => void
}

function TaskList({ tasks, onToggle, onDelete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl bg-white p-8 text-center shadow">
        <p className="text-slate-500">No tasks yet. Create your first task!</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="flex items-center justify-between rounded-xl bg-white p-4 shadow"
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => onToggle(task)}
              className="h-5 w-5 cursor-pointer accent-blue-600"
            />

            <span
              className={
                task.completed
                  ? 'text-slate-400 line-through'
                  : 'text-slate-800'
              }
            >
              {task.title}
            </span>
          </div>

          <button
            onClick={() => onDelete(task._id)}
            className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}

export default TaskList

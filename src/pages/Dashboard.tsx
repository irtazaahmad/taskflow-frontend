
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { useAuth } from '../contexts/useAuth'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from '../services/task.service'

import type { Task } from '../types/task.types'

function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await getTasks()
        setTasks(data)
      } catch (err) {
        console.error('Failed to load tasks:', err)
        setError('Unable to load tasks. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const handleCreateTask = async (title: string) => {
    try {
      setError('')

      const newTask = await createTask({ title })

      setTasks((prevTasks) => [newTask, ...prevTasks])
    } catch (err) {
      console.error('Failed to create task:', err)
      setError('Unable to create task. Please try again.')
      throw err
    }
  }

  const handleToggleTask = async (task: Task) => {
    try {
      setError('')

      const updatedTask = await updateTask(task._id, {
        completed: !task.completed,
      })

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item._id === updatedTask._id ? updatedTask : item,
        ),
      )
    } catch (err) {
      console.error('Failed to update task:', err)
      setError('Unable to update task. Please try again.')
    }
  }

  const handleDeleteTask = async (id: string) => {
    try {
      setError('')

      await deleteTask(id)

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id),
      )
    } catch (err) {
      console.error('Failed to delete task:', err)
      setError('Unable to delete task. Please try again.')
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Dashboard
            </h1>

            {user && (
              <p className="mt-2 text-slate-600">
                Welcome, {user.name}!
              </p>
            )}

            <p className="mt-1 text-sm text-slate-500">
              Manage all your tasks in one place.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
          >
            Logout
          </button>
        </div>

        <div className="mb-6 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-4 text-lg font-semibold text-slate-800">
            Add New Task
          </h2>

          <TaskForm onCreate={handleCreateTask} />
        </div>

        {error && (
          <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <div>
          <h2 className="mb-4 text-xl font-semibold text-slate-800">
            My Tasks ({tasks.length})
          </h2>

          {loading ? (
            <p className="text-center text-slate-500">
              Loading tasks...
            </p>
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
            />
          )}
        </div>

      </div>
    </div>
  )
}

export default Dashboard

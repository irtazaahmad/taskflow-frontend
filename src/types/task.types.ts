export interface Task {
  _id: string
  title: string
  completed: boolean
  user: string
  createdAt: string
  updatedAt: string
}

export interface CreateTaskData {
  title: string
  completed?: boolean
}

export interface UpdateTaskData {
  title?: string
  completed?: boolean
}
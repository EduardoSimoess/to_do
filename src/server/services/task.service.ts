import { taskRepository } from '@/server/repositories/task.repository'
import { TRPCError } from '@trpc/server'

export const taskService = {
  getAll: () => {
    return taskRepository.findAll()
  },

  getById: async (id: string) => {
    const task = await taskRepository.findById(id)

    if (!task) {
      throw new TRPCError({
        code: 'NOT_FOUND',
        message: `Task with id ${id} not found`,
      })
    }

    return task
  },

  create: (data: { title: string; description?: string }) => {
    return taskRepository.create(data)
  },

  update: async (id: string, data: { title?: string; description?: string }) => {
    await taskService.getById(id)

    return taskRepository.update(id, data)
  },

  delete: async (id: string) => {
    await taskService.getById(id)

    return taskRepository.delete(id)
  },
}
import { z } from 'zod'
import { router, publicProcedure } from '@/server/trpc'
import { taskService } from '@/server/services/task.service'

const uuidSchema = z.string().uuid({ message: 'Invalid UUID format' })


const createTaskSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
  description: z.string().optional(),
})

const updateTaskSchema = z.object({
  id: uuidSchema,
  title: z.string().min(1, { message: 'Title is required' }).optional(),
  description: z.string().optional(),
})

export const taskRouter = router({
  getAll: publicProcedure
    .query(() => {
      return taskService.getAll()
    }),

  getById: publicProcedure
    .input(z.object({ id: uuidSchema }))
    .query(({ input }) => {
      return taskService.getById(input.id)
    }),

  create: publicProcedure
    .input(createTaskSchema)
    .mutation(({ input }) => {
      return taskService.create(input)
    }),

  update: publicProcedure
    .input(updateTaskSchema)
    .mutation(({ input }) => {
      const { id, ...data } = input
      return taskService.update(id, data)
    }),

  delete: publicProcedure
    .input(z.object({ id: uuidSchema }))
    .mutation(({ input }) => {
      return taskService.delete(input.id)
    }),
})
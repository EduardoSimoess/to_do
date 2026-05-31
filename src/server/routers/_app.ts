import { router } from '@/server/trpc'
import { taskRouter } from './taks.route'

export const appRouter = router({
  task: taskRouter,
})

export type AppRouter = typeof appRouter
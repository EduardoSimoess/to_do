import { router } from '@/server/trpc'
import { taskRouter } from '@/server/routers/task.router'

export const appRouter = router({
  task: taskRouter,
})

export type AppRouter = typeof appRouter
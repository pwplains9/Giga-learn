import { PROGRESS_KEY } from '~/composables/useProgress'

export default defineNuxtPlugin(() => {
  const { load } = useProgress()
  if (!localStorage.getItem(PROGRESS_KEY)) return
  load()
})

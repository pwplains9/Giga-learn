import { games } from '~/data/games'

export default defineNuxtRouteMiddleware((to) => {
  const hidden = games.some(game => game.hidden && game.href === to.path)
  if (hidden) return navigateTo('/')
})

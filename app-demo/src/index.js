import VueWrapper from './VueWrapper.js'

const plugin = {
  id: 'app-demo',
  name: 'App Demo',
  category: 'applications',
  order: 100,
  routes: [
    {
      path: '/app-demo',
      name: 'app-demo',
      component: VueWrapper,
    },
  ],
  menuItems: [
    {
      label: 'App Demo',
      icon: 'apps',
      route: '/app-demo',
      order: 100,
    },
  ],
}

export default plugin

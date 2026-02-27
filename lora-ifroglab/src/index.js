import IndexPage from './pages/Index.vue'

export default {
  id: 'mfe-lora-ifroglab',
  name: 'LoRa iFrogLab',
  category: 'networks',
  order: 100,
  routes: [
    {
      path: '/lora-ifroglab',
      name: 'lora-ifroglab',
      component: IndexPage,
    },
  ],
  menuItems: [
    {
      label: 'LoRa iFrogLab',
      icon: 'cell_tower',
      route: '/lora-ifroglab',
      order: 100,
    },
  ],
}

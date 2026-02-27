<template>
  <q-card>
    <q-tabs v-model="tab" align="left">
      <q-tab name="uldata">{{ t('loraIfroglab.tabUldata') }}</q-tab>
      <q-tab name="dldata">{{ t('loraIfroglab.tabDldata') }}</q-tab>
      <q-tab name="queue">{{ t('loraIfroglab.tabQueue') }}</q-tab>
    </q-tabs>

    <q-tab-panels v-model="tab" animated>
      <UlDataPage name="uldata" />
      <DlDataPage name="dldata" />
      <QueuePage name="queue" />
    </q-tab-panels>
  </q-card>
</template>

<script>
import { defineComponent } from 'vue'
import { QCard, QTabs, QTab, QTabPanels } from 'quasar'
import { useLocale } from '../composables/useLocale.js'
import UlDataPage from './UlData.vue'
import DlDataPage from './DlData.vue'
import QueuePage from './Queue.vue'

export default defineComponent({
  name: 'IndexPage',

  components: { QCard, QTabs, QTab, QTabPanels, UlDataPage, DlDataPage, QueuePage },

  setup() {
    const { t } = useLocale()
    return { t }
  },

  data() {
    return {
      tab: 'uldata',
    }
  },
})
</script>

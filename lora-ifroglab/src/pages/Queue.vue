<template>
  <q-tab-panel name="queue">
    <q-toolbar>
      <q-input v-model="search" :label="t('loraIfroglab.nodeId')" dense />
      <q-space />
      <q-btn flat icon="refresh" round :disable="loading || !search" @click="getList">
        <q-tooltip>{{ t('buttons.refresh') }}</q-tooltip>
      </q-btn>
    </q-toolbar>

    <q-separator />

    <div class="row items-center text-weight-bold q-px-sm">
      <div class="col-xs-3 col-sm-3 col-md-3">{{ t('loraIfroglab.time') }}</div>
      <div class="col-xs-3 col-sm-3 col-md-3">{{ t('loraIfroglab.pub') }}</div>
      <div class="col-xs-2 col-sm-1 col-md-1">{{ t('loraIfroglab.nodeId') }}</div>
      <div class="col-xs-4 col-sm-5 col-md-5">{{ t('loraIfroglab.data') }}</div>
    </div>

    <q-list separator>
      <q-item v-for="(item, i) in list" :key="i">
        <div class="col-xs-3 col-sm-3 col-md-3">{{ formatDate(item.time) }}</div>
        <div class="col-xs-3 col-sm-3 col-md-3">{{ formatDate(item.pub) }}</div>
        <div class="col-xs-2 col-sm-1 col-md-1">{{ item.networkAddr }}</div>
        <div class="col-xs-4 col-sm-5 col-md-5">{{ item.data }}</div>
      </q-item>
    </q-list>
  </q-tab-panel>
</template>

<script>
import { defineComponent } from 'vue'
import { QTabPanel, QToolbar, QInput, QSpace, QBtn, QTooltip, QSeparator, QList, QItem } from 'quasar'
import { useApi } from '../composables/useApi.js'
import { useLocale } from '../composables/useLocale.js'

export default defineComponent({
  name: 'QueuePage',

  components: { QTabPanel, QToolbar, QInput, QSpace, QBtn, QTooltip, QSeparator, QList, QItem },

  setup() {
    const { base, http } = useApi()
    const { t } = useLocale()
    return { base, http, t }
  },

  data() {
    return {
      list: [],
      search: '',
      loading: false,
    }
  },

  methods: {
    formatDate(iso) {
      return iso ? new Date(iso).toLocaleString() : ''
    },

    getList() {
      if (!this.search) return
      this.loading = true
      this.http
        .get(`${this.base}/lora-ifroglab/api/v1/data/queue/${this.search}`)
        .then((resp) => {
          this.list = (resp.data.data ?? []).sort(
            (a, b) => new Date(b.pub) - new Date(a.pub),
          )
        })
        .catch((err) => {
          this.$q.notify({ type: 'negative', message: err.message || String(err) })
        })
        .finally(() => {
          this.loading = false
        })
    },
  },
})
</script>

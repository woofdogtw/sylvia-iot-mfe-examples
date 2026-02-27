<template>
  <q-tab-panel name="uldata">
    <q-toolbar>
      <q-checkbox v-model="showText" :label="t('buttons.showAsText')" />
      <q-space />
      <q-btn flat icon="refresh" round :disable="loading" @click="getList">
        <q-tooltip>{{ t('buttons.refresh') }}</q-tooltip>
      </q-btn>
    </q-toolbar>

    <q-separator />

    <div class="row items-center text-weight-bold q-px-sm">
      <div class="col-xs-3 col-sm-3 col-md-3">{{ t('loraIfroglab.time') }}</div>
      <div class="col-xs-3 col-sm-2 col-md-2">{{ t('loraIfroglab.nodeId') }}</div>
      <div class="col-xs-5 col-sm-6 col-md-6">{{ t('loraIfroglab.data') }}</div>
      <div class="col-xs-1 col-sm-1 col-md-1">{{ t('loraIfroglab.rssi') }}</div>
    </div>

    <q-list separator>
      <q-item v-for="(item, i) in list" :key="i">
        <div class="col-xs-3 col-sm-3 col-md-3">{{ formatDate(item.time) }}</div>
        <div class="col-xs-3 col-sm-2 col-md-2">{{ item.networkAddr }}</div>
        <div class="col-xs-5 col-sm-6 col-md-6" style="font-family: monospace">
          {{ showText ? hexToText(item.data) : item.data }}
        </div>
        <div class="col-xs-1 col-sm-1 col-md-1">{{ item.extension?.rssi }}</div>
      </q-item>
    </q-list>
  </q-tab-panel>
</template>

<script>
import { defineComponent } from 'vue'
import { QTabPanel, QToolbar, QSpace, QBtn, QTooltip, QSeparator, QList, QItem, QCheckbox } from 'quasar'
import { useApi } from '../composables/useApi.js'
import { useLocale } from '../composables/useLocale.js'
import { hexToText } from '../utils/hex.js'

export default defineComponent({
  name: 'UlDataPage',

  components: { QTabPanel, QToolbar, QSpace, QBtn, QTooltip, QSeparator, QList, QItem, QCheckbox },

  setup() {
    const { base, http } = useApi()
    const { t } = useLocale()
    return { base, http, t, hexToText }
  },

  data() {
    return {
      list: [],
      loading: false,
      showText: false,
    }
  },

  created() {
    this.getList()
  },

  methods: {
    formatDate(iso) {
      return iso ? new Date(iso).toLocaleString() : ''
    },

    getList() {
      this.loading = true
      this.http
        .get(`${this.base}/lora-ifroglab/api/v1/data/uldata`)
        .then((resp) => {
          this.list = (resp.data.data ?? []).sort(
            (a, b) => new Date(b.time) - new Date(a.time),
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

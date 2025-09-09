// stores/history.js
import { defineStore } from 'pinia'

export const useHistoryStore = defineStore('history', {
  state: () => ({
    items: [] // 履歴データの配列
  }),
  actions: {
    addItem(item) {
      this.items.push({
        ...item,
        id: Date.now()
      })
    },
    clear() {
      this.items = []
    }
  }
})

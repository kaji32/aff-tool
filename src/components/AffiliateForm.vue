<template>
  <v-container class="pa-6" style="max-width: 1000px;">
    <h2 class="text-h5 mb-4">アフィリエイト情報入力</h2>

    <!-- 入力フォーム -->
    <v-row dense>
      <v-col cols="12" sm="6">
        <v-text-field v-model="book.title" label="書籍名" outlined dense />
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field v-model="book.author" label="著者名（任意）" outlined dense />
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field v-model="book.publisher" label="出版社（任意）" outlined dense />
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field v-model="book.imageUrl" label="画像URL（任意）" outlined dense />
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field v-model="book.amazonUrl" label="Amazonリンク" outlined dense />
      </v-col>
      <v-col cols="12" sm="6">
        <v-text-field v-model="book.rakutenUrl" label="楽天リンク" outlined dense />
      </v-col>
    </v-row>

    <v-alert v-if="!isValidInput" type="warning" variant="tonal" class="mt-2">
      Amazon または 楽天 のリンクのどちらかは必須です。
    </v-alert>

<div class="mt-4 d-flex gap-2 justify-start">
  <v-btn color="primary" @click="generate">
    HTMLコードを生成
  </v-btn>
  <v-btn color="grey" variant="outlined" @click="resetForm">
    リセット
  </v-btn>
</div>

    <!-- プレビュー & コード（横並び） -->
    <v-row class="mt-6" dense v-if="generatedHtml && isValidInput">
      <v-col cols="12" md="6">
        <h3 class="text-h6 mb-2">プレビュー</h3>
        <div v-html="generatedHtml"></div>
      </v-col>

      <v-col cols="12" md="6">
        <div class="d-flex align-center justify-space-between mb-2">
          <h3 class="text-h6">コピー用コード</h3>
          <v-btn size="small" color="secondary" variant="flat" @click="copyHtml">
            <v-icon icon="mdi-content-copy" start></v-icon> コードをコピー
          </v-btn>
        </div>
        <v-textarea v-model="generatedHtml" readonly auto-grow rows="16" outlined />
      </v-col>
    </v-row>

    <!-- コピー結果 -->
    <v-snackbar v-model="snackbar.show" :timeout="2000">
      {{ snackbar.message }}
    </v-snackbar>
  </v-container>
</template>

<script>
import { useHistoryStore } from '@/stores/history'

export default {
  name: 'AffiliateTool',
  data() {
    return {
      book: {
        title: '',
        author: '',
        publisher: '',
        imageUrl: '',
        amazonUrl: '',
        rakutenUrl: ''
      },
      generatedHtml: '',
      snackbar: { show: false, message: '' }
    }
  },
  computed: {
    isValidInput() {
      return this.book.amazonUrl.trim() !== '' || this.book.rakutenUrl.trim() !== ''
    }
  },
  methods: {
    escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
    },
    generate() {
      if (!this.isValidInput) {
        this.generatedHtml = ''
        return
      }

      const store = useHistoryStore()
      store.addItem({ ...this.book }) // 履歴に追加

      const title = this.escapeHtml(this.book.title)
      const author = this.escapeHtml(this.book.author)
      const publisher = this.escapeHtml(this.book.publisher)
      const imageUrl = this.escapeHtml(this.book.imageUrl)
      const amazonUrl = this.book.amazonUrl.trim()
      const rakutenUrl = this.book.rakutenUrl.trim()

      const authorHtml = author ? `<p>著者: ${author}</p>` : ''
      const publisherHtml = publisher ? `<p>出版社: ${publisher}</p>` : ''
      const imageHtml = imageUrl
        ? `
  <div class="thumb">
    <a href="${amazonUrl || rakutenUrl}" target="_blank" rel="nofollow noopener sponsored">
      <img src="${imageUrl}" alt="${title}" class="book-image"/>
    </a>
  </div>`
        : ''

      const amazonBtn = amazonUrl
        ? `<a href="${amazonUrl}" target="_blank" rel="nofollow noopener sponsored" class="buy-button amazon">Amazonで見る</a>`
        : ''
      const rakutenBtn = rakutenUrl
        ? `<a href="${rakutenUrl}" target="_blank" rel="nofollow noopener sponsored" class="buy-button rakuten">楽天で見る</a>`
        : ''

      this.generatedHtml = `
<div class="affiliate-card">
  ${imageHtml}
  <div class="info">
    <h3 class="title">${title}</h3>
    ${authorHtml}
    ${publisherHtml}
    <div class="buttons">
      ${amazonBtn}
      ${rakutenBtn}
    </div>
  </div>
</div>

<style>
.affiliate-card {
  border: 1px solid #e5e7eb;
  padding: 12px;
  display: flex;
  gap: 12px;
  max-width: 760px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 1px 2px rgba(0,0,0,.04);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Noto Sans JP", Arial, "Hiragino Kaku Gothic ProN", "Meiryo", sans-serif;
}
.affiliate-card .thumb { flex: 0 0 auto; }
.affiliate-card .book-image {
  width: 120px;
  height: auto;
  border-radius: 6px;
}
.affiliate-card .info { flex: 1; }
.affiliate-card .title { margin: 0 0 6px; font-size: 18px; line-height: 1.4; }
.affiliate-card .buttons {
  margin-top: 10px; display: flex; gap: 8px; flex-wrap: wrap;
}
.buy-button {
  display: inline-block;
  padding: 8px 12px;
  border-radius: 6px;
  text-decoration: none;
  font-size: 14px;
  color: #fff;
  box-shadow: 0 1px 1px rgba(0,0,0,.06);
}
.buy-button.amazon { background: #ff9900; }
.buy-button.rakuten { background: #bf0000; }
@media (max-width: 520px) {
  .affiliate-card { flex-direction: column; align-items: flex-start; }
  .affiliate-card .book-image { width: 160px; }
}
</style>
`.trim()
    },
    async copyHtml() {
      try {
        if (!this.generatedHtml) return
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(this.generatedHtml)
        } else {
          const ta = document.createElement('textarea')
          ta.value = this.generatedHtml
          ta.style.position = 'fixed'
          ta.style.top = '-1000px'
          document.body.appendChild(ta)
          ta.focus()
          ta.select()
          document.execCommand('copy')
          document.body.removeChild(ta)
        }
        this.snackbar.message = 'HTMLをコピーしました'
        this.snackbar.show = true
      } catch (e) {
        console.error(e)
        this.snackbar.message = 'コピーに失敗しました'
        this.snackbar.show = true
      }
    },
    resetForm() {
      this.book = {
        title: '',
        author: '',
        publisher: '',
        imageUrl: '',
        amazonUrl: '',
        rakutenUrl: ''
      }
      this.generatedHtml = ''
    }
  }
}
</script>
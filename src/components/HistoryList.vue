<template>
  <div v-if="store.items.length" class="history-container mx-auto" style="max-width: 1000px;">
    <h2>履歴</h2>

    <div
      v-for="item in store.items"
      :key="item.id"
      class="mb-4 border p-2 rounded d-flex justify-space-between align-center"
    >
      <strong>{{ item.title || '無題' }}</strong>
      <v-btn small color="primary" @click="openDialog(item)">プレビュー</v-btn>
    </div>

    <!-- ダイアログ -->
    <v-dialog v-model="dialog.show" max-width="900">
      <v-card>
        <v-card-title style="position: relative; padding: 16px;">
          プレビュー & HTML
          <!-- 右上×ボタン -->
          <v-btn
            icon
            @click="dialog.show = false"
            style="position:absolute; top:8px; right:8px; background:transparent;"
          >
            <span class="material-icons" style="color:black; font-size:24px;">close</span>
          </v-btn>
        </v-card-title>

        <v-card-text>
          <v-row>
            <!-- プレビュー -->
            <v-col cols="12" md="6">
              <h3 class="text-subtitle-1 mb-2">プレビュー</h3>
              <div v-html="generateHtml(selectedItem)"></div>
            </v-col>

            <!-- HTMLコード -->
            <v-col cols="12" md="6">
              <div class="d-flex justify-space-between align-center mb-2">
                <h3 class="text-subtitle-1">HTMLコード</h3>
                <v-btn small color="secondary" @click="copyHtml">
                  <span class="material-icons" style="font-size:18px; margin-right:4px;">content_copy</span>
                  コピー
                </v-btn>
              </div>
              <v-textarea
                v-model="generatedCode"
                readonly
                auto-grow
                rows="16"
                outlined
              />
            </v-col>
          </v-row>
        </v-card-text>
      </v-card>
    </v-dialog>

    <!-- コピー通知 -->
    <v-snackbar v-model="snackbar.show" :timeout="2000">
      {{ snackbar.message }}
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useHistoryStore } from '@/stores/history'

const store = useHistoryStore()
const dialog = ref({ show: false })
const selectedItem = ref(null)
const generatedCode = ref('')
const snackbar = ref({ show: false, message: '' })

const openDialog = (item) => {
  selectedItem.value = item
  generatedCode.value = generateHtml(item)
  dialog.value.show = true
}

const escapeHtml = (str) => String(str || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;')

const generateHtml = (book) => {
  if (!book) return ''
  const title = escapeHtml(book.title)
  const authorHtml = book.author ? `<p>著者: ${escapeHtml(book.author)}</p>` : ''
  const publisherHtml = book.publisher ? `<p>出版社: ${escapeHtml(book.publisher)}</p>` : ''
  const imageHtml = book.imageUrl
    ? `<div class="thumb">
        <a href="${book.amazonUrl || book.rakutenUrl}" target="_blank" rel="nofollow noopener sponsored">
          <img src="${escapeHtml(book.imageUrl)}" alt="${title}" class="book-image"/>
        </a>
      </div>`
    : ''
  const amazonBtn = book.amazonUrl
    ? `<a href="${book.amazonUrl}" target="_blank" rel="nofollow noopener sponsored" class="buy-button amazon">Amazonで見る</a>`
    : ''
  const rakutenBtn = book.rakutenUrl
    ? `<a href="${book.rakutenUrl}" target="_blank" rel="nofollow noopener sponsored" class="buy-button rakuten">楽天で見る</a>`
    : ''

  return `
<div class="affiliate-card">
  ${imageHtml}
  <div class="info">
    <h3 class="title">${title}</h3>
    ${authorHtml}
    ${publisherHtml}
    <div class="buttons">
      ${amazonBtn}${rakutenBtn}
    </div>
  </div>
</div>
  `.trim()
}

const copyHtml = async () => {
  try {
    if (!generatedCode.value) return
    await navigator.clipboard.writeText(generatedCode.value)
    snackbar.value.message = 'HTMLをコピーしました'
    snackbar.value.show = true
  } catch (e) {
    snackbar.value.message = 'コピーに失敗しました'
    snackbar.value.show = true
  }
}

watch(selectedItem, (newVal) => {
  generatedCode.value = generateHtml(newVal)
})
</script>

<style scoped>
.history-container {
  margin-top: 24px;
}
</style>

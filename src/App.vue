<template>
  <div>
    <h1>アフィリエイトコンポーネント生成ツール</h1>
    <AffiliateForm />
    <HistoryList />     <!-- 履歴を表示 -->
  </div>
</template>

<script>
import AffiliateForm from './components/AffiliateForm.vue'
import HistoryList from './components/HistoryList.vue'

export default {
  components: { AffiliateForm,HistoryList }
}
</script>
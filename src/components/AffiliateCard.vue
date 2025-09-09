<template>
  <div class="affiliate-card">
    <a :href="book.amazonUrl" target="_blank">
      <img :src="book.imageUrl" :alt="book.title" class="book-image"/>
    </a>
    <div class="info">
      <h3>{{ book.title }}</h3>
      <p>著者: {{ book.author }}</p>
      <p>出版社: {{ book.publisher }}</p>
      <div class="buttons">
        <a :href="book.amazonUrl" target="_blank" class="buy-button amazon">Amazonで見る</a>
        <a :href="book.rakutenUrl" target="_blank" class="buy-button rakuten">楽天で見る</a>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: { book: { type: Object, required: true } }
}
</script>

<style>
.affiliate-card {
  border: 1px solid #ddd;
  padding: 12px;
  display: flex;
  gap: 12px;
  max-width: 500px;
  background: #fff;
}

.affiliate-card .book-image {
  width: 120px;
  height: auto;
}

.affiliate-card .info {
  flex: 1;
}

.affiliate-card .buttons {
  margin-top: 8px;
  display: flex;
  gap: 8px;
}

.buy-button {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 4px;
  text-decoration: none;
  font-size: 14px;
  color: #fff;
}

.buy-button.amazon {
  background: #ff9900;
}

.buy-button.rakuten {
  background: #bf0000;
}
</style>
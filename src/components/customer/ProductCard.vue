<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  product: {
    type: Object,
    required: true,
  },
  brandName: {
    type: String,
    default: '',
  },
})

const router = useRouter()

function goDetail() {
  router.push(`/product/${props.product.id}`)
}
</script>

<template>
  <div class="product-card" @click="goDetail">
    <div class="card-image">
      <span class="product-emoji">{{ product.image }}</span>
    </div>
    <div class="card-body">
      <div class="card-brand">{{ brandName }}</div>
      <h3 class="card-title">{{ product.name }}</h3>
      <div class="card-footer">
        <span class="card-price">¥{{ product.price }}</span>
        <span class="card-stock">库存 {{ product.stock }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.product-card {
  background: var(--bg-white);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: all 0.3s;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-hover);
}

.card-image {
  height: 180px;
  background: linear-gradient(135deg, #fde8ec 0%, #fff3e0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-emoji {
  font-size: 72px;
  transition: transform 0.3s;
}

.product-card:hover .product-emoji {
  transform: scale(1.15);
}

.card-body {
  padding: 16px;
}

.card-brand {
  font-size: 12px;
  color: var(--primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
}

.card-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text);
  margin-bottom: 12px;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-price {
  font-size: 20px;
  font-weight: 700;
  color: #e74c3c;
}

.card-stock {
  font-size: 12px;
  color: var(--text-muted);
}
</style>

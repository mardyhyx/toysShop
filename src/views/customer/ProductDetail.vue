<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const router = useRouter()
const store = useProductStore()
const cartStore = useCartStore()

const product = store.getProductById(route.params.id)
const brand = product ? store.getBrandById(product.brandId) : null

const quantity = ref(1)

if (!product) {
  router.replace('/')
}

function addToCart() {
  if (product) {
    cartStore.addToCart(product, quantity.value)
    alert(`已将 ${quantity.value} 件「${product.name}」加入购物车！`)
  }
}

function goBack() {
  router.push('/')
}
</script>

<template>
  <div class="page-wrapper" v-if="product">
    <div class="container">
      <button class="back-btn" @click="goBack">← 返回商城</button>
      <div class="detail-layout">
        <div class="detail-image">
          <span class="detail-emoji">{{ product.image }}</span>
        </div>
        <div class="detail-info">
          <div class="detail-brand">{{ brand?.name }}</div>
          <h1 class="detail-name">{{ product.name }}</h1>
          <p class="detail-category">分类：{{ product.category }}</p>
          <p class="detail-price">¥{{ product.price }}</p>
          <p class="detail-desc">{{ product.description }}</p>
          <div class="detail-meta">
            <span>库存：<strong>{{ product.stock }}</strong> 件</span>
          </div>

          <div class="detail-actions">
            <div class="quantity-selector">
              <button class="qty-btn" @click="quantity = Math.max(1, quantity - 1)">−</button>
              <span class="qty-value">{{ quantity }}</span>
              <button class="qty-btn" @click="quantity = Math.min(product.stock, quantity + 1)">+</button>
            </div>
            <button class="btn btn-primary btn-lg" @click="addToCart">
              🛒 加入购物车
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.back-btn {
  background: none;
  color: var(--text-light);
  font-size: 14px;
  margin-bottom: 24px;
  padding: 0;
}

.back-btn:hover {
  color: var(--primary);
}

.detail-layout {
  display: flex;
  gap: 48px;
  background: var(--bg-white);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 48px;
}

.detail-image {
  width: 400px;
  height: 400px;
  flex-shrink: 0;
  border-radius: var(--radius);
  background: linear-gradient(135deg, #fde8ec 0%, #fff3e0 100%);
  display: flex;
  align-items: center;
  justify-content: center;
}

.detail-emoji {
  font-size: 160px;
}

.detail-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.detail-brand {
  font-size: 13px;
  color: var(--primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.detail-name {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.3;
}

.detail-category {
  font-size: 14px;
  color: var(--text-muted);
}

.detail-price {
  font-size: 36px;
  font-weight: 700;
  color: #e74c3c;
}

.detail-desc {
  font-size: 15px;
  color: var(--text-light);
  line-height: 1.8;
  margin: 8px 0;
}

.detail-meta {
  font-size: 14px;
  color: var(--text-light);
}

.detail-actions {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-top: 24px;
}

.quantity-selector {
  display: flex;
  align-items: center;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.qty-btn {
  width: 44px;
  height: 44px;
  background: var(--bg);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.qty-btn:hover {
  background: var(--primary-light);
}

.qty-value {
  width: 56px;
  text-align: center;
  font-weight: 600;
  font-size: 16px;
}
</style>

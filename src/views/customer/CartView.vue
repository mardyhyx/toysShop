<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'
import CartItem from '@/components/customer/CartItem.vue'

const router = useRouter()
const cartStore = useCartStore()

function goShop() {
  router.push('/')
}
</script>

<template>
  <div class="page-wrapper">
    <div class="container">
      <h2 class="page-title">🛒 我的购物车</h2>

      <div v-if="cartStore.items.length > 0" class="cart-layout">
        <div class="cart-list">
          <CartItem
            v-for="item in cartStore.items"
            :key="item.id"
            :item="item"
          />
        </div>
        <div class="cart-summary">
          <h3 class="summary-title">订单汇总</h3>
          <div class="summary-row">
            <span>商品数量</span>
            <span>{{ cartStore.totalCount }} 件</span>
          </div>
          <div class="summary-row total">
            <span>合计金额</span>
            <span class="total-price">¥{{ cartStore.totalPrice.toFixed(2) }}</span>
          </div>
          <button class="btn btn-primary btn-block btn-lg" @click="alert('演示环境，订单功能未开放')">
            立即结算
          </button>
        </div>
      </div>

      <div v-else class="empty-cart">
        <span class="empty-icon">🛒</span>
        <p>购物车是空的</p>
        <button class="btn btn-primary" @click="goShop">去逛逛</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 28px;
}

.cart-layout {
  display: flex;
  gap: 28px;
  align-items: flex-start;
}

.cart-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-summary {
  width: 300px;
  flex-shrink: 0;
  background: var(--bg-white);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 24px;
  position: sticky;
  top: 88px;
}

.summary-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--border);
}

.summary-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  color: var(--text-light);
}

.summary-row.total {
  border-top: 2px solid var(--border);
  margin-top: 12px;
  padding-top: 16px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text);
}

.total-price {
  font-size: 24px;
  color: #e74c3c;
}

.summary-row + .btn {
  margin-top: 20px;
}

.empty-cart {
  text-align: center;
  padding: 100px 0;
}

.empty-icon {
  font-size: 80px;
  display: block;
  margin-bottom: 16px;
}

.empty-cart p {
  font-size: 18px;
  color: var(--text-muted);
  margin-bottom: 24px;
}
</style>

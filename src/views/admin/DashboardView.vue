<script setup>
import { useProductStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'

const store = useProductStore()
const cartStore = useCartStore()

const stats = [
  { label: '商品总数', value: store.productCount, icon: '🧸', color: '#f07b8c' },
  { label: '品牌数量', value: store.brandCount, icon: '🏷️', color: '#ffb74d' },
  { label: '购物车商品', value: cartStore.totalCount, icon: '🛒', color: '#42a5f5' },
  { label: '订单数量', value: 0, icon: '📋', color: '#66bb6a' },
]
</script>

<template>
  <div class="dashboard">
    <h2 class="page-title">📊 管理仪表盘</h2>
    <div class="stats-grid">
      <div v-for="stat in stats" :key="stat.label" class="stat-card">
        <div class="stat-icon" :style="{ background: stat.color }">{{ stat.icon }}</div>
        <div class="stat-info">
          <p class="stat-value">{{ stat.value }}</p>
          <p class="stat-label">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <div class="quick-links">
      <h3>快捷操作</h3>
      <div class="links-grid">
        <router-link to="/admin/brands" class="quick-link">
          <span class="link-icon">🏷️</span>
          <span>品牌管理</span>
          <span class="link-arrow">→</span>
        </router-link>
        <router-link to="/admin/products" class="quick-link">
          <span class="link-icon">🧸</span>
          <span>商品管理</span>
          <span class="link-arrow">→</span>
        </router-link>
        <router-link to="/admin/products/add" class="quick-link">
          <span class="link-icon">➕</span>
          <span>新增商品</span>
          <span class="link-arrow">→</span>
        </router-link>
        <router-link to="/" class="quick-link">
          <span class="link-icon">🏪</span>
          <span>回到商城</span>
          <span class="link-arrow">→</span>
        </router-link>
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  margin-bottom: 36px;
}

.stat-card {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 18px;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: white;
  flex-shrink: 0;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: var(--text);
  line-height: 1.2;
}

.stat-label {
  font-size: 13px;
  color: var(--text-muted);
  margin-top: 2px;
}

.quick-links h3 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 16px;
}

.links-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 16px;
}

.quick-link {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 15px;
  font-weight: 500;
  transition: all 0.2s;
}

.quick-link:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
  color: var(--primary);
}

.link-icon {
  font-size: 24px;
}

.link-arrow {
  margin-left: auto;
  color: var(--text-muted);
}
</style>

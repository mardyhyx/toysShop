<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const isAdmin = computed(() => route.path.startsWith('/admin'))

function toggleMode() {
  if (isAdmin.value) {
    router.push('/')
  } else {
    router.push('/admin')
  }
}

function goHome() {
  router.push('/')
}

function goCart() {
  router.push('/cart')
}
</script>

<template>
  <header class="app-header">
    <div class="header-inner container">
      <div class="header-left" @click="goHome">
        <span class="logo-icon">🧸</span>
        <span class="logo-text">毛绒玩具商城</span>
      </div>

      <nav class="header-nav">
        <router-link to="/" class="nav-link" :class="{ active: route.path === '/' }">首页</router-link>
        <router-link to="/cart" class="nav-link cart-link" :class="{ active: route.path === '/cart' }">
          🛒 购物车
          <span v-if="cartStore.totalCount > 0" class="cart-badge">{{ cartStore.totalCount }}</span>
        </router-link>
      </nav>

      <div class="header-right">
        <button class="mode-toggle" @click="toggleMode">
          <span v-if="isAdmin">🏪 回到商城</span>
          <span v-else>🔧 管理端</span>
        </button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  background: var(--bg-white);
  box-shadow: var(--shadow);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  user-select: none;
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color: var(--primary);
  letter-spacing: 1px;
}

.header-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-link {
  padding: 8px 18px;
  border-radius: 20px;
  font-size: 14px;
  color: var(--text);
  transition: all 0.2s;
  position: relative;
}

.nav-link:hover {
  background: var(--primary-light);
  color: var(--primary);
}

.nav-link.active {
  background: var(--primary);
  color: white;
}

.cart-link {
  display: flex;
  align-items: center;
  gap: 4px;
}

.cart-badge {
  background: var(--accent);
  color: white;
  font-size: 12px;
  font-weight: 700;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
}

.header-right {
  display: flex;
  align-items: center;
}

.mode-toggle {
  padding: 8px 18px;
  border-radius: 20px;
  background: var(--bg-dark);
  color: white;
  font-size: 13px;
  font-weight: 500;
  transition: all 0.2s;
  white-space: nowrap;
}

.mode-toggle:hover {
  opacity: 0.85;
  transform: translateY(-1px);
}
</style>

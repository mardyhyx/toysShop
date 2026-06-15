<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const navItems = [
  { path: '/admin', label: '📊 仪表盘', exact: true },
  { path: '/admin/brands', label: '🏷️ 品牌管理' },
  { path: '/admin/products', label: '🧸 商品管理' },
]

function isActive(item) {
  if (item.exact) return route.path === item.path
  return route.path.startsWith(item.path)
}
</script>

<template>
  <aside class="admin-sidebar">
    <div class="sidebar-header">
      <span class="sidebar-logo">🛠️</span>
      <span class="sidebar-title">管理后台</span>
    </div>
    <nav class="sidebar-nav">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        class="sidebar-link"
        :class="{ active: isActive(item) }"
      >
        {{ item.label }}
      </router-link>
    </nav>
  </aside>
</template>

<style scoped>
.admin-sidebar {
  width: 220px;
  min-height: calc(100vh - 64px);
  background: var(--bg-sidebar);
  flex-shrink: 0;
}

.sidebar-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 24px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.sidebar-logo {
  font-size: 24px;
}

.sidebar-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-white);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 4px;
}

.sidebar-link {
  display: block;
  padding: 12px 16px;
  border-radius: var(--radius-sm);
  color: rgba(255,255,255,0.7);
  font-size: 14px;
  transition: all 0.2s;
}

.sidebar-link:hover {
  background: rgba(255,255,255,0.08);
  color: white;
}

.sidebar-link.active {
  background: var(--primary);
  color: white;
}
</style>

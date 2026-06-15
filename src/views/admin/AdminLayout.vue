<script setup>
import AdminSidebar from '@/components/admin/AdminSidebar.vue'
</script>

<template>
  <div class="admin-layout">
    <AdminSidebar />
    <main class="admin-main">
      <router-view />
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  min-height: calc(100vh - 64px);
}

.admin-main {
  flex: 1;
  padding: 32px;
  background: #f5f6fa;
  overflow-y: auto;
}
</style>

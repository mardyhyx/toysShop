<script setup>
import { useProductStore } from '@/stores/products'

const props = defineProps({
  modelValue: {
    type: Number,
    default: null,
  },
})

const emit = defineEmits(['update:modelValue'])
const store = useProductStore()

function selectBrand(id) {
  emit('update:modelValue', id)
}
</script>

<template>
  <div class="brand-filter">
    <h3 class="filter-title">品牌筛选</h3>
    <ul class="brand-list">
      <li
        class="brand-item"
        :class="{ active: modelValue === null }"
        @click="selectBrand(null)"
      >
        <span class="brand-icon">🛍️</span>
        <span>全部品牌</span>
        <span class="brand-count">{{ store.products.length }}</span>
      </li>
      <li
        v-for="brand in store.brands"
        :key="brand.id"
        class="brand-item"
        :class="{ active: modelValue === brand.id }"
        @click="selectBrand(brand.id)"
      >
        <span class="brand-icon">{{ brand.logo }}</span>
        <span>{{ brand.name }}</span>
        <span class="brand-count">{{ store.getProductsByBrand(brand.id).length }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.brand-filter {
  background: var(--bg-white);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 20px;
}

.filter-title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 16px;
  color: var(--text);
}

.brand-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.brand-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 14px;
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
}

.brand-item:hover {
  background: var(--primary-light);
}

.brand-item.active {
  background: var(--primary);
  color: white;
}

.brand-icon {
  font-size: 20px;
  width: 28px;
  text-align: center;
}

.brand-count {
  margin-left: auto;
  font-size: 12px;
  background: var(--border-light);
  padding: 2px 10px;
  border-radius: 10px;
  font-weight: 600;
}

.brand-item.active .brand-count {
  background: rgba(255,255,255,0.3);
}
</style>

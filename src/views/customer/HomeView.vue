<script setup>
import { ref, computed } from 'vue'
import { useProductStore } from '@/stores/products'
import ProductCard from '@/components/customer/ProductCard.vue'
import BrandFilter from '@/components/customer/BrandFilter.vue'

const store = useProductStore()
const selectedBrand = ref(null)

const filteredProducts = computed(() => store.getProductsByBrand(selectedBrand.value))
</script>

<template>
  <div class="page-wrapper">
    <div class="container home-layout">
      <aside class="home-sidebar">
        <BrandFilter v-model="selectedBrand" />
      </aside>
      <main class="home-main">
        <div class="section-header">
          <h2 class="section-title">
            {{ selectedBrand ? store.getBrandById(selectedBrand)?.name : '全部商品' }}
          </h2>
          <span class="section-count">共 {{ filteredProducts.length }} 件</span>
        </div>
        <div class="product-grid" v-if="filteredProducts.length > 0">
          <ProductCard
            v-for="product in filteredProducts"
            :key="product.id"
            :product="product"
            :brand-name="store.getBrandById(product.brandId)?.name"
          />
        </div>
        <div v-else class="empty-state">
          <span class="empty-icon">📦</span>
          <p>该品牌暂无商品</p>
        </div>
      </main>
    </div>
  </div>
</template>

<style scoped>
.home-layout {
  display: flex;
  gap: 28px;
  align-items: flex-start;
}

.home-sidebar {
  width: 240px;
  flex-shrink: 0;
  position: sticky;
  top: 88px;
}

.home-main {
  flex: 1;
  min-width: 0;
}

.section-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 24px;
}

.section-title {
  font-size: 24px;
  font-weight: 700;
}

.section-count {
  font-size: 14px;
  color: var(--text-muted);
}

.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 20px;
}

.empty-state {
  text-align: center;
  padding: 80px 0;
  color: var(--text-muted);
}

.empty-icon {
  font-size: 64px;
  display: block;
  margin-bottom: 16px;
}

.empty-state p {
  font-size: 16px;
}
</style>

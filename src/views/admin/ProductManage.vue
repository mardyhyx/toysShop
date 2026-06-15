<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/products'
import ProductForm from '@/components/admin/ProductForm.vue'

const route = useRoute()
const router = useRouter()
const store = useProductStore()

// 判断当前是列表、新增还是编辑模式
const mode = computed(() => {
  if (route.name === 'AdminProductAdd') return 'add'
  if (route.name === 'AdminProductEdit') return 'edit'
  return 'list'
})

const editingProduct = computed(() => {
  if (mode.value === 'edit') {
    return store.getProductById(route.params.id)
  }
  return null
})

function goAdd() {
  router.push('/admin/products/add')
}

function goEdit(product) {
  router.push(`/admin/products/${product.id}/edit`)
}

function goList() {
  router.push('/admin/products')
}

function handleSave(data) {
  if (mode.value === 'edit' && editingProduct.value) {
    store.updateProduct(editingProduct.value.id, data)
  } else {
    store.addProduct(data)
  }
  goList()
}

function handleDelete(product) {
  if (confirm(`确定删除商品「${product.name}」吗？`)) {
    store.deleteProduct(product.id)
  }
}
</script>

<template>
  <div class="product-manage">
    <!-- 列表模式 -->
    <template v-if="mode === 'list'">
      <div class="page-header">
        <h2 class="page-title">🧸 商品管理</h2>
        <button class="btn btn-primary" @click="goAdd">+ 新增商品</button>
      </div>

      <div class="table-wrapper">
        <table class="data-table">
          <thead>
            <tr>
              <th>图标</th>
              <th>商品名称</th>
              <th>品牌</th>
              <th>分类</th>
              <th>价格</th>
              <th>库存</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="product in store.products" :key="product.id">
              <td><span class="product-icon">{{ product.image }}</span></td>
              <td><strong>{{ product.name }}</strong></td>
              <td>{{ store.getBrandById(product.brandId)?.name }}</td>
              <td>{{ product.category }}</td>
              <td><span class="price">¥{{ product.price }}</span></td>
              <td>
                <span :class="{ 'stock-low': product.stock < 50 }">{{ product.stock }}</span>
              </td>
              <td class="action-cell">
                <button class="btn btn-outline btn-sm" @click="goEdit(product)">编辑</button>
                <button class="btn btn-danger btn-sm" @click="handleDelete(product)">删除</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <!-- 新增 / 编辑模式 -->
    <template v-else>
      <div class="page-header">
        <h2 class="page-title">{{ mode === 'edit' ? '编辑商品' : '新增商品' }}</h2>
        <button class="btn btn-outline" @click="goList">← 返回列表</button>
      </div>
      <ProductForm
        :product="editingProduct"
        @save="handleSave"
        @cancel="goList"
      />
    </template>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
}

.table-wrapper {
  background: white;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  overflow: hidden;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
}

.data-table th {
  text-align: left;
  padding: 14px 20px;
  font-size: 13px;
  font-weight: 600;
  color: var(--text-muted);
  background: #fafafa;
  border-bottom: 1px solid var(--border);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.data-table td {
  padding: 14px 20px;
  border-bottom: 1px solid var(--border-light);
  font-size: 14px;
}

.data-table tr:last-child td {
  border-bottom: none;
}

.data-table tr:hover td {
  background: #fdf8f9;
}

.product-icon {
  font-size: 28px;
}

.price {
  color: #e74c3c;
  font-weight: 600;
}

.stock-low {
  color: var(--danger);
  font-weight: 600;
}

.action-cell {
  display: flex;
  gap: 8px;
}
</style>

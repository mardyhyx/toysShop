<script setup>
import { ref } from 'vue'
import { useProductStore } from '@/stores/products'
import BrandFormDialog from '@/components/admin/BrandFormDialog.vue'

const store = useProductStore()
const dialogVisible = ref(false)
const editingBrand = ref(null)

function openAdd() {
  editingBrand.value = null
  dialogVisible.value = true
}

function openEdit(brand) {
  editingBrand.value = brand
  dialogVisible.value = true
}

function handleSave(data) {
  if (editingBrand.value) {
    store.updateBrand(editingBrand.value.id, data)
  } else {
    store.addBrand(data)
  }
}

function handleDelete(brand) {
  if (confirm(`确定删除品牌「${brand.name}」及其所有商品吗？此操作不可恢复。`)) {
    store.deleteBrand(brand.id)
  }
}
</script>

<template>
  <div class="brand-manage">
    <div class="page-header">
      <h2 class="page-title">🏷️ 品牌管理</h2>
      <button class="btn btn-primary" @click="openAdd">+ 新增品牌</button>
    </div>

    <div class="table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>图标</th>
            <th>品牌名称</th>
            <th>描述</th>
            <th>商品数量</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="brand in store.brands" :key="brand.id">
            <td><span class="brand-logo">{{ brand.logo }}</span></td>
            <td><strong>{{ brand.name }}</strong></td>
            <td class="desc-cell">{{ brand.description }}</td>
            <td>{{ store.getProductsByBrand(brand.id).length }} 件</td>
            <td class="action-cell">
              <button class="btn btn-outline btn-sm" @click="openEdit(brand)">编辑</button>
              <button class="btn btn-danger btn-sm" @click="handleDelete(brand)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <BrandFormDialog
      :visible="dialogVisible"
      :brand="editingBrand"
      @close="dialogVisible = false"
      @save="handleSave"
    />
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

.brand-logo {
  font-size: 28px;
}

.desc-cell {
  max-width: 300px;
  color: var(--text-light);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.action-cell {
  display: flex;
  gap: 8px;
}
</style>

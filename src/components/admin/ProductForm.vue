<script setup>
import { ref, watch, computed } from 'vue'
import { useProductStore } from '@/stores/products'

const props = defineProps({
  product: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['save', 'cancel'])
const store = useProductStore()

const form = ref({
  name: '',
  brandId: null,
  price: '',
  image: '🧸',
  category: '',
  description: '',
  stock: '',
})

const isEdit = computed(() => !!props.product)

watch(() => props.product, (val) => {
  if (val) {
    form.value = {
      name: val.name,
      brandId: val.brandId,
      price: String(val.price),
      image: val.image,
      category: val.category,
      description: val.description,
      stock: String(val.stock),
    }
  }
}, { immediate: true })

const emojis = ['🐰', '🐕', '🦉', '🐱', '🐶', '🐼', '🐨', '🦊', '🐸', '🐧', '🦄', '🐳', '🦋', '🌸', '🐉', '🧸', '🐑', '🐺', '🍞', '🥑']

function submit() {
  if (!form.value.name.trim() || !form.value.brandId || !form.value.price) {
    alert('请填写商品名称、品牌和价格')
    return
  }
  const data = {
    ...form.value,
    price: Number(form.value.price),
    stock: Number(form.value.stock) || 0,
  }
  emit('save', data)
}
</script>

<template>
  <div class="product-form">
    <h3 class="form-title">{{ isEdit ? '编辑商品' : '新增商品' }}</h3>
    <div class="form-grid">
      <div class="form-group">
        <label>商品名称 <span class="required">*</span></label>
        <input v-model="form.name" class="form-input" placeholder="商品名称" />
      </div>
      <div class="form-group">
        <label>所属品牌 <span class="required">*</span></label>
        <select v-model="form.brandId" class="form-input">
          <option :value="null" disabled>请选择品牌</option>
          <option v-for="b in store.brands" :key="b.id" :value="b.id">{{ b.name }}</option>
        </select>
      </div>
      <div class="form-group">
        <label>价格 (¥) <span class="required">*</span></label>
        <input v-model="form.price" type="number" class="form-input" placeholder="0" min="0" />
      </div>
      <div class="form-group">
        <label>库存数量</label>
        <input v-model="form.stock" type="number" class="form-input" placeholder="0" min="0" />
      </div>
      <div class="form-group">
        <label>分类</label>
        <input v-model="form.category" class="form-input" placeholder="例如：经典系列" />
      </div>
      <div class="form-group">
        <label>商品图标</label>
        <div class="emoji-picker">
          <button
            v-for="emoji in emojis"
            :key="emoji"
            class="emoji-option"
            :class="{ selected: form.image === emoji }"
            @click="form.image = emoji"
          >{{ emoji }}</button>
        </div>
      </div>
      <div class="form-group form-group-full">
        <label>商品描述</label>
        <textarea v-model="form.description" class="form-input form-textarea" rows="4" placeholder="商品描述..."></textarea>
      </div>
    </div>
    <div class="form-actions">
      <button class="btn btn-outline" @click="emit('cancel')">取消</button>
      <button class="btn btn-primary" @click="submit">{{ isEdit ? '保存修改' : '新增商品' }}</button>
    </div>
  </div>
</template>

<style scoped>
.product-form {
  background: var(--bg-white);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 32px;
}

.form-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 24px;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.required { color: var(--danger); }

.form-input {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  transition: border-color 0.2s;
}

.form-input:focus {
  border-color: var(--primary);
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.emoji-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.emoji-option {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-sm);
  background: var(--bg);
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.emoji-option:hover {
  background: var(--primary-light);
  transform: scale(1.1);
}

.emoji-option.selected {
  background: var(--primary);
  box-shadow: 0 0 0 3px var(--primary-light);
}

.form-group-full {
  grid-column: 1 / -1;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border);
}
</style>

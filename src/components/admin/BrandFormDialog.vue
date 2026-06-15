<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  visible: Boolean,
  brand: {
    type: Object,
    default: null,
  },
})

const emit = defineEmits(['close', 'save'])

const form = ref({ name: '', logo: '', description: '' })

watch(() => props.visible, (val) => {
  if (val && props.brand) {
    form.value = { ...props.brand }
  } else if (val) {
    form.value = { name: '', logo: '🎯', description: '' }
  }
})

function submit() {
  if (!form.value.name.trim()) {
    alert('请输入品牌名称')
    return
  }
  emit('save', { ...form.value })
  emit('close')
}

const emojis = ['🐰', '🐕', '🦉', '🐱', '🐶', '🐼', '🐨', '🦊', '🐸', '🐧', '🦄', '🐳', '🦋', '🌸', '⭐', '🎯', '💎', '🔥']
</script>

<template>
  <div class="dialog-overlay" v-if="visible" @click.self="emit('close')">
    <div class="dialog">
      <div class="dialog-header">
        <h3>{{ brand ? '编辑品牌' : '新增品牌' }}</h3>
        <button class="dialog-close" @click="emit('close')">✕</button>
      </div>
      <div class="dialog-body">
        <div class="form-group">
          <label>品牌名称 <span class="required">*</span></label>
          <input v-model="form.name" class="form-input" placeholder="例如：Jellycat" />
        </div>
        <div class="form-group">
          <label>品牌图标</label>
          <div class="emoji-picker">
            <button
              v-for="emoji in emojis"
              :key="emoji"
              class="emoji-option"
              :class="{ selected: form.logo === emoji }"
              @click="form.logo = emoji"
            >{{ emoji }}</button>
          </div>
        </div>
        <div class="form-group">
          <label>品牌描述</label>
          <textarea v-model="form.description" class="form-input form-textarea" rows="3" placeholder="品牌简介..."></textarea>
        </div>
      </div>
      <div class="dialog-footer">
        <button class="btn btn-outline" @click="emit('close')">取消</button>
        <button class="btn btn-primary" @click="submit">保存</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.dialog-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.dialog {
  background: white;
  border-radius: var(--radius);
  width: 480px;
  max-width: 90vw;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.dialog-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--border);
}

.dialog-header h3 {
  font-size: 18px;
  font-weight: 700;
}

.dialog-close {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: transparent;
  font-size: 16px;
  color: var(--text-muted);
  transition: all 0.2s;
}

.dialog-close:hover {
  background: #fee;
  color: var(--danger);
}

.dialog-body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.required {
  color: var(--danger);
}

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
  min-height: 80px;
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

.dialog-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid var(--border);
}
</style>

<script setup>
import { useCartStore } from '@/stores/cart'

const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
})

const cartStore = useCartStore()

function increase() {
  cartStore.updateQuantity(props.item.id, props.item.quantity + 1)
}

function decrease() {
  cartStore.updateQuantity(props.item.id, props.item.quantity - 1)
}

function remove() {
  cartStore.removeFromCart(props.item.id)
}
</script>

<template>
  <div class="cart-item">
    <div class="item-image">
      <span class="item-emoji">{{ item.image }}</span>
    </div>
    <div class="item-info">
      <h4 class="item-name">{{ item.name }}</h4>
      <p class="item-price">¥{{ item.price }}</p>
    </div>
    <div class="item-quantity">
      <button class="qty-btn" @click="decrease">−</button>
      <span class="qty-value">{{ item.quantity }}</span>
      <button class="qty-btn" @click="increase">+</button>
    </div>
    <div class="item-subtotal">
      ¥{{ (item.price * item.quantity).toFixed(2) }}
    </div>
    <button class="item-remove" @click="remove" title="删除">✕</button>
  </div>
</template>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
  background: var(--bg-white);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.item-image {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-sm);
  background: linear-gradient(135deg, #fde8ec, #fff3e0);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.item-emoji {
  font-size: 40px;
}

.item-info {
  flex: 1;
  min-width: 0;
}

.item-name {
  font-size: 15px;
  font-weight: 600;
  margin-bottom: 6px;
}

.item-price {
  font-size: 14px;
  color: #e74c3c;
  font-weight: 500;
}

.item-quantity {
  display: flex;
  align-items: center;
  gap: 0;
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  overflow: hidden;
}

.qty-btn {
  width: 36px;
  height: 36px;
  background: var(--bg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  transition: background 0.2s;
}

.qty-btn:hover {
  background: var(--primary-light);
}

.qty-value {
  width: 48px;
  text-align: center;
  font-weight: 600;
  font-size: 15px;
}

.item-subtotal {
  font-size: 18px;
  font-weight: 700;
  color: #e74c3c;
  min-width: 90px;
  text-align: right;
}

.item-remove {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: transparent;
  color: var(--text-muted);
  font-size: 14px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-remove:hover {
  background: #fee;
  color: var(--danger);
}
</style>

import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  // ====== 顾客端 ======
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/customer/HomeView.vue'),
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: () => import('@/views/customer/ProductDetail.vue'),
  },
  {
    path: '/cart',
    name: 'Cart',
    component: () => import('@/views/customer/CartView.vue'),
  },

  // ====== 管理端 ======
  {
    path: '/admin',
    component: () => import('@/views/admin/AdminLayout.vue'),
    children: [
      {
        path: '',
        name: 'Dashboard',
        component: () => import('@/views/admin/DashboardView.vue'),
      },
      {
        path: 'brands',
        name: 'AdminBrands',
        component: () => import('@/views/admin/BrandManage.vue'),
      },
      {
        path: 'products',
        name: 'AdminProducts',
        component: () => import('@/views/admin/ProductManage.vue'),
      },
      {
        path: 'products/add',
        name: 'AdminProductAdd',
        component: () => import('@/views/admin/ProductManage.vue'),
      },
      {
        path: 'products/:id/edit',
        name: 'AdminProductEdit',
        component: () => import('@/views/admin/ProductManage.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router

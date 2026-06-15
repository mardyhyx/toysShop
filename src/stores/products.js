import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProductStore = defineStore('products', () => {
  // ========== 品牌数据 ==========
  const brands = ref([
    { id: 1, name: 'Jellycat', logo: '🐰', description: '英国高端毛绒玩具品牌，以柔软触感和治愈设计闻名' },
    { id: 2, name: 'mChugs', logo: '🐕', description: '以可爱犬系毛绒玩具为主打，深受亚洲市场喜爱' },
    { id: 3, name: 'NICI', logo: '🦉', description: '德国知名毛绒品牌，产品线丰富，品质卓越' },
  ])

  let brandIdCounter = 4
  let productIdCounter = 13

  // ========== 商品数据 ==========
  const products = ref([
    // Jellycat
    { id: 1, brandId: 1, name: '经典害羞兔 Bashful Bunny', price: 259, image: '🐰', category: '经典系列', description: 'Jellycat 招牌作品，超柔软绒毛，多种尺寸可选，适合各年龄段', stock: 99 },
    { id: 2, brandId: 1, name: '趣味牛油果 Amuseable Avocado', price: 189, image: '🥑', category: '趣味系列', description: '可爱的牛油果造型，带微笑表情，是 Jellycat Amuseable 系列人气王', stock: 56 },
    { id: 3, brandId: 1, name: '巴塞罗熊 Bartholomew Bear', price: 329, image: '🧸', category: '经典系列', description: '经典泰迪熊造型，复古质感，收藏送礼皆宜', stock: 42 },
    { id: 4, brandId: 1, name: '小龙 Fuddlewuddle Dragon', price: 219, image: '🐉', category: '魔法系列', description: '软萌版小龙，鳞片纹理细腻，适合奇幻爱好者', stock: 38 },

    // mChugs
    { id: 5, brandId: 2, name: '哈士奇大抱枕 Husky Pillow', price: 199, image: '🐺', category: '抱枕系列', description: '1:1 仿真哈士奇造型抱枕，柔软舒适，狗狗爱好者的最爱', stock: 120 },
    { id: 6, brandId: 2, name: '英短蓝猫 British Shorthair', price: 169, image: '🐱', category: '猫咪系列', description: '圆脸英短造型，憨态可掬，猫咪爱好者的必入款', stock: 88 },
    { id: 7, brandId: 2, name: '柴犬靠垫 Shiba Inu Cushion', price: 149, image: '🐶', category: '靠垫系列', description: '治愈系柴犬造型靠垫，可枕可靠，办公室必备', stock: 75 },
    { id: 8, brandId: 2, name: '柯基屁股包 Corgi Butt Bag', price: 129, image: '🍞', category: '创意系列', description: '网红柯基屁股造型，可作收纳包或挂饰，趣味十足', stock: 200 },

    // NICI
    { id: 9, brandId: 3, name: '猫头鹰 OWL Sophie', price: 179, image: '🦉', category: '森林系列', description: 'NICI 经典猫头鹰造型，大眼睛呆萌可爱，德国精工品质', stock: 65 },
    { id: 10, brandId: 3, name: '小羊肖恩 Shaun the Sheep', price: 239, image: '🐑', category: 'IP联名', description: '小羊肖恩正版授权，还原动画经典形象', stock: 54 },
    { id: 11, brandId: 3, name: '独角兽 Glitter Unicorn', price: 289, image: '🦄', category: '魔法系列', description: '闪光面料独角兽，梦幻配色，少女心爆棚', stock: 33 },
    { id: 12, brandId: 3, name: '企鹅家族 Penguin Family', price: 159, image: '🐧', category: '极地系列', description: '亲子企鹅套装（大+小），适合亲子互动玩耍', stock: 47 },
  ])

  // ========== Getters ==========
  const getProductsByBrand = computed(() => (brandId) => {
    if (!brandId) return products.value
    return products.value.filter(p => p.brandId === brandId)
  })

  const getProductById = computed(() => (id) => {
    return products.value.find(p => p.id === Number(id))
  })

  const getBrandById = computed(() => (id) => {
    return brands.value.find(b => b.id === Number(id))
  })

  const productCount = computed(() => products.value.length)
  const brandCount = computed(() => brands.value.length)

  // ========== 商品 CRUD ==========
  function addProduct(product) {
    products.value.push({ ...product, id: productIdCounter++ })
  }

  function updateProduct(id, data) {
    const index = products.value.findIndex(p => p.id === Number(id))
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...data }
    }
  }

  function deleteProduct(id) {
    products.value = products.value.filter(p => p.id !== Number(id))
  }

  // ========== 品牌 CRUD ==========
  function addBrand(brand) {
    brands.value.push({ ...brand, id: brandIdCounter++ })
  }

  function updateBrand(id, data) {
    const index = brands.value.findIndex(b => b.id === Number(id))
    if (index !== -1) {
      brands.value[index] = { ...brands.value[index], ...data }
    }
  }

  function deleteBrand(id) {
    brands.value = brands.value.filter(b => b.id !== Number(id))
    // 同时删除该品牌下的所有商品
    products.value = products.value.filter(p => p.brandId !== Number(id))
  }

  return {
    brands,
    products,
    getProductsByBrand,
    getProductById,
    getBrandById,
    productCount,
    brandCount,
    addProduct,
    updateProduct,
    deleteProduct,
    addBrand,
    updateBrand,
    deleteBrand,
  }
})

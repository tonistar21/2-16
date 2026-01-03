
let products = [
  {
    id: 1,
    name: "Ноутбук Dell XPS 13",
    description: "Потужний ультрабук з екраном 13 дюймів",
    price: 45000,
    category: "electronics",
    inStock: true,
    quantity: 15,
    createdBy: 1,
    createdAt: "2024-01-05T09:00:00Z"
  },
  {
    id: 2,
    name: "Смартфон iPhone 15",
    description: "Флагманський смартфон від Apple",
    price: 55000,
    category: "electronics",
    inStock: true,
    quantity: 25,
    createdBy: 2,
    createdAt: "2024-01-06T10:30:00Z"
  },
  {
    id: 3,
    name: "Футболка чорна",
    description: "Бавовняна футболка класичного крою",
    price: 800,
    category: "clothing",
    inStock: true,
    quantity: 50,
    createdBy: 1,
    createdAt: "2024-01-07T11:45:00Z"
  },
  {
    id: 4,
    name: "Книга 'JavaScript для початківців'",
    description: "Повний посібник з вивчення JavaScript",
    price: 600,
    category: "books",
    inStock: false,
    quantity: 0,
    createdBy: 3,
    createdAt: "2024-01-08T14:20:00Z"
  },
  {
    id: 5,
    name: "Навушники Sony WH-1000XM4",
    description: "Бездротові навушники з шумозаглушенням",
    price: 12000,
    category: "electronics",
    inStock: true,
    quantity: 8,
    createdBy: 2,
    createdAt: "2024-01-09T16:10:00Z"
  }
];

const productModel = {
  getAll: (filters = {}) => {
    let filtered = [...products];

    if (filters.category) {
      filtered = filtered.filter(p => p.category === filters.category);
    }

    if (filters.inStock !== undefined) {
      filtered = filtered.filter(p => p.inStock === (filters.inStock === "true"));
    }

    if (filters.search) {
      const term = String(filters.search).toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
      );
    }

    if (filters.sort) {
      switch (filters.sort) {
        case "price_asc":
          filtered.sort((a, b) => a.price - b.price);
          break;
        case "price_desc":
          filtered.sort((a, b) => b.price - a.price);
          break;
        case "newest":
          filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          break;
        case "oldest":
          filtered.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
          break;
      }
    }

    const page = parseInt(filters.page, 10) || 1;
    const limit = parseInt(filters.limit, 10) || 10;
    const start = (page - 1) * limit;
    const end = page * limit;

    const paginated = filtered.slice(start, end);

    return {
      products: paginated,
      total: filtered.length,
      page,
      totalPages: Math.ceil(filtered.length / limit),
      hasNextPage: end < filtered.length,
      hasPrevPage: start > 0
    };
  },

  findById: (id) => {
    return products.find(p => p.id === parseInt(id, 10));
  },

  create: (productData) => {
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      id: newId,
      ...productData,
      createdAt: new Date().toISOString()
    };
    products.push(newProduct);
    return newProduct;
  },

  update: (id, productData) => {
    const idx = products.findIndex(p => p.id === parseInt(id, 10));
    if (idx === -1) return null;
    products[idx] = { ...products[idx], ...productData };
    return products[idx];
  },

  delete: (id) => {
    const idx = products.findIndex(p => p.id === parseInt(id, 10));
    if (idx === -1) return false;
    products.splice(idx, 1);
    return true;
  },

  getByUser: (userId) => {
    return products.filter(p => p.createdBy === parseInt(userId, 10));
  }
};

module.exports = productModel;

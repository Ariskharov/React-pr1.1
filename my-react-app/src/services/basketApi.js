const getBasketKey = (userId) => userId ? `basketItems_${userId}` : 'basketItems';
const getOrdersKey = (userId) => userId ? `orders_${userId}` : 'orders';

export const getBasketItems = (userId) => {
  const items = localStorage.getItem(getBasketKey(userId));
  return items ? JSON.parse(items) : [];
};

export const addToBasket = (item, userId) => {
  const items = getBasketItems(userId);
  // Check if item already exists
  const existingItemIndex = items.findIndex(i => i.id === item.id);

  if (existingItemIndex > -1) {
    // Update quantity
    items[existingItemIndex].quantity += (item.quantity || 1);
    const updatedItem = items[existingItemIndex];
    localStorage.setItem(getBasketKey(userId), JSON.stringify(items));
    return updatedItem;
  } else {
    // Add new item
    const newItem = {
      ...item,
      quantity: item.quantity || 1,
      addedAt: new Date().toISOString()
    };
    items.push(newItem);
    localStorage.setItem(getBasketKey(userId), JSON.stringify(items));
    return newItem;
  }
};

export const updateBasketItem = (id, updates, userId) => {
  const items = getBasketItems(userId);
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    localStorage.setItem(getBasketKey(userId), JSON.stringify(items));
    return items[index];
  }
  return null;
};

export const removeFromBasket = (id, userId) => {
  const items = getBasketItems(userId);
  const filtered = items.filter(item => item.id !== id);
  localStorage.setItem(getBasketKey(userId), JSON.stringify(filtered));
  return filtered;
};

export const clearBasket = (userId) => {
  localStorage.removeItem(getBasketKey(userId));
};

export const getOrders = (userId) => {
  const orders = localStorage.getItem(getOrdersKey(userId));
  return orders ? JSON.parse(orders) : [];
};

export const createOrder = (orderData, userId) => {
  const orders = getOrders(userId);
  // Generate a simple numeric ID based on timestamp + random to ensure some uniqueness across users if needed, 
  // but here it's per user list so simpler is fine. 
  // However, global uniqueness is better if we ever merge. 
  // Let's stick to the previous logic but scoped to user.
  const validOrders = orders.filter(o => o.id < 1000000);
  const maxId = validOrders.length > 0 ? Math.max(...validOrders.map(o => o.id)) : 0;

  const newOrder = {
    id: maxId + 1,
    ...orderData,
    status: 'pending',
    createdAt: new Date().toISOString(),
    items: getBasketItems(userId)
  };
  orders.push(newOrder);
  localStorage.setItem(getOrdersKey(userId), JSON.stringify(orders));
  clearBasket(userId);
  return newOrder;
};

export const updateOrder = (id, updates, userId) => {
  const orders = getOrders(userId);
  const index = orders.findIndex(order => order.id === id);
  if (index !== -1) {
    orders[index] = { ...orders[index], ...updates, updatedAt: new Date().toISOString() };
    localStorage.setItem(getOrdersKey(userId), JSON.stringify(orders));
    return orders[index];
  }
  return null;
};

export const deleteOrder = (id, userId) => {
  const orders = getOrders(userId);
  const filtered = orders.filter(order => order.id !== id);
  localStorage.setItem(getOrdersKey(userId), JSON.stringify(filtered));
  return filtered;
};

export const getOrderById = (id, userId) => {
  const orders = getOrders(userId);
  return orders.find(order => order.id === Number(id)) || null;
};


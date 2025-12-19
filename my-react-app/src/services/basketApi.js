export const getBasketItems = () => {
  const items = localStorage.getItem('basketItems');
  return items ? JSON.parse(items) : [];
};

export const addToBasket = (item) => {
  const items = getBasketItems();
  const newItem = {
    id: Date.now(),
    ...item,
    quantity: item.quantity || 1,
    addedAt: new Date().toISOString()
  };
  items.push(newItem);
  localStorage.setItem('basketItems', JSON.stringify(items));
  return newItem;
};

export const updateBasketItem = (id, updates) => {
  const items = getBasketItems();
  const index = items.findIndex(item => item.id === id);
  if (index !== -1) {
    items[index] = { ...items[index], ...updates };
    localStorage.setItem('basketItems', JSON.stringify(items));
    return items[index];
  }
  return null;
};

export const removeFromBasket = (id) => {
  const items = getBasketItems();
  const filtered = items.filter(item => item.id !== id);
  localStorage.setItem('basketItems', JSON.stringify(filtered));
  return filtered;
};

export const clearBasket = () => {
  localStorage.removeItem('basketItems');
};

export const getOrders = () => {
  const orders = localStorage.getItem('orders');
  return orders ? JSON.parse(orders) : [];
};

export const createOrder = (orderData) => {
  const orders = getOrders();
  const validOrders = orders.filter(o => o.id < 1000000);
  const maxId = validOrders.length > 0 ? Math.max(...validOrders.map(o => o.id)) : 0;
  const newOrder = {
    id: maxId + 1,
    ...orderData,
    status: 'pending',
    createdAt: new Date().toISOString(),
    items: getBasketItems()
  };
  orders.push(newOrder);
  localStorage.setItem('orders', JSON.stringify(orders));
  clearBasket();
  return newOrder;
};

export const updateOrder = (id, updates) => {
  const orders = getOrders();
  const index = orders.findIndex(order => order.id === id);
  if (index !== -1) {
    orders[index] = { ...orders[index], ...updates, updatedAt: new Date().toISOString() };
    localStorage.setItem('orders', JSON.stringify(orders));
    return orders[index];
  }
  return null;
};

export const deleteOrder = (id) => {
  const orders = getOrders();
  const filtered = orders.filter(order => order.id !== id);
  localStorage.setItem('orders', JSON.stringify(filtered));
  return filtered;
};

export const getOrderById = (id) => {
  const orders = getOrders();
  return orders.find(order => order.id === Number(id)) || null;
};


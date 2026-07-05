export function buildAuthHeaders(accessToken) {
  return {
    Accept: 'application/json',
    Authorization: `Bearer ${accessToken}`
  };
}

export function buildApiUrl(baseUrl, endpoint) {
  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${normalizedBase}${normalizedEndpoint}`;
}

export function buildOrderPayload({ symbol, side, quantity, price, orderType }) {
  return {
    symbol: symbol?.trim().toUpperCase(),
    side: side?.trim().toUpperCase(),
    quantity: Number(quantity),
    price: Number(price),
    orderType: orderType?.trim().toUpperCase()
  };
}

export function validateOrder(order) {
  const errors = [];

  if (!order.symbol) {
    errors.push('Symbol is required.');
  }

  if (!Number.isFinite(order.quantity) || order.quantity <= 0) {
    errors.push('Quantity must be a positive number.');
  }

  if (!Number.isFinite(order.price) || order.price <= 0) {
    errors.push('Price must be a positive number.');
  }

  if (!order.side) {
    errors.push('Side is required.');
  }

  if (!order.orderType) {
    errors.push('Order type is required.');
  }

  return errors;
}

export function formatResult(payload) {
  return JSON.stringify(payload, null, 2);
}

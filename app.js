import { buildApiUrl, buildAuthHeaders, buildOrderPayload, formatResult, validateOrder } from './trading.js';

const baseUrlInput = document.querySelector('#baseUrl');
const accessTokenInput = document.querySelector('#accessToken');
const quoteEndpointInput = document.querySelector('#quoteEndpoint');
const orderEndpointInput = document.querySelector('#orderEndpoint');
const redirectUrlInput = document.querySelector('#redirectUrl');
const postbackUrlInput = document.querySelector('#postbackUrl');
const redirectUrlPreview = document.querySelector('#redirectUrlPreview');
const postbackUrlPreview = document.querySelector('#postbackUrlPreview');
const symbolInput = document.querySelector('#symbol');
const quoteButton = document.querySelector('#quoteButton');
const quoteOutput = document.querySelector('#quoteOutput');
const orderSymbolInput = document.querySelector('#orderSymbol');
const sideInput = document.querySelector('#side');
const quantityInput = document.querySelector('#quantity');
const priceInput = document.querySelector('#price');
const orderTypeInput = document.querySelector('#orderType');
const orderButton = document.querySelector('#orderButton');
const orderOutput = document.querySelector('#orderOutput');

function setOutput(element, payload, isError = false) {
  element.textContent = typeof payload === 'string' ? payload : formatResult(payload);
  element.style.color = isError ? '#ff8b8b' : '#eaf2ff';
}

function getConfig() {
  return {
    baseUrl: baseUrlInput.value.trim(),
    accessToken: accessTokenInput.value.trim(),
    quoteEndpoint: quoteEndpointInput.value.trim(),
    orderEndpoint: orderEndpointInput.value.trim(),
    redirectUrl: redirectUrlInput.value.trim(),
    postbackUrl: postbackUrlInput.value.trim()
  };
}

function refreshSharedUrls() {
  redirectUrlPreview.textContent = redirectUrlInput.value.trim() || 'http://localhost:3000/callback';
  postbackUrlPreview.textContent = postbackUrlInput.value.trim() || 'http://localhost:3000/postback';
}

[redirectUrlInput, postbackUrlInput].forEach((input) => input.addEventListener('input', refreshSharedUrls));
refreshSharedUrls();

async function fetchQuote() {
  const { baseUrl, accessToken, quoteEndpoint } = getConfig();
  const symbol = symbolInput.value.trim();

  if (!baseUrl || !accessToken || !quoteEndpoint || !symbol) {
    setOutput(quoteOutput, 'Please complete the connection settings and symbol before requesting a quote.', true);
    return;
  }

  const endpoint = buildApiUrl(baseUrl, `${quoteEndpoint}?symbol=${encodeURIComponent(symbol)}`);

  try {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers: buildAuthHeaders(accessToken)
    });

    const data = await response.json().catch(() => ({ message: await response.text() }));
    if (!response.ok) {
      throw new Error(data.message || `Request failed with ${response.status}`);
    }

    setOutput(quoteOutput, data);
  } catch (error) {
    setOutput(quoteOutput, error.message, true);
  }
}

async function placeOrder() {
  const { baseUrl, accessToken, orderEndpoint } = getConfig();
  const order = buildOrderPayload({
    symbol: orderSymbolInput.value,
    side: sideInput.value,
    quantity: quantityInput.value,
    price: priceInput.value,
    orderType: orderTypeInput.value
  });

  const errors = validateOrder(order);
  if (errors.length) {
    setOutput(orderOutput, errors.join('\n'), true);
    return;
  }

  if (!baseUrl || !accessToken || !orderEndpoint) {
    setOutput(orderOutput, 'Please complete the connection settings before placing an order.', true);
    return;
  }

  try {
    const response = await fetch(buildApiUrl(baseUrl, orderEndpoint), {
      method: 'POST',
      headers: {
        ...buildAuthHeaders(accessToken),
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(order)
    });

    const data = await response.json().catch(() => ({ message: await response.text() }));
    if (!response.ok) {
      throw new Error(data.message || `Request failed with ${response.status}`);
    }

    setOutput(orderOutput, data);
  } catch (error) {
    setOutput(orderOutput, error.message, true);
  }
}

quoteButton.addEventListener('click', fetchQuote);
orderButton.addEventListener('click', placeOrder);

const apiRequest = async (path, method = 'GET', body = null) => {
  const options = { method, credentials: 'include', headers: {} };
  if (body) {
    options.headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }
  const response = await fetch(path, options);
  if (response.status === 401) {
    window.location.href = '/login.html';
    return null;
  }
  return response.json();
};

const handleForm = async (event, path, errorId) => {
  event.preventDefault();
  const form = event.target;
  const data = Object.fromEntries(new FormData(form));
  const errorElement = document.getElementById(errorId);
  errorElement.textContent = '';

  const result = await apiRequest(path, 'POST', data);
  if (result?.message) {
    errorElement.textContent = result.message;
    return;
  }

  window.location.href = '/dashboard.html';
};

const initLogin = () => {
  document.getElementById('loginForm').addEventListener('submit', (event) => handleForm(event, '/api/auth/login', 'loginError'));
};

const initSignup = () => {
  document.getElementById('signupForm').addEventListener('submit', (event) => handleForm(event, '/api/auth/signup', 'signupError'));
};

const initDashboard = async () => {
  const logoutButton = document.getElementById('logoutButton');
  logoutButton.addEventListener('click', async () => {
    await apiRequest('/api/auth/logout', 'POST');
    window.location.href = '/login.html';
  });

  const data = await apiRequest('/api/auth/me');
  if (!data) return;

  document.getElementById('userEmail').textContent = data.email;
  document.getElementById('userPlan').textContent = data.plan;
  document.getElementById('userStatus').textContent = data.subscriptionStatus;

  const actions = document.getElementById('subscriptionActions');
  actions.innerHTML = '';

  if (data.plan === 'free') {
    actions.innerHTML = `<a class="button button-primary" href="/subscription.html">Upgrade to Premium</a>`;
    return;
  }

  const manageButton = document.createElement('button');
  manageButton.className = 'button button-secondary';
  manageButton.textContent = 'Manage subscription';
  manageButton.addEventListener('click', async () => {
    const result = await apiRequest('/api/subscription/portal', 'POST');
    if (result?.url) {
      window.location.href = result.url;
    }
  });
  actions.appendChild(manageButton);
};

const initSubscription = () => {
  const subscribeButton = document.getElementById('subscribeButton');
  const message = document.getElementById('subscriptionMessage');
  subscribeButton.addEventListener('click', async () => {
    message.textContent = '';
    const selected = document.querySelector('input[name="billing"]:checked')?.value || 'monthly';
    const result = await apiRequest('/api/subscription/create-session', 'POST', { interval: selected });
    if (result?.url) {
      window.location.href = result.url;
      return;
    }
    message.textContent = result?.message || 'Unable to start subscription checkout.';
  });
};

const initCheckoutSuccess = () => {
  const refresh = async () => {
    await apiRequest('/api/auth/me');
  };
  refresh();
};

const initPage = () => {
  const page = document.body.dataset.page;
  if (page === 'login') initLogin();
  if (page === 'signup') initSignup();
  if (page === 'dashboard') initDashboard();
  if (page === 'subscription') initSubscription();
  if (page === 'checkout-success') initCheckoutSuccess();
};

document.addEventListener('DOMContentLoaded', initPage);

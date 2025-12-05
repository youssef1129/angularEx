/* eslint-disable @typescript-eslint/no-explicit-any */
import { http, HttpResponse } from 'msw';
import { products, reviewsMock, userMockup } from './data';
import { paginate, avgRating } from './utils';

const API = '/api';
let user = JSON.parse(localStorage.getItem('user') || 'null') || userMockup;

// Persist helper
function saveUser() {
  localStorage.setItem('user', JSON.stringify(user));
}

export const handlers = [
  // Auth: POST /api/auth/token/ -> { access, refresh }
  http.post(`${API}/auth/token/`, async () => {
    // Ici on accepte tout payload pour valider l'intégration front.
    return HttpResponse.json(
      {
        access: 'mock-access-token',
        refresh: 'mock-refresh-token',
      },
      { status: 200 },
    );
  }),

  // Auth refresh: POST /api/auth/token/refresh/ -> { access }
  http.post(`${API}/auth/token/refresh/`, async () => {
    return HttpResponse.json({ access: 'mock-access-token-refreshed' }, { status: 200 });
  }),

  // Products list: GET /api/products/?page=&page_size=&min_rating=&ordering=
  http.get(`${API}/products/`, async ({ request }) => {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') || '1');
    const page_size = Number(url.searchParams.get('page_size') || '10');
    const min_rating = Number(url.searchParams.get('min_rating') || '0');
    const ordering = url.searchParams.get('ordering') || '-created_at';

    const rows = products
      .map((p) => ({ ...p, _avg: avgRating(p.ratings) }))
      .filter((p) => p._avg >= min_rating);

    const sign = ordering.startsWith('-') ? -1 : 1;
    const key = ordering.replace(/^-/, '');
    rows.sort((a: any, b: any) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0) * sign);

    const { count, results } = paginate(rows, page, page_size);
    return HttpResponse.json({ count, next: null, previous: null, results }, { status: 200 });
  }),

  // Product rating: GET /api/products/:id/rating/
  http.get(`${API}/products/:id/rating/`, async ({ params }) => {
    const id = Number(params['id']);
    const p = products.find((x) => x.id === id);
    if (!p) return HttpResponse.json({ detail: 'Not found.' }, { status: 404 });
    return HttpResponse.json(
      { product_id: id, avg_rating: avgRating(p.ratings), count: p.ratings.length },
      { status: 200 },
    );
  }),

  // Product Get /api/products/:id/
  http.get(`${API}/products/:id/`, async ({ params }) => {
    const id = Number(params['id']);
    const p = products.find((x) => x.id === id);
    if (!p) return HttpResponse.json({ detail: 'Not found.' }, { status: 404 });
    return HttpResponse.json(p, { status: 200 });
  }),

  // Mock coupon endpoint
  http.get(`${API}/coupon/:code/`, async ({ params }) => {
    const code = (params['code'] || '').toString().toUpperCase();

    // Define some example coupons
    const coupons = [
      { code: 'SAVE10', discount: 10, description: 'Save 10% on your order' },
      { code: 'SAVE20', discount: 20, description: 'Save 20% on your order' },
      { code: 'FREESHIP', discount: 0, description: 'Free shipping' },
    ];

    const coupon = coupons.find((c) => c.code === code);

    if (!coupon) {
      return HttpResponse.json({ detail: 'Invalid coupon code' }, { status: 404 });
    }

    return HttpResponse.json(coupon, { status: 200 });
  }),

  // Validate cart (returns price summary)
  http.post(`${API}/cart/validate/`, async ({ request }) => {
    const body: any = await request.json();
    const items = body.items || [];

    const total = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

    return HttpResponse.json({ total, items }, { status: 200 });
  }),

  // POST /order/ → create order
  http.post(`${API}/order/`, async ({ request }) => {
    const body: any = await request.json();
    const orderId = Math.floor(Math.random() * 1_000_000);

    const newOrder = {
      id: orderId,
      status: 'confirmed',
      date: new Date().toISOString().slice(0, 10),
      ...body,
    };

    user.orders.push(newOrder);
    saveUser();

    return HttpResponse.json(newOrder, { status: 200 });
  }),

  // GET /me/
  http.get(`${API}/me/`, () => {
    return HttpResponse.json(user, { status: 200 });
  }),

  // PATCH /me/
  http.patch(`${API}/me/`, async ({ request }) => {
    const patch: any = await request.json();
    user = { ...user, ...patch };
    saveUser();
    return HttpResponse.json(user, { status: 200 });
  }),

  // GET /me/orders/
  http.get(`${API}/me/orders/`, () => {
    return HttpResponse.json(user.orders, { status: 200 });
  }),

  // GET /orders/:id/
  http.get(`${API}/orders/:id/`, ({ params }) => {
    const id = Number(params['id']);
    const order = user.orders.find((o: any) => o.id === id);

    if (!order) return HttpResponse.json({ detail: 'Not found.' }, { status: 404 });

    return HttpResponse.json(order, { status: 200 });
  }),

  // --- Reviews API ---
  http.get(`${API}/products/:id/reviews/`, ({ params }) => {
    const productId = Number(params['id']);
    // Get reviews from localStorage or fallback to reviewsMock
    const all = JSON.parse(localStorage.getItem('reviews') || 'null') || {};
    let reviews = all[productId];
    if (!reviews) {
      // fallback to reviewsMock for initial data
      reviews = Array.isArray(reviewsMock)
        ? reviewsMock.filter((r) => r.productId === productId)
        : [];
    }
    return HttpResponse.json({ count: reviews.length, results: reviews }, { status: 200 });
  }),

  http.post(`${API}/products/:id/reviews/`, async ({ params, request }) => {
    const productId = Number(params['id']);
    const body: any = await request.json();
    const all = JSON.parse(localStorage.getItem('reviews') || 'null') || {};
    if (!all[productId]) all[productId] = [];
    const review = {
      id: Math.floor(Math.random() * 1000000),
      productId,
      user: { id: user.id, username: user.username },
      rating: body.rating,
      comment: body.comment,
      created_at: new Date().toISOString(),
    };
    all[productId].push(review);
    localStorage.setItem('reviews', JSON.stringify(all));
    return HttpResponse.json(review, { status: 201 });
  }),

  // Admin stats endpoint
  http.get(`${API}/admin/stats`, async () => {
    // Mock data for admin dashboard
    const totalUsers = 1287;
    const totalOrders = 542;
    const totalRevenue = 18750.25;
    const topProducts = products.slice(0, 4).map((p, i) => ({
      productId: String(p.id),
      name: p.name,
      sold: 100 - i * 15,
      revenue: (100 - i * 15) * p.price,
    }));
    const recentOrders = [
      {
        id: 'ORD-1001',
        user: 'alice',
        total: 120.5,
        createdAt: new Date(Date.now() - 3600 * 1000 * 2).toISOString(),
        status: 'Completed',
      },
      {
        id: 'ORD-1002',
        user: 'bob',
        total: 45.0,
        createdAt: new Date(Date.now() - 3600 * 1000 * 5).toISOString(),
        status: 'Pending',
      },
      {
        id: 'ORD-1003',
        user: 'carol',
        total: 78.99,
        createdAt: new Date(Date.now() - 3600 * 1000 * 8).toISOString(),
        status: 'Completed',
      },
      {
        id: 'ORD-1004',
        user: 'dave',
        total: 33.5,
        createdAt: new Date(Date.now() - 3600 * 1000 * 12).toISOString(),
        status: 'Cancelled',
      },
    ];
    return HttpResponse.json(
      {
        totalUsers,
        totalOrders,
        totalRevenue,
        topProducts,
        recentOrders,
      },
      { status: 200 },
    );
  }),
];

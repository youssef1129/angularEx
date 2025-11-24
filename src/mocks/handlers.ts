/* eslint-disable @typescript-eslint/no-explicit-any */
import { http, HttpResponse } from 'msw';
import { products } from './data';
import { paginate, avgRating } from './utils';

const API = '/api';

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

  // Create order
  http.post(`${API}/order/`, async ({ request }) => {
    const orderId = Math.floor(Math.random() * 1000000);
    return HttpResponse.json(
      { id: orderId, status: 'confirmed', ...request?.body },
      { status: 200 },
    );
  }),
];

import type { ProductsResponse, AuthResponse } from '../types';
import { API_BASE } from '../constants';

export async function login(
  username: string,
  password: string
): Promise<AuthResponse> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Ошибка авторизации');
  }

  return data;
}

export async function fetchProducts(params: {
  limit?: number;
  skip?: number;
  search?: string;
  sortBy?: string;
  order?: 'asc' | 'desc';
}): Promise<ProductsResponse> {
  const { limit = 20, skip = 0, search, sortBy, order } = params;

  let url: string;
  if (search) {
    const sp = new URLSearchParams();
    sp.set('q', search);
    sp.set('limit', String(limit));
    sp.set('skip', String(skip));
    if (sortBy) sp.set('sortBy', sortBy);
    if (order) sp.set('order', order);
    url = `${API_BASE}/products/search?${sp}`;
  } else {
    const searchParams = new URLSearchParams();
    searchParams.set('limit', String(limit));
    searchParams.set('skip', String(skip));
    if (sortBy) searchParams.set('sortBy', sortBy);
    if (order) searchParams.set('order', order);
    url = `${API_BASE}/products?${searchParams}`;
  }

  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || 'Ошибка загрузки товаров');
  }

  return data;
}

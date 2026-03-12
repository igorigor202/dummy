import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import {
  loadProducts,
  setSearch,
  setSort,
  setPage,
  setLimit,
  addLocalProduct,
} from '../store/productsSlice';
import type { SortField } from '../store/productsSlice';
import type { Product } from '../types';
import { formatPrice } from '../utils/format';
import { SEARCH_DEBOUNCE_MS } from '../constants';

export function useProducts() {
  const dispatch = useAppDispatch();
  const state = useAppSelector((s) => s.products);
  const [searchInput, setSearchInput] = useState(state.search);

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(setSearch(searchInput));
    }, SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [searchInput, dispatch]);

  useEffect(() => {
    dispatch(loadProducts({}));
  }, [dispatch, state.search, state.page, state.limit, state.sortBy, state.sortOrder]);

  const handleSort = (field: SortField) => {
    dispatch(setSort({ field }));
  };

  const handleAddProduct = (product: Omit<Product, 'id'>) => {
    dispatch(addLocalProduct(product));
  };

  return {
    ...state,
    searchInput,
    setSearchInput,
    handleSort,
    handleAddProduct,
    formatPrice,
    setPage: (p: number) => dispatch(setPage(p)),
    setLimit: (l: number) => dispatch(setLimit(l)),
    refreshProducts: () => dispatch(loadProducts({})),
  };
}

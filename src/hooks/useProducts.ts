import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './useStore';
import { fetchProducts, fetchCategories, setCategory, setPage, setSearch } from '../store/slices/productsSlice';

export const useProducts = () => {
  const dispatch = useAppDispatch();
  const { products, categories, total, loading, error, selectedCategory, currentPage, limit, searchQuery } = useAppSelector(s => s.products);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const skip = (currentPage - 1) * limit;
    dispatch(fetchProducts({ category: selectedCategory, skip, limit, search: searchQuery }));
  }, [dispatch, selectedCategory, currentPage, limit, searchQuery]);

  const totalPages = Math.ceil(total / limit);

  const changeCategory = useCallback((cat: string) => dispatch(setCategory(cat)), [dispatch]);
  const changePage = useCallback((page: number) => dispatch(setPage(page)), [dispatch]);
  const changeSearch = useCallback((q: string) => dispatch(setSearch(q)), [dispatch]);

  return { products, categories, total, loading, error, selectedCategory, currentPage, totalPages, limit, searchQuery, changeCategory, changePage, changeSearch };
};

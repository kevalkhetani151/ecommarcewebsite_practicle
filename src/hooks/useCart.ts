import { useCallback } from 'react';
import { useAppDispatch, useAppSelector } from './useStore';
import { addToCart, removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice';
import { Product } from '../types';

export const useCart = () => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(s => s.cart);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const add = useCallback((product: Product) => dispatch(addToCart(product)), [dispatch]);
  const remove = useCallback((id: number) => dispatch(removeFromCart(id)), [dispatch]);
  const update = useCallback((id: number, quantity: number) => dispatch(updateQuantity({ id, quantity })), [dispatch]);
  const clear = useCallback(() => dispatch(clearCart()), [dispatch]);
  const isInCart = useCallback((id: number) => items.some(i => i.id === id), [items]);
  const getQty = useCallback((id: number) => items.find(i => i.id === id)?.quantity ?? 0, [items]);

  return { items, totalItems, totalPrice, add, remove, update, clear, isInCart, getQty };
};

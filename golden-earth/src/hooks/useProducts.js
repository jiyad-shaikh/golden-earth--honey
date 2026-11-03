import { useEffect, useState } from 'react';
import { getCategories, getFacets, getProduct, getProducts, getRelatedProducts } from '../services/productService.js';

/** Async list with filters. Keeps the previous results on screen while refetching. */
export function useProducts(params) {
  const key = JSON.stringify(params);
  const [state, setState] = useState({ items: [], total: 0, hasMore: false, loading: true, error: null });
  useEffect(() => {
    let live = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    getProducts(JSON.parse(key))
      .then((r) => live && setState({ ...r, loading: false, error: null }))
      .catch((error) => live && setState((s) => ({ ...s, loading: false, error })));
    return () => { live = false; };
  }, [key]);
  return state;
}

export function useCategories() {
  const [cats, setCats] = useState([]);
  useEffect(() => { let live = true; getCategories().then((c) => live && setCats(c)); return () => { live = false; }; }, []);
  return cats;
}

export function useFacets() {
  const [f, setF] = useState({ weights: [] });
  useEffect(() => { let live = true; getFacets().then((x) => live && setF(x)); return () => { live = false; }; }, []);
  return f;
}

export function useProduct(slug) {
  const [s, setS] = useState({ product: null, loading: true });
  useEffect(() => {
    let live = true;
    setS({ product: null, loading: true });
    getProduct(slug).then((product) => live && setS({ product, loading: false })).catch(() => live && setS({ product: null, loading: false }));
    return () => { live = false; };
  }, [slug]);
  return s;
}

export function useRelated(product) {
  const [items, setItems] = useState([]);
  useEffect(() => {
    let live = true;
    if (product) getRelatedProducts(product).then((r) => live && setItems(r));
    return () => { live = false; };
  }, [product]);
  return items;
}

import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";
import { fixtureProducts, type FixtureProduct } from "../data/site";

type BasketItem = FixtureProduct & { quantity: number };
type BasketContextValue = {
  items: BasketItem[];
  count: number;
  addItem: (slug: string) => void;
  removeItem: (slug: string) => void;
  setQuantity: (slug: string, quantity: number) => void;
};

const BasketContext = createContext<BasketContextValue | undefined>(undefined);
const storageKey = "3t.quoteBasket";

function readBasket(): BasketItem[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "{}");
    return fixtureProducts.flatMap(product => {
      const quantity = saved?.[product.slug];
      return Number.isInteger(quantity) && quantity > 0 && quantity <= 999 ? [{ ...product, quantity }] : [];
    });
  } catch {
    return [];
  }
}

export function BasketProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState(readBasket);

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(items.map(item => [item.slug, item.quantity]))));
    } catch {
      // The basket also works in memory when browser storage is disabled.
    }
  }, [items]);

  function addItem(slug: string) {
    const product = fixtureProducts.find(item => item.slug === slug);
    if (product) setItems(current => current.some(item => item.slug === slug) ? current : [...current, { ...product, quantity: 1 }]);
  }

  function setQuantity(slug: string, quantity: number) {
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 999) return;
    setItems(current => current.map(item => item.slug === slug ? { ...item, quantity } : item));
  }

  function removeItem(slug: string) {
    setItems(current => current.filter(item => item.slug !== slug));
  }

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  return (
    <BasketContext.Provider value={{ items, count, addItem, removeItem, setQuantity }}>
      {children}
    </BasketContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBasket() {
  const context = useContext(BasketContext);
  if (!context) throw new Error("useBasket must be used within BasketProvider");
  return context;
}

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type PropsWithChildren,
} from "react";
import { fixtureProducts, type FixtureProduct } from "../data/site";

type BasketContextValue = {
  items: FixtureProduct[];
  addItem: (slug: string) => void;
  removeItem: (slug: string) => void;
};

const BasketContext = createContext<BasketContextValue | undefined>(undefined);

export function BasketProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<FixtureProduct[]>([]);

  const addItem = useCallback((slug: string) => {
    const product = fixtureProducts.find((item) => item.slug === slug);
    if (product) {
      setItems((current) =>
        current.some((item) => item.slug === slug)
          ? current
          : [...current, product],
      );
    }
  }, []);

  const removeItem = useCallback((slug: string) => {
    setItems((current) => current.filter((item) => item.slug !== slug));
  }, []);

  const value = useMemo(
    () => ({ items, addItem, removeItem }),
    [items, addItem, removeItem],
  );

  return (
    <BasketContext.Provider value={value}>{children}</BasketContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useBasket() {
  const context = useContext(BasketContext);
  if (!context) {
    throw new Error("useBasket must be used within BasketProvider");
  }
  return context;
}

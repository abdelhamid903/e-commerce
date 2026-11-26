"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { GetallCartItems } from "@/app/actions/cart";
import type { ReactNode } from "react";

type CartContextValue = {
  numCartItems: number;
  refreshCartCount: () => Promise<void>;
};

export const CartContext = createContext<CartContextValue>({
  numCartItems: 0,
  refreshCartCount: async () => {},
});

export default function CartContextProvider({ children }: { children: ReactNode }) {
  const [numCartItems, setNumCartItems] = useState(0);
  const { status } = useSession();

  const refreshCartCount = useCallback(async () => {
    try {
      const cart = (await GetallCartItems()) as {
        numOfCartItems?: number;
        data?: { products?: { count?: number }[] };
      };
      const count = cart.numOfCartItems ?? cart.data?.products?.reduce(
        (total, item) => total + (item.count ?? 0),
        0,
      ) ?? 0;
      setNumCartItems(count);
    } catch {
      setNumCartItems(0);
    }
  }, []);

  useEffect(() => {
    if (status === "authenticated") {
      // The async action synchronizes the badge with the user's cart.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      void refreshCartCount();
    } else if (status === "unauthenticated") {
      setNumCartItems(0);
    }
  }, [refreshCartCount, status]);

  return (
    <CartContext.Provider value={{ numCartItems, refreshCartCount }}>
      {children}
    </CartContext.Provider>
  );
}

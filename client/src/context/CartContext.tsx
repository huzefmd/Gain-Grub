import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
} from "react";
import type { MenuItem } from "@/data/menu";

export type PaymentMethod = "COD" | "ONLINE";

export interface CartLine {
  item: MenuItem;
  quantity: number;
}

interface Address {
  name: string;
  phone: string;
  line1: string;
}

interface OrderRecord {
  id: string;
  createdAt: string;
  status: "Pending" | "Preparing" | "Delivered";
  lines: CartLine[];
  total: number;
  address: Address;
  paymentMethod: PaymentMethod;
}

interface CartState {
  lines: CartLine[];
  address: Address;
  paymentMethod: PaymentMethod;
}

type Action =
  | { type: "ADD"; item: MenuItem; quantity?: number }
  | { type: "REMOVE"; id: string }
  | { type: "SET_QTY"; id: string; quantity: number }
  | { type: "SET_ADDRESS"; address: Address }
  | { type: "SET_PAYMENT"; method: PaymentMethod }
  | { type: "CLEAR" };

const initialState: CartState = {
  lines: [],
  address: { name: "", phone: "", line1: "" },
  paymentMethod: "COD",
};

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD": {
      const qty = action.quantity ?? 1;
      const existing = state.lines.find((l) => l.item.id === action.item.id);
      if (existing) {
        return {
          ...state,
          lines: state.lines.map((l) =>
            l.item.id === action.item.id
              ? { ...l, quantity: l.quantity + qty }
              : l
          ),
        };
      }
      return {
        ...state,
        lines: [...state.lines, { item: action.item, quantity: qty }],
      };
    }
    case "REMOVE":
      return {
        ...state,
        lines: state.lines.filter((l) => l.item.id !== action.id),
      };
    case "SET_QTY":
      return {
        ...state,
        lines: state.lines
          .map((l) =>
            l.item.id === action.id ? { ...l, quantity: action.quantity } : l
          )
          .filter((l) => l.quantity > 0),
      };
    case "SET_ADDRESS":
      return { ...state, address: action.address };
    case "SET_PAYMENT":
      return { ...state, paymentMethod: action.method };
    case "CLEAR":
      return initialState;
  }
}

const CartContext = createContext<{
  state: CartState;
  subtotal: number;
  itemCount: number;
  add: (item: MenuItem, quantity?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, quantity: number) => void;
  setAddress: (address: Address) => void;
  setPayment: (method: PaymentMethod) => void;
  placeOrder: () => { ok: boolean; error?: string };
  clearCart: () => void;
}>({
  state: initialState,
  subtotal: 0,
  itemCount: 0,
  add: () => {},
  remove: () => {},
  setQty: () => {},
  setAddress: () => {},
  setPayment: () => {},
  placeOrder: () => ({ ok: false }),
  clearCart: () => {},
});

const CART_KEY = "ppp_cart";
const ORDERS_KEY = "ppp_orders";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState, (init) => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? (JSON.parse(saved) as CartState) : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(state));
  }, [state]);

  const subtotal = useMemo(
    () => state.lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0),
    [state.lines]
  );
  const itemCount = useMemo(
    () => state.lines.reduce((sum, l) => sum + l.quantity, 0),
    [state.lines]
  );

  const placeOrder = () => {
    if (!state.address.name || !state.address.phone || !state.address.line1) {
      return { ok: false, error: "Please complete your address details" };
    }
    const order: OrderRecord = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      status: "Pending",
      lines: state.lines,
      total: subtotal,
      address: state.address,
      paymentMethod: state.paymentMethod,
    };
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const orders = raw ? (JSON.parse(raw) as OrderRecord[]) : [];
      orders.unshift(order);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
      localStorage.removeItem(CART_KEY);
      dispatch({ type: "CLEAR" });
      return { ok: true };
    } catch (e) {
      return { ok: false, error: "Failed to save order" };
    }
  };

  const clearCart = () => {
    localStorage.removeItem(CART_KEY);
    dispatch({ type: "CLEAR" });
  };

  const value = {
    state,
    subtotal,
    itemCount,
    add: (item: MenuItem, quantity?: number) =>
      dispatch({ type: "ADD", item, quantity }),
    remove: (id: string) => dispatch({ type: "REMOVE", id }),
    setQty: (id: string, quantity: number) =>
      dispatch({ type: "SET_QTY", id, quantity }),
    setAddress: (address: Address) =>
      dispatch({ type: "SET_ADDRESS", address }),
    setPayment: (method: PaymentMethod) =>
      dispatch({ type: "SET_PAYMENT", method }),
    placeOrder,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

import { menuItems, categories, type MenuItem } from "@/data/menu";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

interface MenuGridProps {
  filter?: string;
}

const Macro = ({ label, value, unit }: { label: string; value: number; unit: string }) => (
  <div className="text-xs text-muted-foreground"><span className="font-medium text-foreground">{label}:</span> {value}{unit}</div>
);

const MenuGrid = ({ filter }: MenuGridProps) => {
  const { add } = useCart();
  const [qty, setQty] = useState<Record<string, number>>({});

  const grouped = categories
    .map((cat) => ({
      cat,
      items: menuItems.filter((m) => (filter && filter !== "All" ? m.category === filter : true) && (m.category === cat)),
    }))
    .filter((g) => g.items.length > 0);

  const handleAdd = (item: MenuItem) => {
    const n = Math.max(1, qty[item.id] ?? 1);
    add(item, n);
  };

  return (
    <div className="space-y-10">
      {grouped.map(({ cat, items }) => (
        <section key={cat}>
          <h3 className="mb-4 text-xl font-semibold">{cat}</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <Card key={item.id} className="overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-lg">{item.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <img src={item.image} alt={`${item.name} high-protein meal`} className="mb-3 h-40 w-full rounded-md object-cover" loading="lazy" />
                  <div className="mb-2 text-sm text-muted-foreground">{item.calories} kcal • ₹{item.price.toFixed(0)}</div>
                  <div className="grid grid-cols-3 gap-2">
                    <Macro label="Protein" value={item.protein} unit="g" />
                    <Macro label="Carbs" value={item.carbs} unit="g" />
                    <Macro label="Fats" value={item.fats} unit="g" />
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Button size="sm" variant="outline" onClick={() => setQty((q) => ({ ...q, [item.id]: Math.max(1, (q[item.id] ?? 1) - 1) }))}>-</Button>
                    <div className="w-8 text-center text-sm">{qty[item.id] ?? 1}</div>
                    <Button size="sm" variant="outline" onClick={() => setQty((q) => ({ ...q, [item.id]: (q[item.id] ?? 1) + 1 }))}>+</Button>
                  </div>
                  <Button onClick={() => handleAdd(item)} variant="secondary">Add to Cart</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default MenuGrid;

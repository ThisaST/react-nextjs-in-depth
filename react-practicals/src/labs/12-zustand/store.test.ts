import { catalog } from "./catalog";
import { checkoutSummary, selectCount, selectTotal, useCartStore } from "./store";

const [coffee, croissant] = catalog;

// A store is plain JavaScript: test it without rendering anything.
describe("useCartStore", () => {
  beforeEach(() => useCartStore.setState({ items: [] }));

  it("adds a product, then increments its qty", () => {
    const { add } = useCartStore.getState();
    add(coffee);
    add(coffee);
    expect(useCartStore.getState().items).toEqual([{ ...coffee, qty: 2 }]);
  });

  it("derives count and total with selectors", () => {
    const { add } = useCartStore.getState();
    add(coffee);
    add(croissant);
    add(croissant);
    const s = useCartStore.getState();
    expect(selectCount(s)).toBe(3);
    expect(selectTotal(s)).toBe(coffee.price + 2 * croissant.price);
    expect(checkoutSummary()).toBe(`3 items · $${coffee.price + 2 * croissant.price}`);
  });

  it("removes the line when qty reaches 0", () => {
    const { add, remove } = useCartStore.getState();
    add(coffee);
    remove(coffee.id);
    expect(useCartStore.getState().items).toEqual([]);
  });

  it("persists the items to localStorage", () => {
    useCartStore.getState().add(coffee);
    const saved = JSON.parse(localStorage.getItem("tiqri-cafe-cart") ?? "{}");
    expect(saved.state.items).toHaveLength(1);
  });
});

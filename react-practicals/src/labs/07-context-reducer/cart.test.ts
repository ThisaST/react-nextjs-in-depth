import { cartReducer } from "./cart";

const coffee = { id: 1, name: "Coffee", price: 4 };

// Reducers are pure functions → the easiest code in your app to test.
describe("cartReducer", () => {
  it("adds a new product with qty 1", () => {
    expect(cartReducer([], { type: "add", product: coffee })).toEqual([{ ...coffee, qty: 1 }]);
  });

  it("increments qty for an existing product", () => {
    const state = [{ ...coffee, qty: 1 }];
    expect(cartReducer(state, { type: "add", product: coffee })[0].qty).toBe(2);
  });

  it("removes the item when qty reaches 0", () => {
    expect(cartReducer([{ ...coffee, qty: 1 }], { type: "remove", id: 1 })).toEqual([]);
  });

  it("never mutates the previous state", () => {
    const state = Object.freeze([Object.freeze({ ...coffee, qty: 1 })]);
    expect(() => cartReducer(state as never, { type: "add", product: coffee })).not.toThrow();
  });
});

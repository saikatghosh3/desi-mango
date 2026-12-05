import { create } from 'zustand';

export const useCartStore = create((set) => ({
	items: [],
	isCartOpen: false,
	isReviewOpen: false,
	isContactOpen: false,
	openCart: () => set({ isCartOpen: true, isReviewOpen: false, isContactOpen: false }),
	closeCart: () => set({ isCartOpen: false }),
	toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen, isReviewOpen: false, isContactOpen: false })),
	openReview: () => set({ isReviewOpen: true, isCartOpen: false, isContactOpen: false }),
	closeReview: () => set({ isReviewOpen: false }),
	openContact: () => set({ isContactOpen: true, isCartOpen: false, isReviewOpen: false }),
	closeContact: () => set({ isContactOpen: false }),
	addItem: (item) =>
		set((state) => {
			const existingItem = state.items.find((i) => i._id === item._id);
			if (existingItem) {
				return {
					items: state.items.map((i) =>
						i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i,
					),
				};
			}
			return {
				items: [...state.items, { ...item, quantity: 1 }],
			};
		}),
	toggleProduct: (product) =>
		set((state) => {
			const exists = state.items.find((i) => i._id === product._id);
			if (exists) {
				return {
					items: state.items.filter((i) => i._id !== product._id),
				};
			}
			return {
				items: [...state.items, { ...product, quantity: 1 }],
			};
		}),
	updateDelta: (id, delta) =>
		set((state) => ({
			items: state.items.map((i) =>
				i._id === id ? { ...i, quantity: Math.max(1, i.quantity + delta) } : i,
			),
		})),
	increment: (id) =>
		set((state) => ({
			items: state.items.map((i) => (i._id === id ? { ...i, quantity: i.quantity + 1 } : i)),
		})),
	decrement: (id) =>
		set((state) => ({
			items: state.items.map((i) =>
				i._id === id ? { ...i, quantity: Math.max(1, i.quantity - 1) } : i,
			),
		})),
	removeItem: (id) =>
		set((state) => ({
			items: state.items.filter((i) => i._id !== id),
		})),
	updateQuantity: (id, quantity) =>
		set((state) => ({
			items: state.items.map((i) =>
				i._id === id || i.id === id ? { ...i, quantity: Math.max(1, quantity) } : i,
			),
		})),
	clearCart: () => set({ items: [] }),
	getTotal: () =>
		set((state) => ({
			total: state.items.reduce((acc, item) => acc + item.price * item.quantity, 0),
		})),
	getTotalQuantity: () =>
		set((state) => ({
			totalQuantity: state.items.reduce((acc, item) => acc + item.quantity, 0),
		})),
}));

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Ticket } from "lucide-react";
import { CartItem } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, size: string, change: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"form" | "success">("form");
  const [shippingAddress, setShippingAddress] = useState({
    name: "",
    email: "",
    address: "",
  });

  const handleApplyPromo = () => {
    setPromoError(null);
    if (promoCode.trim().toUpperCase() === "WTF15") {
      setDiscountPercent(15);
      setAppliedPromo("WTF15");
      setPromoCode("");
    } else {
      setPromoError("Invalid Code. Try 'WTF15' for 15% off.");
    }
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const total = subtotal - discountAmount;

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCheckoutError(null);
    if (!shippingAddress.name || !shippingAddress.email || !shippingAddress.address) {
      setCheckoutError("Please complete all shipping address fields.");
      return;
    }
    setCheckoutStep("success");
    setTimeout(() => {
      // Clear cart on checkout success
      onClearCart();
      setIsCheckingOut(false);
      setCheckoutStep("form");
      onClose();
    }, 4000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop Blur Overlay */}
          <motion.div
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer Sheet Container */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              className="w-screen max-w-md bg-white border-l border-zinc-200 text-zinc-900 flex flex-col shadow-2xl relative"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
            >
              
              {/* Header Panel */}
              <div className="p-6 border-b border-zinc-150 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag size={18} className="text-accent" />
                  <span className="font-sans font-black tracking-widest text-sm uppercase text-zinc-950">YOUR BAG</span>
                  <span className="text-[10px] font-mono bg-zinc-50 border border-zinc-200 text-zinc-500 px-2 py-0.5 rounded font-bold">
                    {cartItems.reduce((sum, item) => sum + item.quantity, 0)} ITEMS
                  </span>
                </div>
                <button
                  id="close-cart-btn"
                  onClick={onClose}
                  className="text-zinc-400 hover:text-zinc-900 p-1"
                  data-cursor="hover"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Cart Content Area */}
              <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="w-16 h-16 bg-zinc-50 border border-zinc-200 rounded-full flex items-center justify-center text-zinc-400 mb-4 animate-pulse shadow-sm">
                      <ShoppingBag size={24} />
                    </div>
                    <p className="text-sm font-mono uppercase tracking-wider text-zinc-500 font-bold">Your bag is empty</p>
                    <p className="text-xs text-zinc-600 mt-2 max-w-xs font-sans font-light">
                      Add items from our premium collections to secure exclusive drops.
                    </p>
                    <button
                      onClick={onClose}
                      className="mt-6 bg-zinc-950 hover:bg-accent text-white px-6 py-2.5 rounded-full text-[10px] font-mono font-bold tracking-widest uppercase transition-all shadow-md"
                    >
                      BROWSE ARRIVALS
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {cartItems.map((item) => (
                      <div
                        key={`${item.product.id}-${item.selectedSize}`}
                        className="flex gap-4 pb-6 border-b border-zinc-150"
                      >
                        {/* Img */}
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-16 h-22 object-cover rounded bg-zinc-50 border border-zinc-200 flex-shrink-0 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                        {/* Body Details */}
                        <div className="flex-1 min-w-0 text-left">
                          <h4 className="text-xs font-sans font-black text-zinc-950 uppercase truncate">
                            {item.product.name}
                          </h4>
                          <p className="text-[10px] font-mono text-zinc-500 mt-0.5">
                            SIZE: <span className="text-zinc-900 font-bold">{item.selectedSize}</span>
                          </p>
                          <p className="text-xs font-mono font-bold text-accent mt-2">
                            ${item.product.price}
                          </p>

                          {/* Control Quantity Row */}
                          <div className="flex items-center justify-between mt-3">
                            <div className="flex items-center border border-zinc-200 rounded overflow-hidden shadow-sm">
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, -1)}
                                className="p-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900"
                                data-cursor="hover"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="px-2.5 py-0.5 text-xs font-mono text-zinc-900 font-bold bg-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, 1)}
                                className="p-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-500 hover:text-zinc-900"
                                data-cursor="hover"
                              >
                                <Plus size={11} />
                              </button>
                            </div>
                            <button
                              onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                              className="text-zinc-400 hover:text-red-500 p-1 transition-colors"
                              data-cursor="hover"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Promo Coupon Module */}
                    <div className="bg-zinc-50/60 border border-zinc-200 p-4 rounded text-left shadow-sm">
                      <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1 font-bold">
                        <Ticket size={11} className="text-accent" /> HAVE A PROMO CODE?
                      </p>
                      
                      {!appliedPromo ? (
                        <div className="space-y-2 mt-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="WTF15"
                              value={promoCode}
                              onChange={(e) => setPromoCode(e.target.value)}
                              className="bg-white border border-zinc-200 text-xs px-3 py-2 rounded focus:outline-none focus:border-accent font-mono flex-1 uppercase text-zinc-900 shadow-inner"
                            />
                            <button
                              onClick={handleApplyPromo}
                              className="bg-zinc-950 hover:bg-accent hover:text-white text-white px-4 py-2 rounded text-[10px] font-mono font-bold uppercase transition-all shadow-md"
                            >
                              APPLY
                            </button>
                          </div>
                          {promoError && (
                            <p className="text-[10px] font-mono text-red-500 font-semibold">{promoError}</p>
                          )}
                        </div>
                      ) : (
                        <div className="flex items-center justify-between bg-white border border-zinc-200 px-3 py-2 rounded mt-2 shadow-sm">
                          <span className="text-[10px] font-mono text-emerald-600 font-bold uppercase">
                            CODE APPLIED: {appliedPromo} (-15%)
                          </span>
                          <button
                            onClick={() => {
                              setDiscountPercent(0);
                              setAppliedPromo(null);
                            }}
                            className="text-zinc-500 hover:text-zinc-950 text-xs font-mono font-bold uppercase"
                          >
                            REMOVE
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Pricing Subtotal & Checkout Module */}
              {cartItems.length > 0 && (
                <div className="bg-white border-t border-zinc-200 p-6 flex flex-col gap-4 shadow-2xl">
                  {/* Ledger lines */}
                  <div className="space-y-2 text-xs font-mono text-left">
                    <div className="flex justify-between">
                      <span className="text-zinc-500 uppercase font-semibold">SUBTOTAL</span>
                      <span className="text-zinc-800 font-bold">${subtotal}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between">
                        <span className="text-emerald-600 uppercase font-bold">15% PROMO DISCOUNT</span>
                        <span className="text-emerald-600 font-bold">-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-zinc-500 uppercase font-semibold">EXPRESS SHIPPING</span>
                      <span className="text-emerald-600 uppercase font-bold">FREE</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-zinc-200 text-sm font-bold">
                      <span className="text-zinc-900 uppercase">ESTIMATED TOTAL</span>
                      <span className="text-secondary font-black">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Complete Order trigger */}
                  <button
                    onClick={() => setIsCheckingOut(true)}
                    className="w-full bg-zinc-950 hover:bg-accent text-white py-4 rounded-full text-[10px] font-mono font-black tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg"
                    data-cursor="hover"
                  >
                    <span>SECURE CHECKOUT</span>
                    <ArrowRight size={13} />
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-[9px] font-mono text-zinc-500 uppercase tracking-widest font-semibold">
                    <ShieldCheck size={11} className="text-zinc-400" />
                    <span>SECURED WITH ADVANCED 256-BIT CRYPTO RESISTANCE</span>
                  </div>
                </div>
              )}

              {/* Checkout modal overlay inside the drawer */}
              {isCheckingOut && (
                <div className="absolute inset-0 bg-white z-30 flex flex-col p-6 overflow-y-auto text-zinc-900">
                  <div className="flex items-center justify-between pb-4 border-b border-zinc-200 mb-6">
                    <h3 className="font-sans font-black text-zinc-950 uppercase tracking-wider text-sm">SECURE PRE-ORDER</h3>
                    <button
                      onClick={() => setIsCheckingOut(false)}
                      className="text-zinc-500 hover:text-zinc-950 font-mono text-xs uppercase font-bold"
                    >
                      CANCEL
                    </button>
                  </div>

                  {checkoutStep === "form" ? (
                    <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col justify-between text-left">
                      <div className="space-y-4">
                        <div className="bg-secondary/5 p-4 border border-secondary/15 rounded font-mono text-[11px] mb-4 text-secondary leading-relaxed font-semibold">
                          <p className="text-accent font-black uppercase mb-1">BATCH DROP SECURED</p>
                          Your items are reserved for 10 minutes. Complete shipping address below to finalize checkout. No payment needed for pre-release reservation.
                        </div>

                        {checkoutError && (
                          <p className="text-[10px] font-mono text-red-500 font-bold uppercase">{checkoutError}</p>
                        )}

                        <div>
                          <label className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">FULL NAME</label>
                          <input
                            required
                            type="text"
                            placeholder="John Doe"
                            value={shippingAddress.name}
                            onChange={(e) => setShippingAddress({ ...shippingAddress, name: e.target.value })}
                            className="w-full bg-zinc-50 border border-zinc-200 text-sm px-4 py-3 rounded text-zinc-900 focus:outline-none focus:border-accent shadow-inner"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">EMAIL ADRESSE</label>
                          <input
                            required
                            type="email"
                            placeholder="john@example.com"
                            value={shippingAddress.email}
                            onChange={(e) => setShippingAddress({ ...shippingAddress, email: e.target.value })}
                            className="w-full bg-zinc-50 border border-zinc-200 text-sm px-4 py-3 rounded text-zinc-900 focus:outline-none focus:border-accent shadow-inner"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1.5 font-bold">SHIPPING ADDRESS</label>
                          <textarea
                            required
                            rows={3}
                            placeholder="123 Luxury Avenue, Tokyo, Japan"
                            value={shippingAddress.address}
                            onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                            className="w-full bg-zinc-50 border border-zinc-200 text-sm px-4 py-3 rounded text-zinc-900 focus:outline-none focus:border-accent resize-none shadow-inner"
                          />
                        </div>
                      </div>

                      <div className="pt-8 border-t border-zinc-200 mt-8">
                        <button
                          type="submit"
                          className="w-full bg-accent text-white hover:bg-accent-hover py-4 rounded-full text-[10px] font-mono font-black tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 shadow-md"
                        >
                          <span>COMPLETE SECURE RESERVATION</span>
                          <ArrowRight size={13} />
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-600 mb-6 animate-bounce shadow-sm">
                        <ShieldCheck size={32} />
                      </div>
                      
                      <h4 className="text-xl font-sans font-black text-zinc-950 uppercase tracking-tight">PRE-ORDER COMPLETE</h4>
                      <p className="text-xs text-zinc-600 font-light max-w-xs mt-3 leading-relaxed">
                        Thank you, <span className="text-zinc-950 font-bold">{shippingAddress.name}</span>! We have secured your streetwear capsule items under order batch code <span className="font-mono text-accent font-bold">WTF-{Math.floor(100000 + Math.random() * 900000)}</span>.
                      </p>
                      
                      <div className="bg-zinc-50 border border-zinc-200 p-4 rounded font-mono text-[10px] mt-8 text-zinc-600 uppercase tracking-wider text-left max-w-xs w-full shadow-sm">
                        <p className="text-zinc-800 font-bold mb-2">WHAT HAPPENS NEXT?</p>
                        <ul className="space-y-1.5 list-none">
                          <li>• Invoice summary dispatched to {shippingAddress.email}</li>
                          <li>• Parcel shipped within 24 hours</li>
                          <li>• Live GPS tracking link active soon</li>
                        </ul>
                      </div>

                      <div className="mt-8 text-zinc-400 font-mono text-[9px] uppercase tracking-widest animate-pulse font-bold">
                        Redirecting to storefront...
                      </div>
                    </div>
                  )}
                </div>
              )}

            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_STORES,
  INITIAL_PRODUCTS,
  INITIAL_COMBOS,
  CUSTOM_CAKE_OPTIONS,
  INITIAL_ORDERS,
  INITIAL_INVENTORY,
  INITIAL_RECIPES,
  INITIAL_SUPPLIERS,
  INITIAL_COUPONS,
  INITIAL_REVIEWS,
  INITIAL_SUPPORT_TICKETS
} from '../data/sampleData';

const BakeryContext = createContext();

export const BakeryProvider = ({ children }) => {
  // Application Roles: CUSTOMER | STAFF | ADMIN
  const [currentRole, setCurrentRole] = useState('CUSTOMER');

  // Selected Store
  const [stores, setStores] = useState(INITIAL_STORES);
  const [selectedStore, setSelectedStore] = useState(INITIAL_STORES[0]);

  // Catalog & Data
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [combos, setCombos] = useState(INITIAL_COMBOS);
  const [customOptions, setCustomOptions] = useState(CUSTOM_CAKE_OPTIONS);

  // Cart State
  const [cart, setCart] = useState([
    {
      id: 'cart-init-1',
      productId: 'prod-1',
      name: 'Chocolate Truffle Cake',
      selectedWeight: '1 KG',
      price: 1199,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      isEggless: true
    },
    {
      id: 'cart-init-2',
      productId: 'prod-4',
      name: 'Red Velvet Pastry',
      price: 120,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?auto=format&fit=crop&w=800&q=80',
      options: ['Extra Cream (+₹20)']
    }
  ]);

  // Checkout State
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [redeemedPoints, setRedeemedPoints] = useState(0);

  // Orders State
  const [orders, setOrders] = useState(INITIAL_ORDERS);

  // Inventory & Operations
  const [inventory, setInventory] = useState(INITIAL_INVENTORY);
  const [recipes, setRecipes] = useState(INITIAL_RECIPES);
  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
  const [coupons, setCoupons] = useState(INITIAL_COUPONS);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [supportTickets, setSupportTickets] = useState(INITIAL_SUPPORT_TICKETS);

  // User Profile
  const [userProfile, setUserProfile] = useState({
    name: 'Rahul Sharma',
    mobile: '+91 98765 11111',
    email: 'rahul.s@example.com',
    rewardPoints: 850,
    birthday: '1998-11-10',
    savedAddresses: [
      { id: 'addr-1', label: 'Home', flatNo: '402, Sunshine Apts', street: 'Veerbhadra Nagar', area: 'Baner', city: 'Pune', pincode: '411045' },
      { id: 'addr-2', label: 'Work', flatNo: 'Tower B, 5th Floor', street: 'Cybercity IT Park', area: 'Magarpatta', city: 'Pune', pincode: '411028' }
    ]
  });

  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const login = (userData) => {
    setUserProfile((prev) => ({
      ...prev,
      ...userData,
      name: userData.name || prev.name,
      email: userData.email || prev.email,
      mobile: userData.mobile || prev.mobile
    }));
    setIsAuthenticated(true);
    return { success: true };
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  const register = (userData) => {
    setUserProfile((prev) => ({
      ...prev,
      ...userData,
      rewardPoints: 100 // Welcome bonus 100 points!
    }));
    setIsAuthenticated(true);
    return { success: true };
  };

  const [favorites, setFavorites] = useState(['prod-1', 'prod-4', 'prod-8']);

  // Role Switcher
  const switchRole = (role) => setCurrentRole(role);

  // Store Switcher
  const changeStore = (storeId) => {
    const found = stores.find((s) => s.id === storeId);
    if (found) setSelectedStore(found);
  };

  // Custom Cake Price Calculation Formula
  const calculateCustomCakePrice = (specs) => {
    const sizeObj = customOptions.sizes.find((s) => s.id === specs.sizeId) || customOptions.sizes[0];
    const flavorObj = customOptions.flavors.find((f) => f.id === specs.flavorId) || customOptions.flavors[0];
    const shapeObj = customOptions.shapes.find((sh) => sh.id === specs.shapeId) || customOptions.shapes[0];
    const frostingObj = customOptions.frostings.find((fr) => fr.id === specs.frostingId) || customOptions.frostings[0];
    
    let base = sizeObj.price;
    base += flavorObj.extraPrice;
    base += shapeObj.extraPrice;
    base += frostingObj.extraPrice;

    // Decorations
    if (specs.decorations && Array.isArray(specs.decorations)) {
      specs.decorations.forEach((decId) => {
        const decObj = customOptions.decorations.find((d) => d.id === decId);
        if (decObj) base += decObj.price;
      });
    }

    if (specs.hasPhoto) base += customOptions.photoPrintPrice;
    if (specs.addCard) base += customOptions.addCardPrice;

    return base;
  };

  // Cart Functions
  const addToCart = (item) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (ci) => ci.productId === item.productId && JSON.stringify(ci.customization) === JSON.stringify(item.customization) && ci.selectedWeight === item.selectedWeight
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += item.quantity || 1;
        return updated;
      }
      return [...prev, { ...item, id: `cart-${Date.now()}` }];
    });
  };

  const updateCartQuantity = (cartItemId, delta) => {
    setCart((prev) =>
      prev
        .map((ci) => {
          if (ci.id === cartItemId) {
            const newQty = ci.quantity + delta;
            return newQty > 0 ? { ...ci, quantity: newQty } : null;
          }
          return ci;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((ci) => ci.id !== cartItemId));
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setRedeemedPoints(0);
  };

  // Calculations
  const getSubtotal = () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const getDiscount = () => {
    const subtotal = getSubtotal();
    let discount = 0;
    if (appliedCoupon) {
      if (appliedCoupon.discountType === 'FLAT') {
        discount = appliedCoupon.discountValue;
      } else if (appliedCoupon.discountType === 'PERCENTAGE') {
        discount = Math.round((subtotal * appliedCoupon.discountValue) / 100);
        if (appliedCoupon.maxDiscount && discount > appliedCoupon.maxDiscount) {
          discount = appliedCoupon.maxDiscount;
        }
      }
    }
    // Points redemption: 500 points = ₹50
    if (redeemedPoints > 0) {
      discount += Math.floor(redeemedPoints / 10);
    }
    return Math.min(discount, subtotal);
  };

  const getDeliveryFee = (orderType) => (orderType === 'DELIVERY' ? selectedStore.deliveryFee : 0);

  const getTax = () => {
    const subtotal = getSubtotal();
    const discount = getDiscount();
    const taxable = Math.max(0, subtotal - discount);
    return Math.round(taxable * 0.05); // 5% GST
  };

  const getTotal = (orderType = 'DELIVERY') => {
    const subtotal = getSubtotal();
    const discount = getDiscount();
    const delivery = getDeliveryFee(orderType);
    const tax = getTax();
    return Math.max(0, subtotal - discount + delivery + tax);
  };

  const applyCouponCode = (code) => {
    const codeUpper = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code === codeUpper && c.status === 'ACTIVE');
    if (!found) {
      return { success: false, message: 'Invalid or expired promo code.' };
    }
    const subtotal = getSubtotal();
    if (subtotal < found.minOrderValue) {
      return { success: false, message: `Minimum order value of ₹${found.minOrderValue} required for ${found.code}.` };
    }
    setAppliedCoupon(found);
    return { success: true, message: `Coupon ${found.code} applied successfully!` };
  };

  const removeCoupon = () => setAppliedCoupon(null);

  const toggleRedeemPoints = (points) => {
    if (redeemedPoints > 0) {
      setRedeemedPoints(0);
    } else {
      if (userProfile.rewardPoints >= points) {
        setRedeemedPoints(points);
      }
    }
  };

  // Order Placement
  const placeOrder = (orderData) => {
    const newOrderId = `BAK${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder = {
      id: newOrderId,
      customerName: orderData.customerName || userProfile.name,
      customerPhone: orderData.customerPhone || userProfile.mobile,
      customerEmail: orderData.customerEmail || userProfile.email,
      storeId: selectedStore.id,
      storeName: selectedStore.name,
      orderType: orderData.orderType,
      deliveryAddress: orderData.deliveryAddress || null,
      deliveryDate: orderData.deliveryDate,
      deliveryTimeSlot: orderData.deliveryTimeSlot,
      occasion: orderData.occasion || 'General',
      specialRequest: orderData.specialRequest || '',
      items: cart.map((ci) => ({
        id: `ord-item-${Math.random()}`,
        productName: ci.name,
        isCustomCake: !!ci.isCustomCake,
        customization: ci.customization || null,
        selectedWeight: ci.selectedWeight || null,
        quantity: ci.quantity,
        unitPrice: ci.price
      })),
      subtotal: getSubtotal(),
      discountAmount: getDiscount(),
      appliedCoupon: appliedCoupon ? appliedCoupon.code : null,
      deliveryFee: getDeliveryFee(orderData.orderType),
      taxAmount: getTax(),
      totalAmount: getTotal(orderData.orderType),
      paymentMethod: orderData.paymentMethod || 'UPI',
      paymentGateway: orderData.gateway || 'Sweet Crust Razorpay Gateway',
      paymentStatus: 'PAID',
      transactionId: orderData.transactionId || `pay_SCB_${Date.now().toString().slice(-8)}`,
      status: 'CONFIRMED',
      stages: [
        { name: 'Order Confirmed', completed: true, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) },
        { name: 'Ingredients Prepared', completed: false },
        { name: 'Baking', completed: false },
        { name: 'Decoration', completed: false },
        { name: 'Quality Check', completed: false },
        { name: 'Packed', completed: false },
        { name: 'Ready', completed: false },
        { name: 'Out for Delivery', completed: false },
        { name: 'Delivered', completed: false }
      ],
      createdAt: new Date().toISOString()
    };

    setOrders((prev) => [newOrder, ...prev]);
    // Deduct points if redeemed & add new points (+10 pts per ₹100)
    const earnedPoints = Math.floor(newOrder.totalAmount / 10);
    setUserProfile((prev) => ({
      ...prev,
      rewardPoints: Math.max(0, prev.rewardPoints - redeemedPoints + earnedPoints)
    }));

    // Update store capacity counter
    setStores((prev) =>
      prev.map((s) => (s.id === selectedStore.id ? { ...s, scheduledOrdersCount: s.scheduledOrdersCount + 1 } : s))
    );

    clearCart();
    return newOrder;
  };

  // Staff & Admin Order Operations
  const updateOrderStatus = (orderId, newStatus) => {
    const stageOrder = [
      'CONFIRMED',
      'PREPARING',
      'BAKING',
      'COOLING',
      'FROSTING',
      'DECORATING',
      'QUALITY CHECK',
      'PACKED',
      'READY',
      'OUT FOR DELIVERY',
      'DELIVERED',
      'COMPLETED',
      'CANCELLED'
    ];

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id === orderId) {
          const currentStageIndex = stageOrder.indexOf(newStatus);
          const updatedStages = ord.stages.map((stg, idx) => {
            if (idx <= currentStageIndex) {
              return { ...stg, completed: true, current: idx === currentStageIndex, time: stg.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
            }
            return { ...stg, completed: false, current: false };
          });
          return { ...ord, status: newStatus, stages: updatedStages };
        }
        return ord;
      })
    );
  };

  const updateQualityCheck = (orderId, qcData) => {
    setOrders((prev) =>
      prev.map((ord) =>
        ord.id === orderId
          ? {
              ...ord,
              qualityCheck: qcData
            }
          : ord
      )
    );
  };

  // Admin Product CRUD
  const addProduct = (prodData) => {
    const newProd = {
      ...prodData,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewsCount: 0,
      status: 'ACTIVE'
    };
    setProducts((prev) => [newProd, ...prev]);
  };

  const updateProduct = (prodId, updatedFields) => {
    setProducts((prev) => prev.map((p) => (p.id === prodId ? { ...p, ...updatedFields } : p)));
  };

  const toggleProductStatus = (prodId) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === prodId ? { ...p, status: p.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' } : p))
    );
  };

  // Favorites
  const toggleFavorite = (productId) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
  };

  // Reviews & Support
  const submitReview = (revData) => {
    const newRev = {
      ...revData,
      id: `rev-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    setReviews((prev) => [newRev, ...prev]);
  };

  const submitSupportTicket = (ticketData) => {
    const newTicket = {
      ...ticketData,
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'OPEN',
      createdAt: new Date().toISOString()
    };
    setSupportTickets((prev) => [newTicket, ...prev]);
    return newTicket;
  };

  // Inventory & Wastage
  const updateInventoryStock = (invId, newStock) => {
    setInventory((prev) =>
      prev.map((item) => (item.id === invId ? { ...item, stock: newStock, isLow: newStock <= item.minStock } : item))
    );
  };

  const logWastage = (invId, qty, reason) => {
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === invId) {
          const updatedStock = Math.max(0, item.stock - qty);
          return { ...item, stock: updatedStock, isLow: updatedStock <= item.minStock };
        }
        return item;
      })
    );
  };

  return (
    <BakeryContext.Provider
      value={{
        currentRole,
        switchRole,
        stores,
        selectedStore,
        changeStore,
        products,
        combos,
        customOptions,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        getSubtotal,
        getDiscount,
        getDeliveryFee,
        getTax,
        getTotal,
        appliedCoupon,
        applyCouponCode,
        removeCoupon,
        redeemedPoints,
        toggleRedeemPoints,
        orders,
        placeOrder,
        updateOrderStatus,
        updateQualityCheck,
        calculateCustomCakePrice,
        inventory,
        updateInventoryStock,
        logWastage,
        recipes,
        suppliers,
        coupons,
        reviews,
        submitReview,
        supportTickets,
        submitSupportTicket,
        userProfile,
        setUserProfile,
        isAuthenticated,
        login,
        logout,
        register,
        favorites,
        toggleFavorite,
        addProduct,
        updateProduct,
        toggleProductStatus
      }}
    >
      {children}
    </BakeryContext.Provider>
  );
};

export const useBakery = () => useContext(BakeryContext);

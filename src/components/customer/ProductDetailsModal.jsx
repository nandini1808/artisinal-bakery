import React, { useState, useEffect } from 'react';
import { useBakery } from '../../context/BakeryContext';
import Modal from '../common/Modal';
import RatingStars from '../common/RatingStars';
import StatusBadge from '../common/StatusBadge';
import { ShoppingBag, Minus, Plus, ShieldCheck, AlertCircle } from 'lucide-react';

const ProductDetailsModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useBakery();

  const [selectedWeight, setSelectedWeight] = useState(null);
  const [selectedPack, setSelectedPack] = useState(null);
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      if (product.availableWeights && product.availableWeights.length > 0) {
        setSelectedWeight(product.availableWeights[0]);
      } else {
        setSelectedWeight(null);
      }

      if (product.packSizes && product.packSizes.length > 0) {
        setSelectedPack(product.packSizes[0]);
      } else {
        setSelectedPack(null);
      }

      setSelectedOptions([]);
      setQuantity(1);
    }
  }, [product]);

  if (!product) return null;

  // Compute calculated unit price
  let unitPrice = product.price;
  if (selectedWeight) unitPrice = selectedWeight.price;
  if (selectedPack) unitPrice = selectedPack.price;

  // Add options
  const optionsTotal = selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
  const finalUnitPrice = unitPrice + optionsTotal;
  const totalPrice = finalUnitPrice * quantity;

  const toggleOption = (opt) => {
    if (selectedOptions.some((o) => o.name === opt.name)) {
      setSelectedOptions(selectedOptions.filter((o) => o.name !== opt.name));
    } else {
      setSelectedOptions([...selectedOptions, opt]);
    }
  };

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      name: product.name,
      price: finalUnitPrice,
      quantity,
      image: product.image,
      selectedWeight: selectedWeight ? selectedWeight.label : null,
      selectedPack: selectedPack ? selectedPack.label : null,
      options: selectedOptions.map((o) => `${o.name} (+₹${o.price})`),
      isEggless: product.isEggless
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={product.name} maxWidth="680px">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }} className="product-details-grid">
        
        {/* Left Column: Image & Badges */}
        <div>
          <div style={{ borderRadius: '12px', overflow: 'hidden', height: '240px', backgroundColor: '#FAF6F0', marginBottom: '12px' }}>
            <img
              src={product.image}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80';
              }}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {product.badges && product.badges.map((b, i) => <StatusBadge key={i} type={b} text={b} />)}
          </div>

          {/* Allergens Info */}
          {product.allergens && (
            <div style={{ marginTop: '14px', padding: '10px 12px', backgroundColor: '#FFF8E1', borderRadius: '8px', border: '1px solid #FFE0B2', fontSize: '0.78rem', color: '#E65100' }}>
              <div style={{ fontWeight: '700', marginBottom: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <AlertCircle size={14} /> Allergen Information:
              </div>
              <div>{product.allergens.join(', ')}</div>
            </div>
          )}
        </div>

        {/* Right Column: Details & Customizations */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <RatingStars rating={product.rating} size={16} />
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: '#2D1B18' }}>{product.rating}</span>
              <span style={{ fontSize: '0.8rem', color: '#786C68' }}>({product.reviewsCount} customer reviews)</span>
            </div>

            <p style={{ margin: '0 0 16px 0', fontSize: '0.9rem', color: '#786C68', lineHeight: '1.5' }}>
              {product.description}
            </p>

            {/* Weights Selector */}
            {product.availableWeights && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#2D1B18', marginBottom: '8px' }}>
                  CHOOSE WEIGHT:
                </label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {product.availableWeights.map((w) => (
                    <button
                      key={w.label}
                      onClick={() => setSelectedWeight(w)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        border: selectedWeight?.label === w.label ? '2px solid #C85A32' : '1px solid #D1C7BD',
                        backgroundColor: selectedWeight?.label === w.label ? '#FFF5F2' : '#FFFFFF',
                        color: selectedWeight?.label === w.label ? '#C85A32' : '#2D1B18',
                        fontWeight: '700',
                        fontSize: '0.82rem',
                        cursor: 'pointer'
                      }}
                    >
                      {w.label} — ₹{w.price}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Pack Size Selector */}
            {product.packSizes && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#2D1B18', marginBottom: '8px' }}>
                  PACK SIZE:
                </label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {product.packSizes.map((pk) => (
                    <button
                      key={pk.label}
                      onClick={() => setSelectedPack(pk)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '8px',
                        border: selectedPack?.label === pk.label ? '2px solid #C85A32' : '1px solid #D1C7BD',
                        backgroundColor: selectedPack?.label === pk.label ? '#FFF5F2' : '#FFFFFF',
                        color: selectedPack?.label === pk.label ? '#C85A32' : '#2D1B18',
                        fontWeight: '700',
                        fontSize: '0.82rem',
                        cursor: 'pointer'
                      }}
                    >
                      {pk.label} — ₹{pk.price}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Optional Add-ons */}
            {product.options && (
              <div style={{ marginBottom: '16px' }}>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: '700', color: '#2D1B18', marginBottom: '8px' }}>
                  ADD-ONS:
                </label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {product.options.map((opt) => {
                    const isChecked = selectedOptions.some((o) => o.name === opt.name);
                    return (
                      <label key={opt.name} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', cursor: 'pointer' }}>
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleOption(opt)}
                          style={{ accentColor: '#C85A32' }}
                        />
                        <span>{opt.name} (+₹{opt.price})</span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Ingredients */}
            {product.ingredients && (
              <div style={{ fontSize: '0.8rem', color: '#786C68', marginBottom: '16px' }}>
                <strong>Ingredients:</strong> {product.ingredients.join(', ')}
              </div>
            )}
          </div>

          {/* Quantity & CTA */}
          <div style={{ borderTop: '1px solid #F3E8DC', paddingTop: '16px', marginTop: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#F3E8DC', padding: '4px 8px', borderRadius: '20px' }}>
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  <Minus size={16} color="#2D1B18" />
                </button>
                <span style={{ fontWeight: '800', fontSize: '0.95rem', minWidth: '20px', textAlign: 'center' }}>{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
                >
                  <Plus size={16} color="#2D1B18" />
                </button>
              </div>

              <div>
                <span style={{ fontSize: '0.8rem', color: '#786C68', display: 'block', textAlign: 'right' }}>Total Amount</span>
                <span style={{ fontSize: '1.4rem', fontWeight: '800', color: '#C85A32' }}>₹{totalPrice}</span>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              style={{
                width: '100%',
                backgroundColor: '#C85A32',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '12px',
                padding: '14px',
                fontWeight: '700',
                fontSize: '1rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                boxShadow: '0 4px 14px rgba(200, 90, 50, 0.3)'
              }}
            >
              <ShoppingBag size={18} /> ADD TO CART — ₹{totalPrice}
            </button>
          </div>

        </div>

      </div>
    </Modal>
  );
};

export default ProductDetailsModal;

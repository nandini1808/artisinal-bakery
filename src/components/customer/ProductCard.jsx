import React from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../common/StatusBadge';
import RatingStars from '../common/RatingStars';
import { Heart, Plus } from 'lucide-react';

const ProductCard = ({ product, onSelect }) => {
  const { favorites, toggleFavorite, addToCart } = useBakery();

  const isFav = favorites.includes(product.id);

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
      selectedWeight: product.availableWeights ? product.availableWeights[0].label : null,
      isEggless: product.isEggless
    });
  };

  return (
    <div
      onClick={() => onSelect && onSelect(product)}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '12px',
        border: '1px solid #EAE1D7',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(35, 22, 20, 0.04)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}
      className="product-card-hover"
    >
      {/* Product Image & Badges Overlay */}
      <div style={{ position: 'relative', height: '170px', width: '100%', overflow: 'hidden', backgroundColor: '#F8F3ED' }}>
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?auto=format&fit=crop&w=800&q=80';
          }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s ease' }}
        />
        
        {/* Badges Container */}
        <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', flexDirection: 'column', gap: '3px', zIndex: 2 }}>
          {product.badges && product.badges.slice(0, 2).map((badge, idx) => (
            <StatusBadge key={idx} type={badge} text={badge} />
          ))}
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(product.id);
          }}
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            border: 'none',
            borderRadius: '50%',
            width: '28px',
            height: '28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
            zIndex: 2,
            transition: 'transform 0.15s'
          }}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={14} color={isFav ? '#B84A24' : '#8A7A75'} fill={isFav ? '#B84A24' : 'none'} />
        </button>
      </div>

      {/* Product Card Body */}
      <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
            <RatingStars rating={product.rating} size={12} />
            <span style={{ fontSize: '0.72rem', color: '#8A7A75', fontWeight: '500' }}>
              ({product.reviewsCount})
            </span>
          </div>

          <h3 style={{ margin: '0 0 4px 0', fontSize: '0.94rem', color: '#231614', fontWeight: '700', fontFamily: 'var(--font-serif)', lineHeight: '1.25' }}>
            {product.name}
          </h3>

          <p style={{ margin: '0 0 10px 0', fontSize: '0.76rem', color: '#73615D', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.38' }}>
            {product.description}
          </p>
        </div>

        {/* Card Footer: Price & ADD Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px dashed #EAE1D7', paddingTop: '8px', marginTop: 'auto' }}>
          <div>
            <span style={{ fontSize: '0.68rem', color: '#8A7A75', display: 'block', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price</span>
            <span style={{ fontSize: '1.05rem', fontWeight: '800', color: '#B84A24' }}>
              ₹{product.price}
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            style={{
              backgroundColor: '#B84A24',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '16px',
              padding: '6px 12px',
              fontSize: '0.78rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '3px',
              boxShadow: '0 2px 6px rgba(184, 74, 36, 0.25)',
              transition: 'background 0.15s ease'
            }}
          >
            <Plus size={14} /> ADD
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;

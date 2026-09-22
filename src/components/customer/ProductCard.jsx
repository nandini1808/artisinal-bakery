import React from 'react';
import { useBakery } from '../../context/BakeryContext';
import StatusBadge from '../common/StatusBadge';
import RatingStars from '../common/RatingStars';
import { Heart, Plus, Check } from 'lucide-react';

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
        backgroundColor: '#FFFDF9',
        borderRadius: '16px',
        border: '1px solid #F3E8DC',
        overflow: 'hidden',
        boxShadow: '0 4px 14px rgba(45, 27, 24, 0.05)',
        transition: 'transform 0.2s, box-shadow 0.2s',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative'
      }}
      className="product-card-hover"
    >
      {/* Product Image & Badges Overlay */}
      <div style={{ position: 'relative', height: '200px', width: '100%', overflow: 'hidden', backgroundColor: '#F9F4EE' }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s' }}
        />
        
        {/* Badges Container */}
        <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 2 }}>
          {product.badges && product.badges.map((badge, idx) => (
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
            top: '10px',
            right: '10px',
            backgroundColor: 'rgba(255, 255, 255, 0.85)',
            border: 'none',
            borderRadius: '50%',
            width: '34px',
            height: '34px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 6px rgba(0, 0, 0, 0.15)',
            zIndex: 2
          }}
          title={isFav ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Heart size={18} color={isFav ? '#C85A32' : '#786C68'} fill={isFav ? '#C85A32' : 'none'} />
        </button>
      </div>

      {/* Product Card Body */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <RatingStars rating={product.rating} size={14} />
            <span style={{ fontSize: '0.78rem', color: '#786C68', fontWeight: '500' }}>
              ({product.reviewsCount})
            </span>
          </div>

          <h3 style={{ margin: '0 0 6px 0', fontSize: '1.05rem', color: '#2D1B18', fontWeight: '700', fontFamily: 'serif' }}>
            {product.name}
          </h3>

          <p style={{ margin: '0 0 14px 0', fontSize: '0.82rem', color: '#786C68', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: '1.4' }}>
            {product.description}
          </p>
        </div>

        {/* Card Footer: Price & ADD Button */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px dashed #F3E8DC', paddingTop: '12px', marginTop: 'auto' }}>
          <div>
            <span style={{ fontSize: '0.75rem', color: '#786C68', display: 'block', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Price</span>
            <span style={{ fontSize: '1.2rem', fontWeight: '800', color: '#C85A32' }}>
              ₹{product.price}
            </span>
          </div>

          <button
            onClick={handleQuickAdd}
            style={{
              backgroundColor: '#C85A32',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '20px',
              padding: '8px 16px',
              fontSize: '0.85rem',
              fontWeight: '700',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              boxShadow: '0 4px 10px rgba(200, 90, 50, 0.25)',
              transition: 'background 0.2s'
            }}
          >
            <Plus size={16} /> ADD
          </button>
        </div>

      </div>
    </div>
  );
};

export default ProductCard;

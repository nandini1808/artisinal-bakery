import React from 'react';
import { Sparkles, Check, Image as ImageIcon, MessageSquare, ShoppingBag } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

const CakePreview = ({ specs, totalPrice, onAddToCart, customOptions }) => {
  const sizeObj = customOptions.sizes.find((s) => s.id === specs.sizeId);
  const flavorObj = customOptions.flavors.find((f) => f.id === specs.flavorId);
  const shapeObj = customOptions.shapes.find((sh) => sh.id === specs.shapeId);
  const frostingObj = customOptions.frostings.find((fr) => fr.id === specs.frostingId);
  const eggObj = customOptions.eggTypes.find((e) => e.id === specs.eggTypeId);

  const activeDecorations = specs.decorations
    .map((decId) => customOptions.decorations.find((d) => d.id === decId))
    .filter(Boolean);

  // Background color simulation based on flavor
  const getFlavorBg = () => {
    switch (specs.flavorId) {
      case 'choco':
        return '#3D231D';
      case 'vanilla':
        return '#FFF9E6';
      case 'redvelvet':
        return '#8B1E26';
      case 'butterscotch':
        return '#D49B35';
      case 'pineapple':
        return '#F7D070';
      case 'mango':
        return '#FFA726';
      case 'strawberry':
        return '#E91E63';
      case 'coffee':
        return '#4E342E';
      default:
        return '#5D4037';
    }
  };

  const getTextColor = () => {
    return ['vanilla', 'pineapple', 'butterscotch'].includes(specs.flavorId) ? '#2D1B18' : '#FFFDF9';
  };

  return (
    <div
      style={{
        backgroundColor: '#FFFDF9',
        borderRadius: '20px',
        border: '2px solid #E6A15C',
        padding: '24px',
        boxShadow: '0 12px 30px rgba(45, 27, 24, 0.12)',
        position: 'sticky',
        top: '100px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ margin: 0, fontSize: '1.2rem', fontFamily: 'serif', color: '#2D1B18', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles color="#E6A15C" size={20} /> Live Cake Preview
        </h3>
        <StatusBadge type="PREMIUM" text="CUSTOM CAKE" />
      </div>

      {/* Visual Cake Canvas Representation */}
      <div
        style={{
          width: '100%',
          height: '220px',
          borderRadius: specs.shapeId === 'heart' ? '50% 50% 40% 40%' : specs.shapeId === 'square' ? '12px' : '50%',
          backgroundColor: getFlavorBg(),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          boxShadow: 'inset 0 0 20px rgba(0,0,0,0.25), 0 8px 20px rgba(0,0,0,0.15)',
          position: 'relative',
          marginBottom: '20px',
          transition: 'all 0.4s ease',
          border: `6px solid ${specs.frostingId === 'chocolate' ? '#21100C' : '#FAF6F0'}`
        }}
      >
        {/* Photo Print Layer if uploaded */}
        {specs.hasPhoto && specs.photoPreviewUrl && (
          <div
            style={{
              position: 'absolute',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '3px solid #FFF',
              boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
              top: '18px'
            }}
          >
            <img src={specs.photoPreviewUrl} alt="Cake Print" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        )}

        {/* Script Cake Message on Cake Top */}
        <div
          style={{
            color: getTextColor(),
            fontFamily: 'cursive, serif',
            fontSize: '1.1rem',
            fontWeight: '700',
            textAlign: 'center',
            textShadow: '0 2px 4px rgba(0,0,0,0.4)',
            marginTop: specs.hasPhoto ? '70px' : '0px',
            maxWidth: '90%',
            wordWrap: 'break-word'
          }}
        >
          {specs.message ? `"${specs.message}"` : 'Your Cake Message Here'}
        </div>
      </div>

      {/* Selected Specifications List */}
      <div style={{ borderTop: '1px dashed #F3E8DC', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.86rem', color: '#4A3E3B' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Weight & Size:</span>
          <strong>{sizeObj?.label} ({eggObj?.label})</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Flavor:</span>
          <strong>{flavorObj?.label}</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Shape:</span>
          <strong>{shapeObj?.label}</strong>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Frosting:</span>
          <strong>{frostingObj?.label}</strong>
        </div>

        {activeDecorations.length > 0 && (
          <div>
            <span style={{ display: 'block', marginBottom: '4px' }}>Decorations:</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {activeDecorations.map((d) => (
                <span key={d.id} style={{ backgroundColor: '#F3E8DC', padding: '2px 8px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '600' }}>
                  + {d.label}
                </span>
              ))}
            </div>
          </div>
        )}

        {specs.hasPhoto && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1B5E20', fontWeight: '600', fontSize: '0.8rem' }}>
            <ImageIcon size={14} /> Edible Photo Print Included (+₹150)
          </div>
        )}

        {specs.addCard && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#1B5E20', fontWeight: '600', fontSize: '0.8rem' }}>
            <MessageSquare size={14} /> Greeting Message Card Included (+₹30)
          </div>
        )}
      </div>

      {/* Price Summary & Add to Cart Action */}
      <div style={{ borderTop: '2px solid #F3E8DC', paddingTop: '16px', marginTop: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '0.9rem', color: '#786C68', fontWeight: '600' }}>Final Custom Price:</span>
          <span style={{ fontSize: '1.6rem', fontWeight: '800', color: '#C85A32' }}>₹{totalPrice}</span>
        </div>

        <button
          onClick={onAddToCart}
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
            boxShadow: '0 6px 16px rgba(200, 90, 50, 0.35)',
            transition: 'transform 0.15s'
          }}
        >
          <ShoppingBag size={18} /> ADD CUSTOM CAKE TO CART
        </button>
      </div>
    </div>
  );
};

export default CakePreview;

import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import CakePreview from './CakePreview';
import { Check, Upload, Sparkles, AlertCircle } from 'lucide-react';

const CakeBuilder = ({ onComplete }) => {
  const { customOptions, calculateCustomCakePrice, addToCart, selectedStore } = useBakery();

  const [activeStep, setActiveStep] = useState(1);

  // Custom cake specs state
  const [specs, setSpecs] = useState({
    sizeId: '1kg',
    flavorId: 'choco',
    eggTypeId: 'eggless',
    shapeId: 'round',
    frostingId: 'chocolate',
    decorations: ['garnish'],
    message: 'Happy Birthday Rahul!',
    addCard: true,
    hasPhoto: false,
    photoPreviewUrl: null
  });

  const totalPrice = calculateCustomCakePrice(specs);

  const stepsList = [
    { num: 1, title: 'Size' },
    { num: 2, title: 'Flavor' },
    { num: 3, title: 'Type' },
    { num: 4, title: 'Shape' },
    { num: 5, title: 'Frosting' },
    { num: 6, title: 'Decoration' },
    { num: 7, title: 'Message & Photo' }
  ];

  const handleDecorationToggle = (decId) => {
    setSpecs((prev) => {
      const exists = prev.decorations.includes(decId);
      return {
        ...prev,
        decorations: exists ? prev.decorations.filter((d) => d !== decId) : [...prev.decorations, decId]
      };
    });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSpecs((prev) => ({
          ...prev,
          hasPhoto: true,
          photoPreviewUrl: reader.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddToCart = () => {
    const sizeObj = customOptions.sizes.find((s) => s.id === specs.sizeId);
    const flavorObj = customOptions.flavors.find((f) => f.id === specs.flavorId);
    const eggObj = customOptions.eggTypes.find((e) => e.id === specs.eggTypeId);
    const shapeObj = customOptions.shapes.find((sh) => sh.id === specs.shapeId);
    const frostingObj = customOptions.frostings.find((fr) => fr.id === specs.frostingId);

    const customCakeItem = {
      productId: 'custom-cake-builder',
      name: `Custom ${flavorObj.label} Cake`,
      isCustomCake: true,
      price: totalPrice,
      quantity: 1,
      image: specs.photoPreviewUrl || 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      customization: {
        size: sizeObj.label,
        flavor: flavorObj.label,
        eggType: eggObj.label,
        shape: shapeObj.label,
        frosting: frostingObj.label,
        decorations: specs.decorations
          .map((id) => customOptions.decorations.find((d) => d.id === id)?.label)
          .join(', '),
        message: specs.message,
        hasPhoto: specs.hasPhoto,
        photoUrl: specs.photoPreviewUrl,
        photoApprovalStatus: specs.hasPhoto ? 'PENDING' : 'N/A'
      }
    };

    addToCart(customCakeItem);
    if (onComplete) onComplete();
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '24px 20px' }}>
      
      {/* Page Header */}
      <div style={{ textTransform: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 8px 0', fontWeight: '800' }}>
          🎂 Custom Cake Builder
        </h1>
        <p style={{ color: '#786C68', fontSize: '1rem', margin: 0 }}>
          Design your dream cake step-by-step. Live visual preview and instant price updates!
        </p>
      </div>

      {/* Check Capacity Alert */}
      {selectedStore.scheduledOrdersCount >= selectedStore.dailyCakeCapacity && (
        <div style={{ backgroundColor: '#FFEBEE', color: '#C62828', padding: '14px 20px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #FFCDD2', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <AlertCircle size={20} />
          <div>
            <strong>Notice:</strong> High custom cake demand at {selectedStore.name}. Same-day slots may be limited!
          </div>
        </div>
      )}

      {/* Step Indicator Navigation Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '12px',
          marginBottom: '28px',
          borderBottom: '2px solid #F3E8DC'
        }}
      >
        {stepsList.map((step) => {
          const isActive = activeStep === step.num;
          return (
            <button
              key={step.num}
              onClick={() => setActiveStep(step.num)}
              style={{
                flex: '0 0 auto',
                padding: '10px 18px',
                borderRadius: '20px',
                border: isActive ? '2px solid #C85A32' : '1px solid #D1C7BD',
                backgroundColor: isActive ? '#C85A32' : '#FFFDF9',
                color: isActive ? '#FFFFFF' : '#2D1B18',
                fontWeight: '700',
                fontSize: '0.86rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                transition: 'all 0.2s'
              }}
            >
              <span style={{ width: '20px', height: '20px', borderRadius: '50%', backgroundColor: isActive ? '#FFFFFF' : '#F3E8DC', color: isActive ? '#C85A32' : '#2D1B18', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem' }}>
                {step.num}
              </span>
              {step.title}
            </button>
          );
        })}
      </div>

      {/* Main Builder Grid: Left Wizard Options | Right Live Preview */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '32px' }} className="cake-builder-grid">
        
        {/* Left Side Wizard Forms */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '20px', border: '1px solid #F3E8DC', padding: '28px' }}>
          
          {/* STEP 1: SIZE */}
          {activeStep === 1 && (
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginTop: 0 }}>STEP 1: Choose Cake Size</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px', marginTop: '16px' }}>
                {customOptions.sizes.map((s) => {
                  const isSelected = specs.sizeId === s.id;
                  return (
                    <div
                      key={s.id}
                      onClick={() => setSpecs({ ...specs, sizeId: s.id })}
                      style={{
                        padding: '18px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #C85A32' : '1px solid #F3E8DC',
                        backgroundColor: isSelected ? '#FFF5F2' : '#FFFFFF',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                      }}
                    >
                      <div style={{ fontSize: '1.2rem', fontWeight: '800', color: '#2D1B18', marginBottom: '4px' }}>{s.label}</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#C85A32' }}>₹{s.price}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: FLAVOR */}
          {activeStep === 2 && (
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginTop: 0 }}>STEP 2: Choose Cake Flavor</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px', marginTop: '16px' }}>
                {customOptions.flavors.map((f) => {
                  const isSelected = specs.flavorId === f.id;
                  return (
                    <div
                      key={f.id}
                      onClick={() => setSpecs({ ...specs, flavorId: f.id })}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #C85A32' : '1px solid #F3E8DC',
                        backgroundColor: isSelected ? '#FFF5F2' : '#FFFFFF',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: '700', color: '#2D1B18', fontSize: '1rem', marginBottom: '4px' }}>{f.label}</div>
                      <div style={{ fontSize: '0.8rem', color: '#786C68', marginBottom: '6px' }}>{f.desc}</div>
                      <div style={{ fontSize: '0.85rem', fontWeight: '700', color: '#C85A32' }}>
                        {f.extraPrice > 0 ? `+ ₹${f.extraPrice}` : 'Included'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: EGG TYPE */}
          {activeStep === 3 && (
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginTop: 0 }}>STEP 3: Choose Dietary / Egg Type</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px', marginTop: '16px' }}>
                {customOptions.eggTypes.map((e) => {
                  const isSelected = specs.eggTypeId === e.id;
                  return (
                    <div
                      key={e.id}
                      onClick={() => setSpecs({ ...specs, eggTypeId: e.id })}
                      style={{
                        padding: '18px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #C85A32' : '1px solid #F3E8DC',
                        backgroundColor: isSelected ? '#FFF5F2' : '#FFFFFF',
                        cursor: 'pointer',
                        textAlign: 'center'
                      }}
                    >
                      <div style={{ fontSize: '1.5rem', marginBottom: '6px' }}>{e.id === 'eggless' ? '🌱' : e.id === 'vegan' ? '🥑' : '🥚'}</div>
                      <div style={{ fontWeight: '700', color: '#2D1B18' }}>{e.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: SHAPE */}
          {activeStep === 4 && (
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginTop: 0 }}>STEP 4: Choose Cake Shape</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '14px', marginTop: '16px' }}>
                {customOptions.shapes.map((sh) => {
                  const isSelected = specs.shapeId === sh.id;
                  return (
                    <div
                      key={sh.id}
                      onClick={() => setSpecs({ ...specs, shapeId: sh.id })}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #C85A32' : '1px solid #F3E8DC',
                        backgroundColor: isSelected ? '#FFF5F2' : '#FFFFFF',
                        cursor: 'pointer',
                        textAlign: 'center'
                      }}
                    >
                      <div style={{ fontWeight: '700', color: '#2D1B18', marginBottom: '4px' }}>{sh.label}</div>
                      <div style={{ fontSize: '0.85rem', color: '#C85A32', fontWeight: '700' }}>
                        {sh.extraPrice > 0 ? `+ ₹${sh.extraPrice}` : 'Included'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: FROSTING */}
          {activeStep === 5 && (
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginTop: 0 }}>STEP 5: Choose Frosting & Cream</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '14px', marginTop: '16px' }}>
                {customOptions.frostings.map((fr) => {
                  const isSelected = specs.frostingId === fr.id;
                  return (
                    <div
                      key={fr.id}
                      onClick={() => setSpecs({ ...specs, frostingId: fr.id })}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #C85A32' : '1px solid #F3E8DC',
                        backgroundColor: isSelected ? '#FFF5F2' : '#FFFFFF',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: '700', color: '#2D1B18', marginBottom: '4px' }}>{fr.label}</div>
                      <div style={{ fontSize: '0.85rem', color: '#C85A32', fontWeight: '700' }}>
                        {fr.extraPrice > 0 ? `+ ₹${fr.extraPrice}` : 'Included'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 6: DECORATION */}
          {activeStep === 6 && (
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginTop: 0 }}>STEP 6: Choose Decorations & Toppings</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '14px', marginTop: '16px' }}>
                {customOptions.decorations.map((d) => {
                  const isSelected = specs.decorations.includes(d.id);
                  return (
                    <div
                      key={d.id}
                      onClick={() => handleDecorationToggle(d.id)}
                      style={{
                        padding: '16px',
                        borderRadius: '12px',
                        border: isSelected ? '2px solid #C85A32' : '1px solid #F3E8DC',
                        backgroundColor: isSelected ? '#FFF5F2' : '#FFFFFF',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: '700', color: '#2D1B18' }}>{d.label}</div>
                        <div style={{ fontSize: '0.85rem', color: '#C85A32', fontWeight: '700' }}>+ ₹{d.price}</div>
                      </div>
                      <div
                        style={{
                          width: '24px',
                          height: '24px',
                          borderRadius: '6px',
                          border: isSelected ? 'none' : '1px solid #D1C7BD',
                          backgroundColor: isSelected ? '#C85A32' : 'transparent',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#FFF'
                        }}
                      >
                        {isSelected && <Check size={16} />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 7: MESSAGE & PHOTO */}
          {activeStep === 7 && (
            <div>
              <h2 style={{ fontFamily: 'serif', fontSize: '1.4rem', color: '#2D1B18', marginTop: 0 }}>STEP 7: Add Message & Upload Photo</h2>
              
              {/* Message Input */}
              <div style={{ marginBottom: '24px' }}>
                <label style={{ display: 'block', fontWeight: '700', color: '#2D1B18', marginBottom: '6px', fontSize: '0.9rem' }}>
                  CAKE MESSAGE (Max 40 Characters):
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    maxLength={40}
                    value={specs.message}
                    onChange={(e) => setSpecs({ ...specs, message: e.target.value })}
                    placeholder="e.g. Happy Birthday Rahul!"
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: '8px',
                      border: '1px solid #D1C7BD',
                      fontSize: '1rem',
                      boxSizing: 'border-box'
                    }}
                  />
                  <span style={{ position: 'absolute', right: '12px', top: '12px', fontSize: '0.75rem', color: '#786C68' }}>
                    {specs.message.length}/40
                  </span>
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', fontSize: '0.88rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={specs.addCard}
                    onChange={(e) => setSpecs({ ...specs, addCard: e.target.checked })}
                    style={{ accentColor: '#C85A32' }}
                  />
                  <span>Add Printed Message Greeting Card (+₹30)</span>
                </label>
              </div>

              {/* Photo Upload */}
              <div>
                <label style={{ display: 'block', fontWeight: '700', color: '#2D1B18', marginBottom: '6px', fontSize: '0.9rem' }}>
                  UPLOAD PHOTO FOR EDIBLE PHOTO CAKE PRINT (+₹150):
                </label>
                <div
                  style={{
                    border: '2px dashed #D1C7BD',
                    borderRadius: '12px',
                    padding: '24px',
                    textAlign: 'center',
                    backgroundColor: '#FAF6F0'
                  }}
                >
                  {specs.hasPhoto && specs.photoPreviewUrl ? (
                    <div>
                      <img src={specs.photoPreviewUrl} alt="Upload preview" style={{ width: '100px', height: '100px', borderRadius: '50%', objectFit: 'cover', marginBottom: '10px' }} />
                      <div style={{ color: '#2E7D32', fontWeight: '700', fontSize: '0.85rem' }}>✓ Image Uploaded & Attached</div>
                      <button
                        onClick={() => setSpecs({ ...specs, hasPhoto: false, photoPreviewUrl: null })}
                        style={{ marginTop: '8px', background: 'none', border: 'none', color: '#C62828', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.8rem' }}
                      >
                        Remove Photo
                      </button>
                    </div>
                  ) : (
                    <div>
                      <Upload size={32} color="#786C68" style={{ marginBottom: '8px' }} />
                      <div style={{ fontSize: '0.88rem', color: '#4A3E3B', marginBottom: '8px' }}>
                        Click to select an image from your device
                      </div>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} style={{ fontSize: '0.85rem' }} />
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}

          {/* Step Controls (Prev / Next) */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '32px', borderTop: '1px solid #F3E8DC', paddingTop: '20px' }}>
            {activeStep > 1 ? (
              <button
                onClick={() => setActiveStep(activeStep - 1)}
                style={{
                  backgroundColor: '#F3E8DC',
                  color: '#2D1B18',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 20px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                ← Back
              </button>
            ) : <div />}

            {activeStep < 7 ? (
              <button
                onClick={() => setActiveStep(activeStep + 1)}
                style={{
                  backgroundColor: '#C85A32',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 24px',
                  fontWeight: '700',
                  cursor: 'pointer'
                }}
              >
                Next Step →
              </button>
            ) : (
              <button
                onClick={handleAddToCart}
                style={{
                  backgroundColor: '#2E7D32',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '8px',
                  padding: '10px 24px',
                  fontWeight: '700',
                  cursor: 'pointer',
                  boxShadow: '0 4px 10px rgba(46, 125, 50, 0.3)'
                }}
              >
                COMPLETE & ADD TO CART
              </button>
            )}
          </div>

        </div>

        {/* Right Side Live Interactive Preview */}
        <div>
          <CakePreview specs={specs} totalPrice={totalPrice} onAddToCart={handleAddToCart} customOptions={customOptions} />
        </div>

      </div>
    </div>
  );
};

export default CakeBuilder;

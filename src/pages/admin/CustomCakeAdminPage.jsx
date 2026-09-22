import React, { useState } from 'react';
import { useBakery } from '../../context/BakeryContext';
import { Sparkles, Edit, Save } from 'lucide-react';

const CustomCakeAdminPage = () => {
  const { customOptions } = useBakery();

  return (
    <div style={{ maxWidth: '1100px', margin: '32px auto', padding: '0 20px' }}>
      
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontFamily: 'serif', fontSize: '2.2rem', color: '#2D1B18', margin: '0 0 4px 0', fontWeight: '800' }}>
          Custom Cake Options & Price Modifiers
        </h1>
        <p style={{ margin: 0, color: '#786C68', fontSize: '0.9rem' }}>
          Manage base pricing formulas for Cake Sizes, Flavors, Shapes, Frostings, and Premium Decorations.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '28px' }} className="admin-custom-grid">
        
        {/* Sizes & Weights */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>1. Cake Sizes & Base Prices</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {customOptions.sizes.map((s) => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', backgroundColor: '#FAF6F0', borderRadius: '8px' }}>
                <strong>{s.label}</strong>
                <span style={{ fontWeight: '800', color: '#C85A32' }}>₹{s.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Flavors Extra Price */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>2. Flavor Modifiers</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {customOptions.flavors.map((f) => (
              <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', backgroundColor: '#FAF6F0', borderRadius: '8px' }}>
                <span>{f.label}</span>
                <span style={{ fontWeight: '800', color: f.extraPrice > 0 ? '#C85A32' : '#2E7D32' }}>
                  {f.extraPrice > 0 ? `+ ₹${f.extraPrice}` : 'Included'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Shapes Extra Price */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>3. Shape Modifiers</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {customOptions.shapes.map((sh) => (
              <div key={sh.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', backgroundColor: '#FAF6F0', borderRadius: '8px' }}>
                <span>{sh.label}</span>
                <span style={{ fontWeight: '800', color: sh.extraPrice > 0 ? '#C85A32' : '#2E7D32' }}>
                  {sh.extraPrice > 0 ? `+ ₹${sh.extraPrice}` : 'Included'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Decorations Extra Price */}
        <div style={{ backgroundColor: '#FFFDF9', borderRadius: '16px', border: '1px solid #F3E8DC', padding: '24px' }}>
          <h3 style={{ margin: '0 0 16px 0', fontFamily: 'serif', fontSize: '1.2rem', color: '#2D1B18' }}>4. Decoration & Add-on Prices</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {customOptions.decorations.map((d) => (
              <div key={d.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', backgroundColor: '#FAF6F0', borderRadius: '8px' }}>
                <span>{d.label}</span>
                <span style={{ fontWeight: '800', color: '#C85A32' }}>+ ₹{d.price}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', backgroundColor: '#FAF6F0', borderRadius: '8px' }}>
              <span>Edible Photo Print</span>
              <span style={{ fontWeight: '800', color: '#C85A32' }}>+ ₹150</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', backgroundColor: '#FAF6F0', borderRadius: '8px' }}>
              <span>Printed Greeting Card</span>
              <span style={{ fontWeight: '800', color: '#C85A32' }}>+ ₹30</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CustomCakeAdminPage;

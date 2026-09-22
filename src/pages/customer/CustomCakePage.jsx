import React from 'react';
import { useNavigate } from 'react-router-dom';
import CakeBuilder from '../../components/customer/CakeBuilder';

const CustomCakePage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ paddingBottom: '60px' }}>
      <CakeBuilder onComplete={() => navigate('/checkout')} />
    </div>
  );
};

export default CustomCakePage;

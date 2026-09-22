import React from 'react';

const StatusBadge = ({ type, text }) => {
  const getBadgeStyle = () => {
    switch (type?.toUpperCase()) {
      case 'BESTSELLER':
        return { bg: '#FFF3E0', color: '#E65100', border: '#FFE0B2' };
      case 'NEW':
        return { bg: '#E3F2FD', color: '#1565C0', border: '#BBDEFB' };
      case 'EGGLESS':
      case 'VEG':
        return { bg: '#E8F5E9', color: '#2E7D32', border: '#C8E6C9' };
      case 'FRESH':
        return { bg: '#F3E5F5', color: '#7B1FA2', border: '#E1BEE7' };
      case 'PREMIUM':
        return { bg: '#FFF8E1', color: '#F57F17', border: '#FFECB3' };
      case 'CONFIRMED':
      case 'PAID':
      case 'APPROVED':
      case 'COMPLETED':
      case 'READY':
        return { bg: '#E8F5E9', color: '#1B5E20', border: '#A5D6A7' };
      case 'BAKING':
      case 'PREPARING':
      case 'DECORATING':
      case 'COOLING':
      case 'FROSTING':
        return { bg: '#FFF3E0', color: '#E65100', border: '#FFE0B2' };
      case 'URGENT':
      case 'LOW STOCK':
      case 'REJECTED':
      case 'FULLY BOOKED':
        return { bg: '#FFEBEE', color: '#C62828', border: '#FFCDD2' };
      default:
        return { bg: '#F5F5F5', color: '#424242', border: '#E0E0E0' };
    }
  };

  const style = getBadgeStyle();

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '4px',
        padding: '3px 9px',
        borderRadius: '12px',
        fontSize: '0.72rem',
        fontWeight: '700',
        letterSpacing: '0.4px',
        backgroundColor: style.bg,
        color: style.color,
        border: `1px solid ${style.border}`,
        textTransform: 'uppercase'
      }}
    >
      {text || type}
    </span>
  );
};

export default StatusBadge;

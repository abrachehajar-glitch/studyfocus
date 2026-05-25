import React from 'react';
import { ChevronRight } from 'lucide-react';
import './FocusCard.css';

interface FocusCardProps {
  title: string;
  description: string;
  category: string;
  variant: 'purple' | 'pink' | 'white';
  icon: React.ReactNode;
}

const FocusCard: React.FC<FocusCardProps> = ({ title, description, category, variant, icon }) => {
  return (
    <div className={`focus-card card-${variant}`}>
      <div className="card-content">
        <div className="card-icon-wrapper">
          {icon}
        </div>
        <div className="card-text">
          <h3>{title}</h3>
          <p>{description}</p>
          <span className="card-category">Category: {category}</span>
        </div>
      </div>
      <button className="card-action">
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default FocusCard;

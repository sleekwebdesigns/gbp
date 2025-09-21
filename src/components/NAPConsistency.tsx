import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';

interface NAPConsistencyProps {
  variant?: 'header' | 'footer' | 'contact' | 'inline';
  showIcons?: boolean;
  className?: string;
}

const NAPConsistency: React.FC<NAPConsistencyProps> = ({ 
  variant = 'inline', 
  showIcons = true, 
  className = '' 
}) => {
  const baseClasses = {
    header: 'text-sm text-gray-600',
    footer: 'text-gray-400',
    contact: 'text-gray-700',
    inline: 'text-gray-600'
  };

  const iconClasses = {
    header: 'h-4 w-4 text-gray-500',
    footer: 'h-4 w-4 text-gray-400',
    contact: 'h-5 w-5 text-blue-600',
    inline: 'h-4 w-4 text-gray-500'
  };

  if (variant === 'header') {
    return (
      <div className={`flex items-center space-x-6 ${className}`}>
        <div className="flex items-center space-x-2">
          {showIcons && <Phone className={iconClasses[variant]} />}
          <span className={baseClasses[variant]}>{businessInfo.phone}</span>
        </div>
        <div className="flex items-center space-x-2">
          {showIcons && <Mail className={iconClasses[variant]} />}
          <span className={baseClasses[variant]}>{businessInfo.email}</span>
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className={`space-y-4 ${className}`}>
        <div className="flex items-center space-x-3">
          {showIcons && <Phone className={iconClasses[variant]} />}
          <span className={baseClasses[variant]}>{businessInfo.phone}</span>
        </div>
        <div className="flex items-center space-x-3">
          {showIcons && <Mail className={iconClasses[variant]} />}
          <span className={baseClasses[variant]}>{businessInfo.email}</span>
        </div>
        <div className="flex items-center space-x-3">
          {showIcons && <MapPin className={iconClasses[variant]} />}
          <div>
            <span className={baseClasses[variant]}>{businessInfo.address.full}</span>
            <br />
            <span className="text-sm text-blue-400">By appointment only</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div className={`space-y-6 ${className}`}>
        <div className="flex items-center space-x-4">
          <div className="bg-blue-50 p-3 rounded-lg">
            {showIcons && <Phone className={iconClasses[variant]} />}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Phone</h3>
            <p className={baseClasses[variant]}>{businessInfo.phone}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="bg-blue-50 p-3 rounded-lg">
            {showIcons && <Mail className={iconClasses[variant]} />}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Email</h3>
            <p className={baseClasses[variant]}>{businessInfo.email}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="bg-blue-50 p-3 rounded-lg">
            {showIcons && <MapPin className={iconClasses[variant]} />}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Office</h3>
            <p className={baseClasses[variant]}>{businessInfo.address.full}</p>
            <p className="text-sm text-blue-600 mt-1">By appointment only</p>
          </div>
        </div>
      </div>
    );
  }

  // Inline variant
  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      <div className="flex items-center space-x-2">
        {showIcons && <Phone className={iconClasses[variant]} />}
        <span className={baseClasses[variant]}>{businessInfo.phone}</span>
      </div>
      <div className="flex items-center space-x-2">
        {showIcons && <Mail className={iconClasses[variant]} />}
        <span className={baseClasses[variant]}>{businessInfo.email}</span>
      </div>
      <div className="flex items-center space-x-2">
        {showIcons && <MapPin className={iconClasses[variant]} />}
        <span className={baseClasses[variant]}>{businessInfo.address.addressLocality}, {businessInfo.address.addressRegion}</span>
      </div>
    </div>
  );
};

export default NAPConsistency;
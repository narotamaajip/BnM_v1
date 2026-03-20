import React from 'react';
import { motion } from 'motion/react';
import { Service } from '../types';
import { cn } from '../lib/utils';
import { Clock, Tag } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  onSelect: (service: Service) => void;
  isSelected?: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onSelect, isSelected }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(service)}
      className={cn(
        "cursor-pointer rounded-2xl border-2 p-6 transition-all duration-200",
        isSelected 
          ? "border-amber-600 bg-amber-50 shadow-md" 
          : "border-stone-200 bg-white hover:border-amber-300 hover:shadow-sm"
      )}
    >
      <div className="flex justify-between items-start mb-4">
        <span className="px-3 py-1 bg-stone-100 text-stone-600 text-xs font-semibold rounded-full uppercase tracking-wider">
          {service.category}
        </span>
        <div className="text-amber-700 font-bold text-lg">
          Rp {service.price.toLocaleString('id-ID')}
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-stone-800 mb-2">{service.name}</h3>
      
      <div className="flex items-center gap-4 text-stone-500 text-sm">
        <div className="flex items-center gap-1">
          <Clock size={16} />
          <span>{service.duration}</span>
        </div>
        {service.category === 'Add-on' && (
          <div className="flex items-center gap-1">
            <Tag size={16} />
            <span>Extra</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

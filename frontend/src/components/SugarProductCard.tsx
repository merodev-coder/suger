'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';

export type BadgeType = 'new' | 'bestseller' | 'limited' | 'natural' | 'professional' | 'skincare' | 'offer';

const badgeConfig: Record<BadgeType, { label: string; className: string }> = {
  new: { label: 'جديد', className: 'badge-new' },
  bestseller: { label: 'الأكثر مبيعاً', className: 'badge-bestseller' },
  limited: { label: 'إصدار محدود', className: 'badge-limited' },
  natural: { label: 'مكونات طبيعية', className: 'badge-natural' },
  professional: { label: 'احترافي', className: 'badge-professional' },
  skincare: { label: 'عناية بالبشرة', className: 'badge-skincare' },
  offer: { label: 'عرض خاص', className: 'badge-offer' },
};

export interface SugarProduct {
  id: string;
  name: string;
  description?: string;
  price: number;
  oldPrice?: number;
  image: string;
  badge?: BadgeType;
  category?: string;
  slug?: string;
  colors?: string[];
}

interface SugarProductCardProps {
  product: SugarProduct;
  onAddToCart?: (product: SugarProduct) => void;
}

export default function SugarProductCard({ product, onAddToCart }: SugarProductCardProps) {
  const hasDiscount = product.oldPrice && product.oldPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100)
    : 0;

  const badge = product.badge ? badgeConfig[product.badge] : null;

  return (
    <div className="product-card group flex flex-col h-full">
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-sugar-light-pink">
        <Link href={`/product/${product.slug || product.id}`}>
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badge */}
        {badge && (
          <span className={`badge ${badge.className} absolute top-3 right-3`}>
            {badge.label}
          </span>
        )}

        {/* Discount badge */}
        {hasDiscount && (
          <span className="badge badge-offer absolute top-3 left-3">
            -{discountPct}%
          </span>
        )}

        {/* Quick add button */}
        {onAddToCart && (
          <button
            onClick={(e) => {
              e.preventDefault();
              onAddToCart(product);
            }}
            className="absolute bottom-3 left-3 w-10 h-10 rounded-full bg-pink text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-crimson shadow-btn"
            aria-label="أضيفي للسلة"
          >
            <ShoppingBag size={16} />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Category */}
        {product.category && (
          <span className="text-xs text-text-muted font-medium">{product.category}</span>
        )}

        {/* Name */}
        <Link href={`/product/${product.slug || product.id}`}>
          <h3 className="text-sm font-bold text-text-primary leading-snug line-clamp-2 hover:text-pink transition-colors">
            {product.name}
          </h3>
        </Link>

        {/* Description */}
        {product.description && (
          <p className="text-xs text-text-muted line-clamp-1">{product.description}</p>
        )}

        {/* Color variants */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex items-center gap-1.5 mt-1">
            {product.colors.map((color, i) => (
              <span
                key={i}
                className="w-4 h-4 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        )}

        {/* Spacer */}
        <div className="flex-1" />

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-crimson">
            {product.price} ر.س
          </span>
          {hasDiscount && (
            <span className="text-sm text-text-muted line-through">
              {product.oldPrice} ر.س
            </span>
          )}
        </div>

        {/* CTA */}
        {onAddToCart && (
          <button
            onClick={() => onAddToCart(product)}
            className="btn-primary w-full py-2.5 text-sm mt-2 flex items-center justify-center gap-2"
          >
            <ShoppingBag size={14} />
            أضيفي للسلة
          </button>
        )}
      </div>
    </div>
  );
}

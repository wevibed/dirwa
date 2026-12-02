import { memo, useState } from 'react';
import { SHOW_PRICES } from '../config.js';
import { formatPrice } from '../lib/format.js';
import { cardImage } from '../lib/img.js';
import useThumb from './useThumb.js';

// Keep cards lightweight: 360px/640px WebP derivatives first, then 640px
// and 800px derivatives only if an earlier image fails. Never fetch originals
// for a grid card; originals are reserved for the opened product viewer.
function ProductCard({ product, onOpen, compact = false, priority = false }) {
  const generatedThumb = useThumb(product, { thumbnail: true });
  const responsive = product.photo ? cardImage(product.photo) : null;
  const [fallbackLevel, setFallbackLevel] = useState(0);

  const imageSrc = responsive
    ? fallbackLevel === 0
      ? responsive.src
      : fallbackLevel === 1
        ? product.photo.replace('/products/', '/products/thumbs/')
        : product.photo.replace('/products/', '/products/md/')
    : generatedThumb;

  return (
    <button type="button" className={'card' + (compact ? ' compact' : '')} onClick={() => onOpen(product.id)}>
      <span className="ph">
        {imageSrc && (
          <img
            src={imageSrc}
            srcSet={responsive && fallbackLevel === 0 ? responsive.srcSet : undefined}
            sizes={responsive && fallbackLevel === 0 ? (compact ? '156px' : '(max-width: 820px) 50vw, 230px') : undefined}
            alt={product.name || ''}
            width="360"
            height="270"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'low'}
            onError={() => {
              if (responsive && fallbackLevel < 2) setFallbackLevel((level) => level + 1);
            }}
          />
        )}
      </span>
      <span className="tx">
        <span className="nm">{product.name}</span>
        <span className="ct">
          {product.categoryLabel}
          {SHOW_PRICES && product.price != null && <span className="pr">{formatPrice(product.price)}</span>}
        </span>
      </span>
    </button>
  );
}

export default memo(ProductCard);

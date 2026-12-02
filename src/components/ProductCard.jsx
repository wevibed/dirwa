import { memo, useState } from 'react';
import { SHOW_PRICES } from '../config.js';
import { formatPrice } from '../lib/format.js';
import { cardImage } from '../lib/img.js';
import useThumb from './useThumb.js';

// Product cards use responsive thumbnails first, then fall back to the original
// photograph if a derivative is missing or cannot be served by the CDN.
function ProductCard({ product, onOpen, compact = false, priority = false }) {
  const full = useThumb(product, { thumbnail: true });
  const ri = product.photo ? cardImage(product.photo) : null;
  const [useOriginal, setUseOriginal] = useState(false);

  return (
    <button type="button" className={'card' + (compact ? ' compact' : '')} onClick={() => onOpen(product.id)}>
      <span className="ph">
        {full && (
          <img
            src={useOriginal && product.photo ? product.photo : ri ? ri.src : full}
            srcSet={useOriginal ? undefined : ri ? ri.srcSet : undefined}
            sizes={useOriginal ? undefined : ri ? (compact ? '156px' : '(max-width: 820px) 50vw, 230px') : undefined}
            alt={product.name || ''}
            width="360"
            height="270"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'low'}
            onError={() => {
              if (product.photo && !useOriginal) setUseOriginal(true);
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

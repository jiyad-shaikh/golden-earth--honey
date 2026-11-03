/**
 * Renders a product photo, or a typographic placeholder when no photography
 * exists yet (never an invented bottle).
 */
export default function ProductVisual({ product, index = 0, compact = false, className = '', fit = 'contain', eager = false }) {
  const image = product.images?.[index];
  if (!image) {
    if (index > 0) return null;
    return (
      <div
        className={`grid h-full w-full place-items-center text-center ${className}`}
        style={{ background: `linear-gradient(160deg, ${product.accentColor}33, #F7F0E4)` }}
        role="img"
        aria-label={`${product.name} — photography coming soon`}
      >
        <div>
          <span className={`font-display italic text-choc/80 ${compact ? 'text-xl' : 'text-6xl'}`}>{product.name.split(' ')[0]}</span>
          {!compact && <span className="label mt-3 block text-brown/55">Photography coming soon</span>}
        </div>
      </div>
    );
  }
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      className={`h-full w-full ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
    />
  );
}

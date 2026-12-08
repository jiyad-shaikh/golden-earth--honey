/**
 * Renders a product photo, or a typographic placeholder when no photography
 * exists yet (never an invented bottle).
 */
export default function ProductVisual({ product, index = 0, compact = false, className = '', fit = 'contain', eager = false }) {
  // Honey Heaven jar photos (full-bleed scenes) win over the transparent cut-outs, which only the hero 3D showcase uses.
  const isPhoto = product.photos?.length > 0;
  const image = (isPhoto ? product.photos : product.images)?.[index];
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
  // Full-bleed photos fill their frame: drop the inset padding / drop-shadow meant for cut-out bottles.
  const cls = isPhoto ? className.split(' ').filter((c) => c && !/^(p[xytblr]?-|drop-shadow)/.test(c)).join(' ') : className;
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable="false"
      className={`h-full w-full ${isPhoto || fit === 'cover' ? 'object-cover' : 'object-contain'} ${cls}`}
    />
  );
}

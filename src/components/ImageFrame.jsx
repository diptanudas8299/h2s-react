/** Image with cursor-hover scale + brightness effect (reusable). */
export default function ImageFrame({ src, alt, className = "", ...rest }) {
  return (
    <div className={`img-frame ${className}`.trim()}>
      <img src={src} alt={alt} loading="lazy" {...rest} />
    </div>
  );
}

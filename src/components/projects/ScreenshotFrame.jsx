/** A real project screenshot shown inside a browser-style window frame. */
export default function ScreenshotFrame({ image, url }) {
  return (
    <div className="pv-window pv-window--shot">
      <div className="pv-window__bar">
        <span className="pv-dots"><i /><i /><i /></span>
        <span className="mono pv-window__label">{url || 'screenshot'}</span>
      </div>
      <div className="pv-shot">
        <img src={image.src} alt={image.alt} loading="lazy" decoding="async" />
      </div>
    </div>
  );
}

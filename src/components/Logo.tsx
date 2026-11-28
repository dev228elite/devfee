export default function Logo() {
  return (
    <span className="logo">
      <svg className="logo-mark" viewBox="0 0 10 10" shapeRendering="crispEdges" aria-hidden="true">
        <rect x="3" y="0" width="4" height="10" fill="#a87412" />
        <rect x="1" y="2" width="8" height="6" fill="#a87412" />
        <rect x="2" y="1" width="6" height="8" fill="#a87412" />
        <rect x="3" y="1" width="4" height="8" fill="#f2c14e" />
        <rect x="2" y="2" width="6" height="6" fill="#f2c14e" />
        <rect x="3" y="3" width="1" height="1" fill="#080D0B" />
        <rect x="4" y="4" width="1" height="1" fill="#080D0B" />
        <rect x="3" y="5" width="1" height="1" fill="#080D0B" />
        <rect x="5" y="6" width="2" height="1" fill="#080D0B" />
      </svg>
      <span className="logo-text">
        DEV<span className="neon">FEE</span>
      </span>
    </span>
  );
}

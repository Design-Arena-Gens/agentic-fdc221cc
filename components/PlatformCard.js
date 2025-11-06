export default function PlatformCard({ name, content }) {
  const brand = {
    X: '#0f1419',
    Instagram: '#1a1a1a',
    Facebook: '#0b132b',
    LinkedIn: '#0a1f44'
  };
  const color = brand[name] || '#0f1530';
  return (
    <div className="platformCard" style={{ background: color }}>
      <div className="platformTitle">
        <span>{name}</span>
      </div>
      <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.35 }}>{content.text}</div>
    </div>
  );
}

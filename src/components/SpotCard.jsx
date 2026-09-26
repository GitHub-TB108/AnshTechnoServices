// Card with a cursor-following spotlight (pure CSS variables, no re-render on move).
export default function SpotCard({ as: Tag = 'div', className = '', children, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <Tag className={`spot ${className}`} onMouseMove={onMove} {...rest}>
      {children}
    </Tag>
  );
}

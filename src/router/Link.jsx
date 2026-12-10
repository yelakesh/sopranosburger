import { useRouter } from './Router.jsx';

export default function Link({ to, onClick, children, ...props }) {
  const { path, navigate } = useRouter();

  function handleClick(event) {
    onClick?.(event);
    // Se respeta "abrir en pestaña nueva"
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    navigate(to);
  }

  return (
    <a href={to} onClick={handleClick} aria-current={path === to ? 'page' : undefined} {...props}>
      {children}
    </a>
  );
}

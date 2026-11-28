import { SiteNav } from '../components/SiteNav';
import { SiteFooter } from '../components/SiteFooter';

export function Layout({ children, currentPath, onNavigate }) {
  return (
    <div id="top" className="site-canvas">
      <SiteNav currentPath={currentPath} onNavigate={onNavigate} />
      <main>{children}</main>
      <SiteFooter onNavigate={onNavigate} />
    </div>
  );
}

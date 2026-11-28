import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/home/Home';
import { Spaces } from './pages/spaces/Spaces';
import { spacesContent } from './content/spaces';
import { siteContent } from './content/site';

function getPathFromLocation() {
  return window.location.pathname || '/';
}

function App() {
  const [pathname, setPathname] = useState(getPathFromLocation);

  useEffect(() => {
    const onPopState = () => {
      setPathname(getPathFromLocation());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      pathname === '/spaces'
        ? spacesContent.pageTitle
        : `${siteContent.houseName} — ${siteContent.seasonLabel}`;
  }, [pathname]);

  const navigate = (target) => {
    const [nextPath, hash] = target.split('#');
    const resolvedPath = nextPath || '/';

    /* Season route is not built yet, so route cleanly to Home's ongoing bill. */
    const effectivePath = resolvedPath === '/season' ? '/' : resolvedPath;
    const effectiveHash = resolvedPath === '/season' ? 'ongoing-shows' : hash;

    if (window.location.pathname !== effectivePath || effectiveHash) {
      const url = effectiveHash ? `${effectivePath}#${effectiveHash}` : effectivePath;
      window.history.pushState({}, '', url);
      setPathname(effectivePath);
    }

    window.requestAnimationFrame(() => {
      if (effectiveHash) {
        const el = document.getElementById(effectiveHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    });
  };

  const renderPage = () => {
    if (pathname === '/spaces') {
      return <Spaces onNavigate={navigate} />;
    }
    return <Home onNavigate={navigate} />;
  };

  return (
    <Layout currentPath={pathname} onNavigate={navigate}>
      {renderPage()}
    </Layout>
  );
}

export default App;

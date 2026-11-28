import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/home/Home';
import { Spaces } from './pages/spaces/Spaces';
import { About } from './pages/about/About';
import { ShowPage } from './pages/shows/ShowPage';
import { spacesContent } from './content/spaces';
import { aboutContent } from './content/about';
import { showsContent } from './content/shows';
import { siteContent } from './content/site';

function getPathFromLocation() {
  return window.location.pathname || '/';
}

function getShowIdFromPath(pathname) {
  if (!pathname.startsWith('/shows/')) return null;
  const slug = pathname.slice('/shows/'.length).split('/')[0];
  return slug || null;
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
    if (pathname === '/spaces') {
      document.title = spacesContent.pageTitle;
      return;
    }
    if (pathname === '/about') {
      document.title = aboutContent.pageTitle;
      return;
    }
    const showId = getShowIdFromPath(pathname);
    if (showId) {
      const matchedShow = showsContent.items.find((item) => item.id === showId);
      document.title = matchedShow
        ? `${matchedShow.title} — ${siteContent.houseName}`
        : siteContent.houseName;
      return;
    }
    document.title = `${siteContent.houseName} — ${siteContent.seasonLabel}`;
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
    if (pathname === '/about') {
      return <About onNavigate={navigate} />;
    }
    const showId = getShowIdFromPath(pathname);
    if (showId) {
      return <ShowPage showId={showId} onNavigate={navigate} />;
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

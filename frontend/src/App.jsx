import { useEffect, useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './pages/home/Home';
import { Spaces } from './pages/spaces/Spaces';
import { About } from './pages/about/About';
import { ShowPage } from './pages/shows/ShowPage';
import { SeatSelectionPage } from './pages/shows/SeatSelectionPage';
import { spacesContent } from './content/spaces';
import { aboutContent } from './content/about';
import { showsContent } from './content/shows';
import { seatingContent } from './content/seating';
import { siteContent } from './content/site';

function getLocationState() {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

function parseShowRoute(pathname) {
  if (!pathname.startsWith('/shows/')) return null;
  const parts = pathname.slice('/shows/'.length).split('/').filter(Boolean);
  if (parts.length === 0) return null;
  return {
    showId: parts[0],
    isSeats: parts[1] === 'seats',
  };
}

function getDateIndexFromSearch(search) {
  const params = new URLSearchParams(search);
  const raw = Number.parseInt(params.get('date') || '0', 10);
  return Number.isNaN(raw) || raw < 0 ? 0 : raw;
}

function App() {
  const [locationState, setLocationState] = useState(getLocationState);
  const { pathname, search } = locationState;

  useEffect(() => {
    const onPopState = () => {
      setLocationState(getLocationState());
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
    const showRoute = parseShowRoute(pathname);
    if (showRoute) {
      const matchedShow = showsContent.items.find((item) => item.id === showRoute.showId);
      if (matchedShow && showRoute.isSeats) {
        document.title = `${seatingContent.labels.pageHeadingPrefix} · ${matchedShow.title} — ${siteContent.houseName}`;
        return;
      }
      document.title = matchedShow
        ? `${matchedShow.title} — ${siteContent.houseName}`
        : siteContent.houseName;
      return;
    }
    document.title = `${siteContent.houseName} — ${siteContent.seasonLabel}`;
  }, [pathname]);

  const navigate = (target) => {
    const [pathAndQuery, hash] = target.split('#');
    const [nextPath, nextQuery] = (pathAndQuery || '/').split('?');
    const resolvedPath = nextPath || '/';
    const resolvedQuery = nextQuery ? `?${nextQuery}` : '';

    /* Season route is not built yet, so route cleanly to Home's ongoing bill. */
    const effectivePath = resolvedPath === '/season' ? '/' : resolvedPath;
    const effectiveQuery = resolvedPath === '/season' ? '' : resolvedQuery;
    const effectiveHash = resolvedPath === '/season' ? 'ongoing-shows' : hash;

    const currentFull = `${window.location.pathname}${window.location.search}`;
    const targetFull = `${effectivePath}${effectiveQuery}`;

    if (currentFull !== targetFull || effectiveHash) {
      const url = effectiveHash ? `${targetFull}#${effectiveHash}` : targetFull;
      window.history.pushState({}, '', url);
      setLocationState({ pathname: effectivePath, search: effectiveQuery });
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
    const showRoute = parseShowRoute(pathname);
    if (showRoute) {
      if (showRoute.isSeats) {
        return (
          <SeatSelectionPage
            key={`${showRoute.showId}-${search}`}
            showId={showRoute.showId}
            initialDateIndex={getDateIndexFromSearch(search)}
            onNavigate={navigate}
          />
        );
      }
      return <ShowPage showId={showRoute.showId} onNavigate={navigate} />;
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

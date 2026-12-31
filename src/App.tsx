import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { TaglineReveal } from './components/TaglineReveal';
import { Bench } from './components/Bench';
import { Consistency } from './components/Consistency';
import { WatchLab } from './components/WatchLab';
import { FastLint } from './components/FastLint';
import { Quickstart } from './components/Quickstart';
import { Story } from './components/Story';
import { Credits, FinalCta, Foot } from './components/Closing';
import { NotFoundPage } from './components/NotFound';
import { DocsApp } from './docs/DocsApp';
import { skipToMain, useRoute, useRouteScroll } from './lib/router';

export default function App() {
  const route = useRoute();
  useRouteScroll(route);

  if (route.startsWith('docs')) return <DocsApp route={route} />;
  if (route) return <NotFoundPage route={route} />;

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden" onClick={skipToMain}>
        跳到主要内容
      </a>
      <Nav />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Stats />
        <TaglineReveal />
        <Bench />
        <Consistency />
        <WatchLab />
        <FastLint />
        <Quickstart />
        <Story />
        <Credits />
        <FinalCta />
      </main>
      <Foot />
    </>
  );
}

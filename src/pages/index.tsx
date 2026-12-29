import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';
import Playground from '../components/Playground';

const DOORS = [
  ['Make your first change', 'Start a project and approve one change. No code needed.', '/first-change'],
  ['Connect your AI', 'Let ChatGPT, Codex or your own agent suggest changes.', '/connect'],
  ['Build with T3X', 'Use the engine in your own code, in about a minute.', '/parts'],
];

const GROUPS = [
  {
    title: 'Start here',
    pages: [
      ['What is T3X?', '/what-is-t3x'],
      ['How a change works', '/how-it-works'],
      ['Three examples to try', '/examples'],
      ['How T3X compares', '/compare'],
    ],
  },
  {
    title: 'Use T3X',
    pages: [
      ['Make your first change', '/first-change'],
      ['Read and approve a change', '/read-a-change'],
      ['Look back and undo', '/look-back'],
      ['Share a project', '/share'],
      ['Limits today', '/limits'],
    ],
  },
  {
    title: 'Set it up',
    pages: [
      ['Run it on your computer', '/quickstart'],
      ['Connect the AI you already use', '/connect'],
      ['Use an agent on your computer', '/connect/agents'],
      ['What your AI may do', '/connect/permissions'],
      ['Run it on a server', '/release/deployment'],
    ],
  },
  {
    title: 'The parts',
    pages: [
      ['All parts at a glance', '/parts'],
      ['YOps, 18 exact operations', '/yops'],
      ['Schemas', '/schemas'],
      ['Records', '/records'],
      ['Command line', '/preview/cli'],
      ['API', '/preview/api'],
    ],
  },
];

export default function Home(): ReactNode {
  return (
    <Layout description="Try a change in T3X, then learn to use it, set it up and build with it.">
      <main className="home">
        <h1>Change one thing. Keep the rest right.</h1>
        <p className="lead">
          Press a request and see what would change. Some are wrong on purpose. The T3X engine runs
          right here, in your browser.
        </p>
        <Playground />
        <div className="doors">
          {DOORS.map(([title, text, to]) => (
            <Link key={to} to={to}>
              <b>{title}</b>
              {text}
            </Link>
          ))}
        </div>
        <div className="groups">
          {GROUPS.map(({ title, pages }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              {pages.map(([label, to]) => (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ))}
            </nav>
          ))}
        </div>
      </main>
    </Layout>
  );
}

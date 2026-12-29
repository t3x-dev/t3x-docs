import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import type { ReactNode } from 'react';

const GROUPS = [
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
    title: 'Connect your AI',
    pages: [
      ['Connect the AI you already use', '/connect'],
      ['What your AI may do', '/connect/permissions'],
      ['Use an agent on your computer', '/connect/agents'],
    ],
  },
  {
    title: 'For developers',
    pages: [
      ['Run it on your computer', '/quickstart'],
      ['YOps, all 18 operations', '/yops/operations'],
      ['Schemas', '/schemas'],
      ['Command line', '/preview/cli'],
      ['API', '/preview/api'],
      ['Releases and security', '/release'],
    ],
  },
];

export default function Home(): ReactNode {
  return (
    <Layout description="Make your first change, connect your AI, or build with T3X.">
      <main className="home">
        <h1>What do you want to do?</h1>
        <div className="doors">
          <Link to="/first-change">
            <span>
              <del>Launch day 4 March</del>
              <ins>Launch day 11 March</ins>
            </span>
            <span>
              <b>Make your first change</b>
              Start here. No code needed.
            </span>
          </Link>
          <Link to="/connect">
            <b>Connect your AI</b>
            Let ChatGPT, Codex or your own agent suggest changes.
          </Link>
          <Link to="/quickstart">
            <b>Build with T3X</b>
            Run it yourself, or use the engine in your code.
          </Link>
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

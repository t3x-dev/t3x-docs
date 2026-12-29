import { type ReactNode, useEffect, useState } from 'react';
import type { Outcome } from './engine';
import { type Ask, type Doc, EXAMPLES, type Example, type ExampleId } from './examples';
import styles from './styles.module.css';

interface PlaygroundProps {
  /** Show one example only. Leave it out to let the reader choose. */
  example?: ExampleId;
}

export default function Playground({ example }: PlaygroundProps): ReactNode {
  const [chosen, setChosen] = useState<ExampleId>(example ?? 'launch');
  return (
    <section className={styles.playground} aria-label="Try a change">
      {!example && (
        <div className={styles.tabs}>
          {(Object.keys(EXAMPLES) as ExampleId[]).map((id) => (
            <button key={id} type="button" aria-pressed={id === chosen} onClick={() => setChosen(id)}>
              {EXAMPLES[id].label}
            </button>
          ))}
        </div>
      )}
      <Project key={chosen} example={EXAMPLES[chosen]} />
    </section>
  );
}

interface Version {
  doc: Doc;
  label: string;
}

interface Proposal extends Ask {
  outcome: Outcome;
}

function Project({ example }: { example: Example }) {
  const [versions, setVersions] = useState<Version[]>([{ doc: example.doc, label: 'Where it started' }]);
  const [proposal, setProposal] = useState<Proposal>();
  const current = versions[versions.length - 1];
  const outcome = proposal?.outcome;
  const proposed = outcome && 'doc' in outcome ? outcome.doc : current.doc;

  // Open with a change on screen, so the reader sees one before pressing anything.
  useEffect(() => {
    propose(example.asks[0]);
  }, [example]);

  async function propose(ask: Ask) {
    // The engine is only needed once someone tries a change.
    const { tryChange } = await import('./engine');
    setProposal({ ...ask, outcome: tryChange(current.doc, ask.yops, example.schema) });
  }

  function save(version: Version) {
    setVersions([...versions, version]);
    setProposal(undefined);
  }

  return (
    <div className={styles.project}>
      <div className={styles.document}>
        <h3>
          The project <small>version {versions.length}</small>
        </h3>
        <Fields was={current.doc} now={proposed} />
      </div>
      <div className={styles.side}>
        <h3>Ask for a change</h3>
        <div className={styles.asks}>
          {example.asks.map((ask) => (
            <button
              key={ask.say}
              type="button"
              aria-pressed={ask.say === proposal?.say}
              onClick={() => propose(ask)}
            >
              {ask.say}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {proposal && (
            <div className={styles.verdict}>
              <Verdict outcome={proposal.outcome} changed={current.doc !== proposed} />
              {proposal.outcome.kind === 'ready' && (
                <button
                  type="button"
                  className={styles.approve}
                  onClick={() => save({ doc: proposed, label: proposal.say })}
                >
                  Approve
                </button>
              )}
              <button type="button" onClick={() => setProposal(undefined)}>
                {proposal.outcome.kind === 'ready' ? 'Reject' : 'Close'}
              </button>
              <details>
                <summary>See the exact change</summary>
                <textarea
                  aria-label="The exact change, in YOps"
                  spellCheck={false}
                  rows={4}
                  value={proposal.yops}
                  onChange={(event) => propose({ say: proposal.say, yops: event.target.value })}
                />
                <p>This is YOps. Edit it, and the result follows.</p>
              </details>
            </div>
          )}
        </div>
        <h3>History</h3>
        <ol className={styles.history} reversed>
          {versions
            .map((version, index) => (
              <li key={index}>
                {version.label}
                {index < versions.length - 1 && (
                  <button
                    type="button"
                    aria-label={`Go back to: ${version.label}`}
                    onClick={() => save({ doc: version.doc, label: `Back to version ${index + 1}` })}
                  >
                    Go back
                  </button>
                )}
              </li>
            ))
            .reverse()}
        </ol>
      </div>
    </div>
  );
}

function Verdict({ outcome, changed }: { outcome: Outcome; changed: boolean }) {
  switch (outcome.kind) {
    case 'ready':
      return changed ? (
        <p>
          <b>Ready for you.</b> Only the marked lines change. Nothing counts until you approve.
        </p>
      ) : (
        <p>Nothing changes.</p>
      );
    case 'rule':
      return (
        <p>
          <b>Stopped by a rule.</b> {outcome.message}
        </p>
      );
    case 'old':
      return (
        <p>
          <b>Stopped: the project has moved on.</b> This change was written for a different version.
        </p>
      );
    case 'failed':
      return (
        <p>
          <b>This change cannot be applied.</b> {outcome.message}
        </p>
      );
  }
}

/** Every field of both versions, with only the differences marked. */
function Fields({ was, now }: { was: Doc; now: Doc }) {
  return (
    <ul>
      {[...new Set([...Object.keys(was), ...Object.keys(now)])].map((key) => {
        const before = was[key];
        const after = now[key];
        const name = key.replaceAll('_', ' ');
        if (typeof before === 'object' || typeof after === 'object') {
          return (
            <li key={key}>
              <strong>{name}</strong>
              <Fields
                was={typeof before === 'object' ? before : {}}
                now={typeof after === 'object' ? after : {}}
              />
            </li>
          );
        }
        return (
          <li key={key} className={styles.field}>
            <span>{name}</span>
            <span>
              {before === after ? (
                String(before)
              ) : (
                <>
                  {before !== undefined && <del>{String(before)}</del>}{' '}
                  {after !== undefined && <ins>{String(after)}</ins>}
                </>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

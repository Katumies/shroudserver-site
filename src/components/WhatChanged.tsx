import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {date, parts, rowsOf, type Change} from '../data/entries';
import {levels} from '../data/status';
import StatusMark from './StatusMark';
import styles from './WhatChanged.module.css';

// The changes under the parts of the game they belong to.
const byPart = (changes: Change[]) =>
  parts.map((part) => ({part, list: changes.filter((c) => c.area === part.id)})).filter((p) => p.list.length > 0);

// Before and after, as it was when the entry happened.
export default function WhatChanged({changes}: {changes: Change[]}): ReactNode {
  return (
    <aside className={styles.changed} aria-labelledby="what-changed">
      <h2 id="what-changed">What changed</h2>
      {byPart(changes).map(({part, list}) => (
        <section key={part.id}>
          <h3>{part.title}</h3>
          {list.map((c) => c.was ? (
            <dl key={c.text}>
              <div><dt>Before</dt><dd>{c.was}</dd></div>
              <div><dt>After</dt><dd>{c.text}</dd></div>
            </dl>
          ) : <p key={c.text}>{c.text}</p>)}
          {part.id === 'behind' && <p className={styles.quiet}>Nothing you would see in the game.</p>}
        </section>
      ))}
    </aside>
  );
}

// The same things on the Status page, always as they are there now.
export function StatusToday({changes}: {changes: Change[]}): ReactNode {
  const list = byPart(changes).filter(({part}) => part.id !== 'behind');
  if (list.length === 0) return null;
  return (
    <aside className={styles.today} aria-labelledby="status-today">
      <h2 id="status-today">Where it stands today</h2>
      {list.map(({part, list: own}) => {
        const rows = own.flatMap(rowsOf);
        return (
          <section key={part.id}>
            <h3><Link to={`/status#${part.id}`}>{part.title}</Link></h3>
            {rows.length === 0 && <p className={styles.quiet}>No row of its own.</p>}
            <ul>
              {rows.map((r) => (
                <li key={r.text}>
                  <span><StatusMark level={r.level} /></span>
                  <span>{r.text} <small>{levels[r.level].title}{r.seen && <>, <time dateTime={r.seen}>{date(r.seen, {day: 'numeric', month: 'short', year: 'numeric'})}</time></>}</small></span>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </aside>
  );
}

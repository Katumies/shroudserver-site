import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {date, levelOf, parts, type Entry} from '../data/entries';
import {levels} from '../data/status';
import StatusMark from './StatusMark';
import styles from './ChangeList.module.css';

export function MarkKey(): ReactNode {
  return (
    <p className={styles.key}>
      How each thing stands today:
      {(['game', 'fake', 'not'] as const).map((l) => <span key={l}><StatusMark level={l} /> {levels[l].title.toLowerCase()}</span>)}
    </p>
  );
}

// What changed, under the same parts of the game and in the same order as on Status.
export default function ChangeList({entries}: {entries: Entry[]}): ReactNode {
  return (
    <div className={styles.list}>
      {parts.map((part) => {
        const here = entries.filter((e) => e.changes.some((c) => c.area === part.id));
        if (here.length === 0) return null;
        return (
          <section key={part.id} className={styles.part}>
            <h3>{part.id === 'behind' ? part.title : <Link to={`/status#${part.id}`}>{part.title}</Link>}</h3>
            <ul>
              {here.map((e) => (
                <li key={e.slug}>
                  {e.changes.filter((c) => c.area === part.id).map((c) => {
                    const level = levelOf(c);
                    return (
                      <p key={c.text}>
                        <span className={styles.mark}>{level ? <StatusMark level={level} /> : <span aria-hidden="true">-</span>}</span>
                        <span>{c.text}{level && <span className={styles.hidden}> Today: {levels[level].title}.</span>}</span>
                      </p>
                    );
                  })}
                  <div className={styles.story}>
                    <Link to={`/worklog/${e.slug}`}>{e.title}</Link>
                    <time dateTime={e.date}>{date(e.date, {day: 'numeric', month: 'short'})}</time>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

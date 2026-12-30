import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {useEntries} from '../data/entries';
import {levels, type Feature} from '../data/status';
import StatusMark from './StatusMark';
import styles from './FeatureList.module.css';

const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'});

// In December 2026 the server moved to the newest version of the game.
const older = (iso: string) => iso < '2026-12';

type Row = Omit<Feature, 'level'> & {level?: Feature['level']};

export default function FeatureList({rows}: {rows: Row[]}): ReactNode {
  const entries = useEntries();
  const stories = (text: string) => entries.filter((e) => e.changes.some((c) => c.rows?.includes(text)));
  return (
    <ul className={styles.list}>
      {rows.map((f) => (
        <li key={f.text}>
          <span className={styles.mark}>{f.level ? <StatusMark level={f.level} /> : <span aria-hidden="true">-</span>}</span>
          <span>
            {f.text}
            {f.level && <span className={styles.hidden}>, {levels[f.level].title}</span>}
            {(f.note || stories(f.text).length > 0) && (
              <span className={styles.detail}>
                {f.note} {stories(f.text).map((e, i) => <span key={e.slug}>{i === 0 ? 'Worklog: ' : ', '}<Link to={`/worklog/${e.slug}`}>{e.title}</Link></span>)}
              </span>
            )}
          </span>
          {f.seen && <span className={styles.when}><time dateTime={f.seen}>{shortDate(f.seen)}</time>{older(f.seen) && <span>older game version</span>}</span>}
        </li>
      ))}
    </ul>
  );
}

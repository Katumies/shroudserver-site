import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {areas} from '../data/status';
import styles from './AreaCounts.module.css';

const done = areas.reduce((n, a) => n + a.size[0], 0);
const total = areas.reduce((n, a) => n + a.size[1], 0);

export {done, total};

export default function AreaCounts(): ReactNode {
  return (
    <table className={styles.table}>
      <thead className={styles.hidden}><tr><th>Area</th><th>Done of all</th></tr></thead>
      <tbody>
        {areas.map((a) => (
          <tr key={a.id}>
            <th scope="row">
              <Link to={`/status#${a.id}`}>{a.title}</Link>
              <span className={styles.bar} aria-hidden="true"><span style={{width: `${(100 * a.size[0]) / a.size[1]}%`}} /></span>
            </th>
            <td>{a.size[0]} of {a.size[1]}</td>
          </tr>
        ))}
        <tr className={styles.sum}><th scope="row">All</th><td>{done} of {total}</td></tr>
      </tbody>
    </table>
  );
}

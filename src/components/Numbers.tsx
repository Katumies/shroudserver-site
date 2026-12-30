import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import type {Fact, Group, Row} from '../data/numbers';
import styles from './Numbers.module.css';

const show = (n: number) => n.toLocaleString('en-GB');

// A section starts with a dark bar, as the boxes on the front page do.
export function Band({id, children}: {id: string; children: ReactNode}): ReactNode {
  return <h2 id={id} className={styles.band}>{children}</h2>;
}

function More({link}: {link?: [string, string]}): ReactNode {
  return link ? <> <Link to={link[1]}>{link[0]}</Link></> : null;
}

// The few numbers to remember, large.
export function Tiles({items}: {items: Fact[]}): ReactNode {
  return (
    <ul className={styles.tiles}>
      {items.map((f) => (
        <li key={f.text}>
          <strong>{f.n}{f.unit && <small> {f.unit}</small>}</strong> <span>{f.text}</span>
        </li>
      ))}
    </ul>
  );
}

// One number per line: the number on the left, its sentence on the right.
export function Facts({rows}: {rows: Fact[]}): ReactNode {
  return (
    <ul className={styles.facts}>
      {rows.map((f) => (
        <li key={f.n + f.text}>
          <span className={styles.num}><strong>{f.n}</strong>{f.unit && <> <small>{f.unit}</small></>}</span>{' '}
          <span>{f.text}<More link={f.link} /></span>
        </li>
      ))}
    </ul>
  );
}

// A price list: what a thing takes, in lines of code.
export function Prices({rows}: {rows: Fact[]}): ReactNode {
  return (
    <ul className={styles.prices}>
      {rows.map((f) => (
        <li key={f.text}>
          <span>{f.link ? <Link to={f.link[1]}>{f.text}</Link> : f.text}</span>
          <i aria-hidden="true" />
          <span className={styles.price}><strong>{f.n}</strong> lines</span>
        </li>
      ))}
    </ul>
  );
}

// Rows with a bar each. The longest bar is the largest row of the whole list.
export function Bars({groups, rows, unit}: {groups?: Group[]; rows?: Row[]; unit?: string}): ReactNode {
  const all: Group[] = groups ?? [{title: '', rows: rows ?? []}];
  const most = Math.max(...all.flatMap((g) => g.rows.map(([, n]) => n)));
  return (
    <div className={styles.bars}>
      {all.map((g) => (
        <section key={g.title}>
          {g.title && (
            <h3>
              <span>{g.title}</span>
              {g.rows.length > 1 && <span>{show(g.rows.reduce((sum, [, n]) => sum + n, 0))}</span>}
            </h3>
          )}
          <ul>
            {g.rows.map(([name, n]) => (
              <li key={name}>
                <span className={styles.name}>{name}</span>
                <span className={styles.track} aria-hidden="true"><i style={{width: `${(100 * n) / most}%`}} /></span>
                <span className={styles.value}>{show(n)}{unit === '%' ? ' %' : unit && <span className={styles.hidden}> {unit}</span>}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

// One square for every thousand lines.
export function Blocks({groups}: {groups: {title: string; lines: number; note?: string; own?: boolean}[]}): ReactNode {
  return (
    <div className={styles.blocks}>
      {groups.map((g) => (
        <section key={g.title}>
          <h3><span>{g.title}</span><span>{show(g.lines)}</span></h3>
          <div className={g.own ? styles.own : styles.other} aria-hidden="true">
            {Array.from({length: Math.round(g.lines / 1000)}, (_, i) => <i key={i} />)}
          </div>
          {g.note && <p>{g.note}</p>}
        </section>
      ))}
    </div>
  );
}

// One bar cut in parts, with the numbers written under it.
export function Share({parts}: {parts: Row[]}): ReactNode {
  const total = parts.reduce((sum, [, n]) => sum + n, 0);
  return (
    <div className={styles.share}>
      <div className={styles.whole} aria-hidden="true">
        {parts.map(([name, n], i) => <i key={name} className={styles[`part${i}`]} style={{width: `${(100 * n) / total}%`}} />)}
      </div>
      <ul>
        {parts.map(([name, n], i) => (
          <li key={name}><i className={styles[`part${i}`]} aria-hidden="true" /> {name} <strong>{show(n)}</strong></li>
        ))}
      </ul>
    </div>
  );
}

const day = (s: string) => Date.parse(`${s}T00:00:00Z`);
const from = day('2023-08-01');
const to = day('2027-01-01');
const x = (s: string) => (1000 * (day(s) - from)) / (to - from);
const top = 44000;
const y = (n: number) => 400 - (400 * n) / top;

// The size of the server over the years, as steps. The labels are text, so they stay readable on a phone.
export function Growth({points, marks, notes}: {points: [string, number][]; marks: {at: string; when: string; text: string}[]; notes: {flat: string; end: string; caption: string; summary: string}}): ReactNode {
  const last = points[points.length - 1];
  let line = `M${x(points[0][0]).toFixed(1)},${y(points[0][1]).toFixed(1)}`;
  for (const [d, n] of points.slice(1)) line += `H${x(d).toFixed(1)}V${y(n).toFixed(1)}`;
  const years = [2023, 2024, 2025, 2026];
  const at = (day: string) => points.filter(([d]) => d <= day).pop() ?? points[0];
  return (
    <figure className={styles.growth}>
      <div className={styles.plot} role="img" aria-label={notes.summary}>
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true">
          {[10000, 20000, 30000, 40000].map((n) => <line key={n} x1="0" x2="1000" y1={y(n)} y2={y(n)} className={styles.grid} />)}
          {years.slice(1).map((yr) => <line key={yr} x1={x(`${yr}-01-01`)} x2={x(`${yr}-01-01`)} y1="0" y2="400" className={styles.grid} />)}
          <path d={`${line}V400H${x(points[0][0]).toFixed(1)}Z`} className={styles.area} />
          <path d={line} className={styles.line} />
        </svg>
        {[10000, 20000, 30000, 40000].map((n) => (
          <span key={n} className={styles.tick} style={{top: `${y(n) / 4}%`}} aria-hidden="true">{show(n)}</span>
        ))}
        <span className={styles.flat} style={{left: `${x(points[0][0]) / 10}%`, top: `${y(4000) / 4}%`}} aria-hidden="true">{notes.flat}</span>
        {marks.map((m, i) => (
          <span key={m.at} className={styles.mark} style={{left: `${Math.max(0, x(m.at)) / 10}%`, top: `${y(at(m.at)[1]) / 4}%`}} aria-hidden="true">{i + 1}</span>
        ))}
        <span className={styles.end} style={{top: `${y(last[1]) / 4}%`}} aria-hidden="true">{notes.end}</span>
      </div>
      <div className={styles.years} aria-hidden="true">
        {years.map((yr) => {
          const a = Math.max(0, x(`${yr}-01-01`));
          const b = x(`${yr + 1}-01-01`);
          return <span key={yr} style={{left: `${a / 10}%`, width: `${(b - a) / 10}%`}}>{yr}</span>;
        })}
      </div>
      <figcaption>{notes.caption}</figcaption>
      <ol className={styles.marks}>
        {marks.map((m, i) => <li key={m.at}><span className={styles.dot} aria-hidden="true">{i + 1}</span><span><strong>{m.when}.</strong> {m.text}</span></li>)}
      </ol>
    </figure>
  );
}

const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const level = (n: number) => (n === 0 ? 0 : n < 10 ? 1 : n < 100 ? 2 : n < 400 ? 3 : 4);

// Commits by month: a row for each year, a column for each month. The number is in the cell, the shade only helps.
export function Months({data}: {data: [number, number[]][]}): ReactNode {
  return (
    <table className={styles.months}>
      <caption>Commits by month, merges not counted</caption>
      <thead>
        <tr>
          <td />
          {names.map((m) => <th key={m} scope="col"><abbr title={m}>{m[0]}</abbr></th>)}
        </tr>
      </thead>
      <tbody>
        {data.map(([year, counts]) => (
          <tr key={year}>
            <th scope="row">{year}</th>
            {counts.map((n, i) => <td key={i} className={styles[`l${level(n)}`]}>{n > 0 ? n : <span className={styles.hidden}>0</span>}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

import {useEffect, useRef, useState, type ReactNode} from 'react';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import {useLocation} from '@docusaurus/router';
import {areas, levels, updated, type Area, type Level} from '../data/status';
import FeatureList from './FeatureList';
import styles from './StatusMap.module.css';

// One line per area, always on screen. Keep in step with the counts in data/status.ts.
const lines: Record<string, string> = {
  'getting-in': 'Login, characters, entering the world, logging out.',
  character: 'Missing: specializations, character statistics, paying for a new look.',
  travel: 'Scenes are not in this count. About seven places have ever loaded.',
  quests: 'The count does not say how many quests there are. About 70 rewards are written, all in the first areas.',
  items: 'Bags, loot, gold and merchants work. No player vendors (the biggest part), mail (about 12), bank (about 7), trading (about 8), repairs or loot rolls.',
  fighting: 'Health, death, effects and every swing work. Sixteen creatures died to a bow in one session. No duels, traps, control points, battlegrounds or ransom. Magic never tried.',
  crafting: 'Gathering, water, recipe check, crafting. Two recipes (iron and copper ingot), only iron made. No farming, enchanting, salvage or brewing.',
  together: 'Friends, chat, seeing each other (fake players only so far). No guilds and guild wars (about 22), parties (about 14) or whispers.',
  housing: 'Houses, player towns, pets. All of it is still to do.',
  new: 'Came to the game between August and December. About a quarter of it is ships and the sea.',
};

const share = (a: Area) => a.size[0] / a.size[1];
const bands: {title: string; has: (a: Area) => boolean}[] = [
  {title: 'Most requests done', has: (a) => share(a) >= 0.66},
  {title: 'Started', has: (a) => share(a) > 0 && share(a) < 0.66},
  {title: 'Nothing yet', has: (a) => a.size[0] === 0},
];

const sum = (list: Area[], i: 0 | 1) => list.reduce((n, a) => n + a.size[i], 0);
const order = Object.keys(levels) as Level[];

function Squares({done, total}: {done: number; total: number}) {
  return (
    <span className={styles.squares} aria-hidden="true">
      {Array.from({length: total}, (_, i) => <i key={i} className={i < done ? styles.full : undefined} />)}
    </span>
  );
}

export default function StatusMap(): ReactNode {
  const anchors = useBrokenLinks();
  ['missing', ...areas.map((a) => a.id)].forEach((id) => anchors.collectAnchor(id));
  const [onlyMissing, setOnlyMissing] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const {hash} = useLocation();

  const openAll = (open: boolean) => root.current?.querySelectorAll('details').forEach((d) => { d.open = open; });

  // A link to an area opens it. A link to #missing opens everything, missing rows only.
  useEffect(() => {
    const id = hash.slice(1);
    if (id === 'missing') {
      setOnlyMissing(true);
      openAll(true);
    } else if (areas.some((a) => a.id === id)) {
      const el = document.getElementById(id) as HTMLDetailsElement;
      el.open = true;
      el.scrollIntoView();
    }
  }, [hash]);

  return (
    <div ref={root}>
      <p className={styles.total}>
        <strong>{sum(areas, 0)}</strong> <span>of {sum(areas, 1)} done. About a fifth.</span>
      </p>
      <p className={styles.key}>
        One square is one kind of thing the game can ask the server to do.
        <span><i className={styles.full} aria-hidden="true" /> filled: it does something real here</span>
        <span><i aria-hidden="true" /> hollow: it doesn’t yet</span>
      </p>

      <div className={styles.tools} id="missing">
        <button type="button" onClick={() => openAll(true)}>Open all</button>
        <button type="button" onClick={() => openAll(false)}>Close all</button>
        <label><input type="checkbox" checked={onlyMissing} onChange={(e) => setOnlyMissing(e.target.checked)} /> Missing rows only</label>
      </div>

      {bands.map((band) => {
        const list = areas.filter(band.has);
        return (
          <section key={band.title}>
            <h2 className={styles.band}>
              {band.title} <span>{sum(list, 0)} of {sum(list, 1)}</span>
            </h2>
            {list.map((a) => (
              <details key={a.id} id={a.id} className={styles.area}>
                <summary>
                  <span className={styles.name}>{a.title}</span>
                  <span className={styles.count}><b>{a.size[0]}</b> of {a.size[1]}<span className={styles.hidden}> done</span></span>
                  <Squares done={a.size[0]} total={a.size[1]} />
                  <span className={styles.line}>{lines[a.id]}</span>
                </summary>
                <div className={styles.inside}>
                  {a.note && <p>{a.note}</p>}
                  {order.map((level) => {
                    const rows = a.features.filter((f) => f.level === level);
                    if (rows.length === 0 || (onlyMissing && level !== 'not')) return null;
                    return (
                      <div key={level}>
                        <h3>{levels[level].title} <span>({rows.length})</span></h3>
                        <FeatureList rows={rows} />
                      </div>
                    );
                  })}
                  {onlyMissing && a.features.every((f) => f.level !== 'not') && <p>No missing rows listed here.</p>}
                </div>
              </details>
            ))}
          </section>
        );
      })}

      <ul className={styles.fine}>
        <li>This counts requests, not content. Most scenes, quests, shops and recipes are missing, even where the squares look full.</li>
        <li>An empty or fixed answer is not counted. Admin, test and store things are left out.</li>
        <li>Counted by script and by hand on {updated}, against the version of the game I updated to in December. Newer versions have added things since.</li>
        <li>Every square filled would still not mean it matches the real server.</li>
        <li>The squares and the rows inside each part are counted separately, so the two don’t add up to each other.</li>
      </ul>
    </div>
  );
}

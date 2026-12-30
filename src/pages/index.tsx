import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import AreaCounts from '../components/AreaCounts';
import ChangeList, {MarkKey} from '../components/ChangeList';
import {date, monthOf, useEntries} from '../data/entries';
import {updated} from '../data/status';
import styles from './index.module.css';

export default function Home(): ReactNode {
  const entries = useEntries();
  // The two newest months, newest on top, and older ones until there are at least five entries.
  const months: string[] = [];
  for (const e of entries) {
    if (months.includes(monthOf(e.date))) continue;
    if (months.length >= 2 && entries.filter((x) => months.includes(monthOf(x.date))).length >= 5) break;
    months.push(monthOf(e.date));
  }
  return (
    <Layout title="Home" description="Katu's worklog about writing a server for Shroud of the Avatar, as a fan project.">
      <main className={styles.page}>
        <h1 className={styles.hidden}>ShroudServer</h1>
        <div className={styles.news}>
          {months.map((m) => (
            <section key={m} className={styles.box}>
              <h2 className={styles.bar}>What changed in {date(`${m}-01`, {month: 'long', year: 'numeric'})}</h2>
              <ChangeList entries={entries.filter((e) => monthOf(e.date) === m)} />
            </section>
          ))}
          <MarkKey />
          <p><Link to="/worklog">Earlier months</Link></p>
        </div>

        <aside className={styles.side}>
          <section className={styles.box}>
            <h2 className={styles.bar}>What is this?</h2>
            <div className={styles.body}>
              <p>I'm Katu. I have played Shroud of the Avatar for over 1,500 hours, and now I'm writing my own server for it, to see if I can.</p>
              <p>It's a fan project. There is nothing here to download or join. If you want to play, play the real game. <Link to="/about">More about it</Link></p>
            </div>
          </section>
          <section className={styles.box}>
            <h2 className={styles.bar}>Where it stands</h2>
            <div className={styles.body}>
              <p>The first few scenes work, for one player. You can fight, loot, shop, mine, fish and smelt.</p>
              <AreaCounts />
              <p>This counts the kinds of things the game can ask for, and how many of them my server really does. Most of the game's content is missing on top of that. Updated {updated}. <Link to="/status">What works and what doesn't</Link></p>
            </div>
          </section>
        </aside>
      </main>
    </Layout>
  );
}

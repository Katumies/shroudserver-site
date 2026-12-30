import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import SearchMetadata from '@theme/SearchMetadata';
import type {Props} from '@theme/BlogListPage';
import ChangeList, {MarkKey} from '../../components/ChangeList';
import {date, monthOf, useEntries} from '../../data/entries';
import styles from './styles.module.css';

// The worklog by month, and each month by part of the game.
export default function BlogListPage({metadata}: Props): ReactNode {
  const entries = useEntries();
  const months = [...new Set(entries.map((e) => monthOf(e.date)))];
  return (
    <Layout title={metadata.blogTitle} description={metadata.blogDescription}>
      <SearchMetadata tag="blog_posts_list" />
      <main className={styles.page}>
        <h1>Worklog</h1>
        <p>What changed each month, under the same headings as on the <Link to="/status">Status page</Link>. The link under each line is the story behind it.</p>
        <MarkKey />
        {months.map((m) => (
          <section key={m} className={styles.box} id={m}>
            <h2>{date(`${m}-01`, {month: 'long', year: 'numeric'})}</h2>
            <ChangeList entries={entries.filter((e) => monthOf(e.date) === m)} />
          </section>
        ))}
      </main>
    </Layout>
  );
}

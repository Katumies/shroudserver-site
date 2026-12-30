import type {ReactNode} from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import Title from '@theme/BlogPostItem/Header/Title';

const date = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});

export default function BlogPostItemHeader(): ReactNode {
  const {metadata} = useBlogPost();
  return (
    <header>
      <Title />
      <p className="margin-top--sm">
        <time dateTime={metadata.date}>{date(metadata.date)}</time>
        {' · '}{Math.ceil(metadata.readingTime ?? 1)} min read
      </p>
    </header>
  );
}

import type {ReactNode} from 'react';
import Content from '@theme-original/BlogPostItem/Content';
import type {Props} from '@theme/BlogPostItem/Content';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import WhatChanged, {StatusToday} from '../../../components/WhatChanged';
import styles from '../../../components/WhatChanged.module.css';
import type {Change} from '../../../data/entries';

export default function ContentWrapper(props: Props): ReactNode {
  const {frontMatter, isBlogPostPage} = useBlogPost();
  const changes = (frontMatter as {changes?: unknown}).changes as Change[];
  if (!isBlogPostPage) {
    return <><p><strong>{changes.map((c) => c.text).join(' ')}</strong></p><Content {...props} /></>;
  }
  return <div className={styles.entry}><WhatChanged changes={changes} /><Content {...props} /><StatusToday changes={changes} /></div>;
}

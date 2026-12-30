import MDXComponents from '@theme-original/MDXComponents';
import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

// Lets every page use the "In English / In jargon" tabs without importing them.
export default {...MDXComponents, Tabs, TabItem};

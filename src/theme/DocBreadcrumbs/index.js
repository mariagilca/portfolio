import React from 'react';
import {useSidebarBreadcrumbs, useDoc} from '@docusaurus/plugin-content-docs/client';
import DocBreadcrumbsStructuredData from '@theme/DocBreadcrumbs/StructuredData';
import {ArrowLeft} from '@phosphor-icons/react/dist/ssr/ArrowLeft';
import Link from '@docusaurus/Link';
import FocusModeToggle from '@site/src/components/FocusModeToggle';
import {workPath} from '@site/src/components/work';
import styles from './styles.module.css';

export default function DocBreadcrumbs() {
  const breadcrumbs = useSidebarBreadcrumbs();
  const {metadata} = useDoc();
  const overview = metadata.id === 'overview';
  return (
    <div className={styles.row}>
      {breadcrumbs && <DocBreadcrumbsStructuredData breadcrumbs={breadcrumbs} />}
      <nav className="theme-doc-breadcrumbs" aria-label="Breadcrumbs">
        <Link to={overview ? '/' : workPath}>
          <ArrowLeft size={17} aria-hidden="true" />
          {overview ? 'Home' : 'Portfolio overview'}
        </Link>
      </nav>
      <FocusModeToggle />
    </div>
  );
}

import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {HtmlClassNameProvider, ThemeClassNames} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import {ArrowRight} from '@phosphor-icons/react/dist/ssr/ArrowRight';
import styles from './styles.module.css';

export default function BlogListPage({metadata, items, ...props}) {
  const {blogTitle, blogDescription} = metadata;

  return (
    <HtmlClassNameProvider
      className={clsx(ThemeClassNames.wrapper.blogPages, ThemeClassNames.page.blogListPage)}>
      <SearchMetadata tag="blog_posts_list" />
      <BlogListPageStructuredData {...props} metadata={metadata} items={items} />
      <Layout title={blogTitle} description={blogDescription}>
        <main className={styles.page}>
          <header>
            <h1>{blogTitle}</h1>
            <p>{blogDescription}</p>
          </header>
          <ul className={styles.list}>
            {items.map(({content}) => {
              const {title, description, date, permalink, readingTime} = content.metadata;
              return (
                <li key={permalink}>
                  <Link to={permalink}>
                    <div>
                      <div className={styles.meta}>
                        <time dateTime={date}>
                          {new Date(date).toLocaleDateString('en-GB', {
                            day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
                          })}
                        </time>
                        {readingTime && <span>{Math.ceil(readingTime)} min read</span>}
                      </div>
                      <h2>{title}</h2>
                      <p>{description}</p>
                    </div>
                    <ArrowRight size={24} weight="light" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className={styles.more}>
            <Link to="/blog/tags">Browse by topic <ArrowRight size={17} aria-hidden="true" /></Link>
            <Link to="/blog/archive">Archive <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <BlogListPaginator metadata={metadata} />
        </main>
      </Layout>
    </HtmlClassNameProvider>
  );
}

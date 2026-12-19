import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {ArrowRight} from '@phosphor-icons/react/dist/ssr/ArrowRight';
import {Initial, Tapestry} from '../components/Letterpress';
import {projects, workPath} from '../components/work';
import styles from './index.module.css';

export default function Home() {
  return (
    <Layout title="Technical writer and information architect" description="Maria Gilca, technical writer and information architect. Selected work in software documentation, data, and terminology.">
      <main className={styles.page}>
        <Tapestry />
        <header className={styles.intro}>
          <h1>Maria Gilca</h1>
          <p>
            I’m a <em>technical writer</em> and <em>information architect</em>. I write guides,
            map data flows, and build shared vocabularies for multilingual teams.
          </p>
        </header>
        <section aria-labelledby="selected-work">
          <div className={styles.heading}>
            <h2 id="selected-work">Selected work</h2>
            <Link to={workPath}>Portfolio overview <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
          <ul className={styles.projects}>
            {projects.map(({to, title, summary, letter}) => (
              <li key={to}>
                <Link to={to} className={styles.project}>
                  <Initial letter={letter} />
                  <div>
                    <h3>{title}</h3>
                    <p>{summary}</p>
                  </div>
                  <ArrowRight size={24} weight="light" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </Layout>
  );
}

import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useColorMode, useThemeConfig} from '@docusaurus/theme-common';
import NavbarMobileSidebarToggle from '@theme/Navbar/MobileSidebar/Toggle';
import {ArrowUpRight} from '@phosphor-icons/react/dist/ssr/ArrowUpRight';
import {CaretDown} from '@phosphor-icons/react/dist/ssr/CaretDown';
import {Moon} from '@phosphor-icons/react/dist/ssr/Moon';
import {Sun} from '@phosphor-icons/react/dist/ssr/Sun';
import {Circle} from '@phosphor-icons/react/dist/ssr/Circle';
import {Initial} from '@site/src/components/Letterpress';
import {projects, workPath} from '@site/src/components/work';
import styles from './styles.module.css';

export function Navigation({onNavigate}) {
  const {navbar} = useThemeConfig();
  const {pathname} = useLocation();
  const activeWork = pathname.startsWith(useBaseUrl(workPath + '/'));
  const [expanded, setExpanded] = useState(activeWork);

  return (
    <div className={styles.navigation}>
      <ul className={styles.links}>
        {navbar.items.map(({to, label}) => {
          const work = to === workPath;
          return (
            <li key={to}>
              <div className={styles.item}>
                <Link
                  to={to}
                  isNavLink
                  exact={to === '/' || work}
                  onClick={onNavigate}
                  className={work && activeWork ? styles.active : undefined}
                  activeClassName={styles.active}>
                  <Circle size={9} weight="fill" aria-hidden="true" />
                  {label}
                </Link>
                {work && (
                  <button
                    className={styles.expand}
                    type="button"
                    aria-label="Case studies"
                    aria-expanded={expanded}
                    onClick={() => setExpanded(!expanded)}>
                    <CaretDown size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
              {work && expanded && (
                <ul className={styles.samples}>
                  {projects.map(({to: path, shortTitle}) => (
                    <li key={path}>
                      <Link to={path} isNavLink activeClassName={styles.current} onClick={onNavigate}>
                        {shortTitle}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className={styles.external}>
        <a href="mailto:mariag@voix.com">Email <ArrowUpRight size={16} aria-hidden="true" /></a>
        <a href="https://www.linkedin.com/in/maria-gilca/" target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function ThemeSwitch() {
  const {colorMode, setColorMode} = useColorMode();
  const dark = colorMode === 'dark';
  const Icon = dark ? Sun : Moon;
  return (
    <button
      type="button"
      className={styles.theme}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setColorMode(dark ? 'light' : 'dark')}>
      <Icon aria-hidden="true" size={20} />
      <span>{dark ? 'Light mode' : 'Dark mode'}</span>
    </button>
  );
}

export default function NavbarContent() {
  return (
    <div className={styles.inner}>
      <Link to="/" className={styles.logo} aria-label="Maria Gilca home">
        <Initial letter="M" />
        <Initial letter="G" />
      </Link>
      <div className={styles.desktop}>
        <Navigation />
      </div>
      <ThemeSwitch />
      <NavbarMobileSidebarToggle />
    </div>
  );
}

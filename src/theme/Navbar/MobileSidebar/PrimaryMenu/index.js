import React from 'react';
import {useNavbarMobileSidebar} from '@docusaurus/theme-common/internal';
import {Navigation} from '@theme/Navbar/Content';

export default function MobilePrimaryMenu() {
  const {toggle} = useNavbarMobileSidebar();
  return <Navigation onNavigate={toggle} />;
}

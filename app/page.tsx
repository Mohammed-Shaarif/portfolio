'use client';

import { useState } from 'react';
import { HudShell } from '@/components/HudShell';
import { HeroHUD } from '@/components/HeroHUD';
import { LoreTimeline } from '@/components/LoreTimeline';
import { ConstellationMap } from '@/components/ConstellationMap';
import { SkillTree } from '@/components/SkillTree';
import { TheVault } from '@/components/TheVault';

export default function Home() {
  const [activeSection, setActiveSection] = useState('hud');

  const renderContent = () => {
    switch (activeSection) {
      case 'hud':
        return <HeroHUD />;
      case 'lore':
        return <LoreTimeline />;
      case 'skills':
        return <SkillTree />;
      case 'constellation':
        return <ConstellationMap />;
      case 'vault':
        return <TheVault />;
      default:
        return <HeroHUD />;
    }
  };

  return (
    <HudShell activeSection={activeSection} onSectionChange={setActiveSection}>
      {renderContent()}
    </HudShell>
  );
}

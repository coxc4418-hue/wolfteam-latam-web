import React from 'react';
import CyberParticlesBg from './components/CyberParticlesBg';
import Navbar from './components/Navbar';
import LiveKillTicker from './components/LiveKillTicker';
import HeroSection from './sections/HeroSection';
import RankingSection from './sections/RankingSection';
import ClansSection from './sections/ClansSection';
import UpdatesShowcaseSection from './sections/UpdatesShowcaseSection';
import BestMomentsSection from './sections/BestMomentsSection';
import ServerAboutSection from './sections/ServerAboutSection';
import WhyPlaySection from './sections/WhyPlaySection';
import HumanVsWolfSection from './sections/HumanVsWolfSection';
import HowToInstallSection from './sections/HowToInstallSection';
import GameModesSection from './sections/GameModesSection';
import ControlsSection from './sections/ControlsSection';
import MobilePlaySection from './sections/MobilePlaySection';
import SystemRequirementsSection from './sections/SystemRequirementsSection';
import FaqSection from './sections/FaqSection';
import CommunitySection from './sections/CommunitySection';
import FinalCtaSection from './sections/FinalCtaSection';
import FooterSection from './sections/FooterSection';
import { useLiveServerData } from './hooks/useLiveServerData';

export function App() {
  const { data: liveData, isRefreshing, refresh } = useLiveServerData();

  return (
    <div className="wolfteam-app" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Interactive Cyber Particles & Neural Field */}
      <CyberParticlesBg />

      {/* Top Sticky Cyber Navigation */}
      <Navbar liveData={liveData} />

      {/* Main Content Sections */}
      <main style={{ flex: 1, position: 'relative', zIndex: 2 }}>
        <HeroSection liveData={liveData} />
        <LiveKillTicker liveData={liveData} />

        {/* Live Competitive Hub: Ranking & Clans */}
        <RankingSection liveData={liveData} isRefreshing={isRefreshing} onRefresh={refresh} />
        <div className="cyber-divider" />
        <ClansSection liveData={liveData} />
        <div className="cyber-divider" />

        {/* Updates, Custom Armory & Best Moments */}
        <UpdatesShowcaseSection />
        <div className="cyber-divider" />
        <BestMomentsSection />
        <div className="cyber-divider" />

        {/* Server Architecture, Combat & Guides */}
        <ServerAboutSection liveData={liveData} />
        <WhyPlaySection />
        <HumanVsWolfSection />
        <GameModesSection />
        <HowToInstallSection />
        <ControlsSection />
        <MobilePlaySection />
        <SystemRequirementsSection />
        <FaqSection />
        <CommunitySection liveData={liveData} />
        <FinalCtaSection />
      </main>

      {/* Footer */}
      <FooterSection />
    </div>
  );
}

export default App;

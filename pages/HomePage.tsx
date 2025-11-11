
import React from 'react';
import HeroSection from '../components/home/HeroSection';
import CurrentPositionCard from '../components/home/CurrentPositionCard';
import SocialsSection from '../components/home/SocialsSection';
import ServicesPreview from '../components/home/ServicesPreview';
import ProjectsPreview from '../components/home/ProjectsPreview';
import QuickContact from '../components/home/QuickContact';

const HomePage: React.FC = () => {
  return (
    <div className="space-y-24 md:space-y-32">
      <HeroSection />
      <CurrentPositionCard />
      <SocialsSection />
      <ServicesPreview />
      <ProjectsPreview />
      <QuickContact />
    </div>
  );
};

export default HomePage;

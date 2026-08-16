import Hero from '../../../components/landing-page/Hero';
import Introduction from '../../../components/landing-page/Intro';
import Features from '../../../components/landing-page/Features';
import AppPromo from '../../../components/landing-page/AppPromo';

export default function PublicHome() {
  return (
    <div className='bg-brand-orange'>
      <Hero />
      <Introduction />
      <Features />
      <AppPromo />
    </div>
  );
}

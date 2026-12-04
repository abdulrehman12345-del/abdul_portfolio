/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AppDevelopment } from './components/AppDevelopment';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Journey } from './components/Journey';
import { LoadingSplash } from './components/LoadingSplash';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Skills } from './components/Skills';
import { Thryvane } from './components/Thryvane';

export default function App() {
  const [preselectedService, setPreselectedService] = useState('');

  return (
    <div className="min-h-screen bg-[#24282C] text-[#E8EAEC]">
      <LoadingSplash />
      <Navbar />
      <main>
        <Hero />
        <Services onSelectServiceForContact={setPreselectedService} />
        <Skills />
        <Projects />
        <AppDevelopment />
        <Journey />
        <Education />
        <Thryvane />
        <Contact preselectedService={preselectedService} />
      </main>
      <Footer />
    </div>
  );
}

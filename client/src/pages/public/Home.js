
import React from "react";

import PublicHeader from "../../components/public/PublicHeader";
import PublicHero from "../../components/public/PublicHero";
import PublicServices from "../../components/public/PublicServices";
import PublicAbout from "../../components/public/PublicAbout";
import PublicWhyChooseUs from "../../components/public/PublicWhyChooseUs";
import PublicProcess from "../../components/public/PublicProcess";
import PublicCTA from "../../components/public/PublicCTA";
import PublicFooter from "../../components/public/PublicFooter";

const Home = () => {
  return (
    <div className="public-home" id="top">
      <PublicHeader />

      <main>
        <PublicHero />
        <PublicServices />
        <PublicAbout />
        <PublicWhyChooseUs />
        <PublicProcess />
        <PublicCTA />
      </main>

      <PublicFooter />
    </div>
  );
};

export default Home;

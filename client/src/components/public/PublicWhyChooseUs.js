
import React from "react";
import {
  Globe2,
  ShieldCheck,
  Users,
  Headset,
  Workflow,
  Target,
  ArrowUpRight
} from "lucide-react";

import "./PublicWhyChooseUs.css";

const PublicWhyChooseUs = () => {
  const features = [
    {
      icon: Globe2,
      number: "01",
      title: "Global Opportunities",
      description:
        "We connect businesses and talented professionals with opportunities across international markets."
    },
    {
      icon: ShieldCheck,
      number: "02",
      title: "Professional Guidance",
      description:
        "Get informed guidance and support throughout your recruitment and consultancy journey."
    },
    {
      icon: Users,
      number: "03",
      title: "Experienced Team",
      description:
        "Our dedicated team understands recruitment needs and works towards practical solutions."
    },
    {
      icon: Headset,
      number: "04",
      title: "Personalised Support",
      description:
        "Every client matters. We focus on understanding your requirements before suggesting solutions."
    },
    {
      icon: Workflow,
      number: "05",
      title: "Organised Process",
      description:
        "We follow a structured approach to make communication and coordination more efficient."
    },
    {
      icon: Target,
      number: "06",
      title: "Client-Focused Approach",
      description:
        "Our priority is to build lasting professional relationships through transparency and commitment."
    }
  ];

  return (
    <section className="why-choose-section" id="why-choose-us">
      <div className="why-choose-container">

        <div className="why-choose-heading">
          <span className="why-choose-eyebrow">
            THE HADI ADVANTAGE
          </span>

          <h2>
            Why Choose <span>HADI-AL-RUHYA Consultancy?</span>
          </h2>

          <p>
            More than consultancy, we build professional connections
            that help businesses grow and individuals move forward.
          </p>
        </div>

        <div className="why-choose-grid">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                className="why-choose-card"
                key={feature.number}
              >
                <div className="why-choose-card-top">
                  <div className="why-choose-icon">
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                  <span className="why-choose-number">
                    {feature.number}
                  </span>
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="why-choose-card-line">
                  <span />
                  <ArrowUpRight size={18} />
                </div>
              </article>
            );
          })}
        </div>

        <div className="why-choose-bottom">
          <div>
            <span className="why-choose-bottom-label">
              OUR COMMITMENT
            </span>

            <h3>
              Your Success Is Our Priority.
            </h3>
          </div>

          <a href="/contact" className="why-choose-contact">
            Let's Work Together
            <ArrowUpRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default PublicWhyChooseUs;

import React from "react";
import { motion } from "framer-motion";

const developers = [
  { name: "dlf", logo: "/developers/dlf.png" },
  { name: "m3m", logo: "/developers/m3m.png" },
  { name: "elan", logo: "/developers/elan.png" },
  { name: "whiteland", logo: "/developers/whiteland.png" },
  { name: "homeland", logo: "/developers/homeland.png" },
  { name: "suncity projects", logo: "/developers/suncity.png" },
  { name: "bhumika group", logo: "/developers/bhumika.png" },
  { name: "golcha group", logo: "/developers/golcha.png" },
  { name: "sas infra", logo: "/developers/sas-infra.png" },
  { name: "eastwood infra", logo: "/developers/eastwood.jpg" },
  { name: "legendary", logo: "/developers/legendary.png" },
  { name: "rof", logo: "/developers/rof.png" },
];

const DevelopersSection = () => (
  <section className="bg-black text-white py-10 md:py-16 px-4 md:px-8 font-lato overflow-clip lowercase">
    <div className="max-w-[1400px] mx-auto">
      <h2 className="text-4xl md:text-5xl font-light tracking-tight lowercase">developers</h2>
      <p className="text-xl md:text-2xl font-light text-zinc-400 mt-4 mb-12 max-w-2xl leading-snug">
        trusted by leading real estate developers across india
      </p>

    </div>

    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="ee-marquee overflow-hidden -mx-4 md:-mx-8"
    >
      <div className="ee-marquee-track flex w-max">
        {[...developers, ...developers].map((dev, idx) => (
          <div
            key={`${dev.name}-${idx}`}
            aria-hidden={idx >= developers.length}
            className="pr-4 md:pr-6"
          >
            <div className="flex items-center justify-center w-44 md:w-56 h-28 md:h-32 p-5 border border-black/10 rounded-sm">
              <img
                src={dev.logo}
                alt={idx < developers.length ? `${dev.name} logo` : ""}
                decoding="async"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default DevelopersSection;

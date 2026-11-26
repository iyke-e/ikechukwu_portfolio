import React from "react";
import Aipics from "@/assets/nobg.png";
import TechStack from "./TechStack";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import Link from "next/link";

const AboutMe = () => {
  return (
    <div className="py-10 mt-10 mb-20">
      <SectionHeader title="About Me" subtitle="Meet the dev" />
      <p className="leading-8 text-center max-w-250 mx-auto text-lg  ">
        I’m Ikechukwu Egwim, a Senior Full-Stack AI Engineer working across web, mobile,
        and machine learning platforms. I focus on building context-aware databases, reliable API backends, and
        fast user interfaces. My work blends AI pipeline architecture with visual excellence.
        I care about retrieval precision, mobile performance, and writing clean, scalable systems
        that solve complex user problems.
      </p>

      <div className="grid mt-6 place-content-center">
        <Link href="/about">
          <Button variant="white">More About Me</Button>
        </Link>
      </div>
    </div>
  );
};

export default AboutMe;

"use client";

import Image from "next/image";

type Member = {
  name: string;
  major: string;
  image: string;
  role?: string;
  bio?: string;
};

const executiveBoard: Member[] = [
  {
    name: "Ella Ko",
    role: "Co-President",
    major: "Marketing & Information Systems",
    image: "/images/exec/ella.jpg",
  },
  {
    name: "Michelle Park",
    role: "Co-President",
    major: "Media and Cinema Studies",
    image: "/images/exec/michelle.jpg",
  },
  // TODO: Alliya Bains, Director of Curation, Molecular & Cellular Biology.
  // Add once her photo arrives.
  {
    name: "Nancy Lee",
    role: "Director of Marketing & Technology",
    major: "Marketing",
    image: "/images/exec/nancy.jpg",
  },
  {
    name: "Salam Ibrahim",
    role: "Director of Finance",
    major: "Finance & Data Science",
    image: "/images/exec/salam.jpg",
  },
  {
    name: "Daniel Minkov",
    role: "Director of Logistics & Production",
    major: "Finance & Accounting",
    image: "/images/exec/daniel.jpg",
  },
];

export function TestimonialsSection() {
  return (
    <section id="team" className="bg-background py-20 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground">
            Meet the Team
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We&apos;re a team of passionate students dedicated to bringing TED&apos;s mission of &quot;Ideas Worth Spreading&quot; to the University of Illinois Urbana-Champaign.
          </p>
        </div>

        {/* Executive Board */}
        <div>
          <h3 className="text-sm uppercase tracking-widest text-muted-foreground text-center mb-12">Executive Board</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {executiveBoard.map((member, index) => (
              <div key={index} className="group">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl mb-4">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-medium text-foreground text-lg">{member.name}</h4>
                {member.role && (
                  <p className="text-[#E62B1E] text-sm font-medium mb-2">{member.role}</p>
                )}
                <p className="text-xs text-muted-foreground mb-1">{member.major}</p>
                {member.bio && (
                  <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

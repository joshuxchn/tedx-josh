"use client";

import Image from "next/image";

const details = [
  { label: "Date", value: "Saturday, December 5th" },
  { label: "Time", value: "12–4 PM" },
  { label: "Location", value: "Illini Union Courtyard" },
  { label: "Speakers", value: "Students & Faculty" },
];

export function SalonSection() {
  return (
    <section id="salon" className="bg-background py-20 md:py-32">
      <div className="px-6 md:px-12 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Flyer */}
          <div className="relative w-full max-w-md aspect-[4/5] overflow-hidden rounded-2xl flex-shrink-0">
            <Image
              src="/images/salon/fall-salon-flyer.png"
              alt="TEDx Salon flyer: Student & Faculty Speakers, December 5th, Saturday 12–4 PM, Illini Union Courtyard"
              fill
              className="object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-sm uppercase tracking-widest text-[#E62B1E] font-medium mb-4">
              Fall 2026
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-foreground mb-6">
              TEDx Salon
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10">
              An afternoon of short talks from University of Illinois students and faculty. Come for the ideas, stay for the conversation.
            </p>

            <dl className="grid grid-cols-2 gap-6 max-w-xl mx-auto lg:mx-0 text-left">
              {details.map((item) => (
                <div key={item.label} className="border-l-2 border-[#E62B1E] pl-4">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                    {item.label}
                  </dt>
                  <dd className="font-medium text-foreground text-lg">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

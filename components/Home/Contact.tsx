"use client";

import ContactData from "@/data/ContactData";
import ContactCard from "./ContactCard";

export default function Contact() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {ContactData.map((item) => (
        <ContactCard
          key={item.id}
          name={item.name}
          link={item.link}
          icon={item.icon}
        />
      ))}
    </div>
  );
}

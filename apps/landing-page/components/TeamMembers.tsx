import React from "react";
import { SectionHeading } from "./SectionHeading";
import TeamMemberCard from "./TeamMemberCard";

const TeamMemberSection = () => {
  const members = [
    {
      name: "Pavin Kishore",
      id: "20250365",
      role: "Product Engineer",
      linkedin: "https://www.linkedin.com/in/pavin-kishore-44a79633a/",
      github: "https://github.com/Kishore-w22",
    },
    {
      name: "Mohamed Afras",
      id: "20250177",
      role: "Product Engineer",
      linkedin: "https://linkedin.com/in/afrasdev",
      github: "https://github.com/MohamedAfrasDev",
      portfolio: "https://afras.dev",
    },
    {
      name: "Mohamed Mufli",
      id: "20250226",
      role: "Database Engineer",
      linkedin:
        "https://www.linkedin.com/in/mubaris-mufli-muhammath-007327363/",
      github: "https://github.com/muflimnh",
    },
    {
      name: "Mohamed Aakif",
      id: "20250327",
      role: "Design Engineer",
      linkedin:
        "https://www.linkedin.com/in/fauzul-ameen-mohammed-aakif-769095404/",
      github: "https://github.com/Aakif-5415",
    },
    {
      name: "Mohamed Afthah",
      id: "20250248",
      role: "QA Engineer",
      linkedin: "https://www.linkedin.com/in/muhammed-afthah-991063396/",
      github: "https://github.com/appuafthah-star",
    },
  ];
  return (
    <div className=" p-5 text-center">
      <SectionHeading
        eyebrow="Team"
        title="The people building Inview"
        id="team"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5 mt-5">
        {members.map((member, index) => {
          return (
            <TeamMemberCard
              key={index}
              id={member.id}
              name={member.name}
              role={member.role}
              linkedIn={member.linkedin}
              github={member.github}
              portfolio={member.portfolio ?? ""}
            />
          );
        })}
      </div>
    </div>
  );
};

export default TeamMemberSection;

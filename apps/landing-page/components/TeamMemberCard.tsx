import React from "react";

interface TeamMemberCardProps {
  name: string;
  id: string;
  role: string;
  image?: string;
  linkedIn: string;
  github: string;
  portfolio?: string;
}

const TeamMemberCard = ({
  name,
  id,
  role,
  image,
  linkedIn,
  github,
  portfolio,
}: TeamMemberCardProps) => {
  return (
    <div className="text-center p-5 bg-card shadow-sm shadow-muted-foreground/10 rounded-md">
      <h3 className="text-2xl font-medium tracking-tight">{name}</h3>
      <h4 className="text-sm text-muted-foreground">{id}</h4>
      <span className="text-md">{role}</span>

      <div className="flex items-center justify-center mt-3 gap-2">
        <a href={linkedIn} target="_blank" rel="nooprefer">
          <img
            src={"https://img.icons8.com/color/96/linkedin.png"}
            alt="Linkedin"
            width={20}
            height={20}
          />
        </a>
        <a href={github} target="_blank" rel="nooprefer">
          <img
            src={"https://img.icons8.com/ios-filled/100/github.png"}
            alt="GitHub"
            width={20}
            height={20}
          />
        </a>
        {portfolio && (
          <a href={portfolio} target="_blank" rel="nooprefer">
            <img
              src={"https://img.icons8.com/ios/100/internet--v1.png"}
              alt="Personal Porfolio"
              width={20}
              height={20}
            />
          </a>
        )}
      </div>
    </div>
  );
};

export default TeamMemberCard;

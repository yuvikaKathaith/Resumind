import React from "react";
import { Link } from "react-router";
import ScoreCircle from "../components/ScoreCircle";

const ResumeCard = ({ res }: { res: Resume }) => {
  return (
    <Link
      to={`/resume/${res.id}`}
      className="resume-card animate-in fade-in duration-1000"
    >
      <div className="resume-card-header flex justify-between items-center">
        <div className="flex flex-col gap-2 flex-1">
          <h2 className="text-black font-bold break-words">
            {res.companyName}
          </h2>
          <h3 className="text-lg break-words text-gray-500">
            {res.jobTitle}
          </h3>
        </div>
        <div className="flex-shrink-0">
          <ScoreCircle score={res.feedback.overallScore} />
        </div>
      </div>

      <div className="gradient-border animate-in fade-in duration-1000">
        <div className="w-full h-full">
          <img
            src={res.imagePath}
            alt="resume"
            className="w-full h-[350px] max-sm:h-[200px] object-cover object-top" 
          />
        </div>
      </div>
    </Link>
  );
};

export default ResumeCard;

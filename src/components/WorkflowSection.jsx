import React from "react";
import { CheckCircle2 } from "lucide-react";
import { checklistItems } from "../constants";
import codeImg from "../assets/code.jpg"; // ✅ make sure the image exists

const WorkflowSection = () => {
  return (
    <div className="text-center">
      {/* Badge */}
      <span className="bg-neutral-900 text-blue-500 rounded-full h-6 text-sm font-medium px-2 py-1 uppercase">
        Workflow
      </span>

      {/* Title */}
      <h2 className="text-3xl sm:text-5xl lg:text-6xl mt-10 lg:mt-20 tracking-wide">
        Skyrocket your{" "}
        <span className="bg-gradient-to-r from-blue-500 to-violet-800 text-transparent bg-clip-text">
          coding workflow
        </span>
      </h2>

      {/* Content Section */}
      <div className="flex flex-wrap justify-center">
        {/* Left: Image */}
        <div className="p-2 w-full lg:w-1/2">
          <img src={codeImg} alt="Coding" className="rounded-lg" />
        </div>

        {/* Right: Checklist */}
        <div className="pt-12 w-full lg:w-1/2">
          {checklistItems.map((item, index) => (
            <div key={index} className="flex mb-12">
              {/* Icon */}
              <div className="flex items-center justify-center text-green-400 mx-6 bg-neutral-900 h-10 w-10 rounded-full">
                <CheckCircle2 />
              </div>

              {/* Text */}
              <div>
                <h5 className="mt-1 mb-2 text-xl">{item.title}</h5>
                <p className="text-md text-neutral-500">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorkflowSection;
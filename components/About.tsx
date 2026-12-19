import Image from "next/image";

import ExtLink from "./ExtLink";
import ProfileImage from "./ProfileImage";
import SupportingBox from "./SupportingBox";
import personalInfo from "./data/personalInfo.json";

const About = (): JSX.Element => {
  return (
    <section className="grid gap-12" id="about">
      <div className="flex justify-between">
        <div className="mr-8 hidden md:flex flex-col items-center gap-5 rounded-md">
          <ProfileImage></ProfileImage>
          <SupportingBox/>
        </div>
        <div className="flex flex-col flex-1 min-w-0 justify-evenly">
          <h1 className="text-4xl font-bold pb-8 md:pb-0">
            {personalInfo.name}
          </h1>
          <p className="text-gray-700 dark:text-gray-300">
            I am a PhD student in{" "}
            <ExtLink href={personalInfo.about.department.link}>
              {personalInfo.about.department.name}{" "}
            </ExtLink>
            at{" "}
            <ExtLink href={personalInfo.about.college.link}>
              {personalInfo.about.college.name}{" "}
            </ExtLink>
            advised by{" "}
            <ExtLink href={personalInfo.about.advisor.link}>
              {" "}
              {personalInfo.about.advisor.name}
            </ExtLink>{" "}
            and{" "}
            <ExtLink href={personalInfo.about.coadvisor.link}>
              {personalInfo.about.coadvisor.name}
            </ExtLink>
            , where I work on memory, retrieval, and planning for VLMs and VLAs.
            Previously an Applied Scientist Intern at Amazon Lab126 (Fauna Robotics), building multi-modal memory for VLM planners.
            <br />
            <a className="text-sm text-gray-600 dark:text-gray-400">
              ✉️ {personalInfo.about.email}
            </a>
          </p>
          <p className="text-base text-gray-700 dark:text-gray-300">
            Research Interest: {personalInfo.about.interest}
          </p>
          {/* On phones the photo is hidden, so the icons go under the bio instead */}
          <div className="md:hidden pt-4">
            <SupportingBox/>
          </div>
          {/* <p className="text-sm text-gray-400">
            Under construction......
            <br />
            Re-architecting this site with some modern web technologies.
          </p> */}
        </div>
      </div>
    </section>
  );
};

export default About;

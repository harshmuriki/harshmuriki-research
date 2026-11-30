import ExtLink from "./ExtLink";

// A hobby with a link renders as an external link; otherwise plain text.
const hobbies: {name: string; link?: string}[] = [
  {name: "Basketball"},
  {name: "Photography", link: "https://www.instagram.com/blurredreality22/"},
  {name: "Figure Skating"},
];

const Hobbies = (): JSX.Element => (
  <section className="grid" id="hobbies">
    <h2 className="text-xl font-bold mt-12 mb-4 text-terracotta dark:text-terracotta-light">Hobbies</h2>
    <div className="text-base text-gray-700 dark:text-gray-400">
      {hobbies.map((hobby, idx) => (
        <span key={hobby.name}>
          {hobby.link ? <ExtLink href={hobby.link}>{hobby.name}</ExtLink> : hobby.name}
          {idx < hobbies.length - 1 && (
            <span className="text-ochre dark:text-ochre-light"> · </span>
          )}
        </span>
      ))}
    </div>
  </section>
);

export default Hobbies;

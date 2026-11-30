interface Props {
  href: string;
  children: React.ReactNode;
  className?: string;
  // Neutral grey styling instead of the terracotta accent (e.g. publication links).
  plain?: boolean;
}

const accent =
  "text-terracotta dark:text-terracotta-light border-terracotta/40 dark:border-terracotta-light/40 hover:bg-terracotta/10 dark:hover:bg-terracotta-light/15";
const neutral =
  "text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300 border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-600";

const ExtLink = ({ href, children, className, plain }: Props): JSX.Element => (
  <a
    href={href}
    className={`border-b-[1px] transition rounded-t-sm ${plain ? neutral : accent} ${className || ""}`}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
  </a>
);

export default ExtLink;

import personalInfo from './data/personalInfo.json';
import SupportingBox from './SupportingBox';


const lastUpdatedRaw = process.env.NEXT_PUBLIC_LAST_UPDATED;
const lastUpdated = lastUpdatedRaw
    ? new Date(lastUpdatedRaw).toLocaleDateString('en-US', {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'})
    : null;

const Footer = (): JSX.Element => {
    const iconStyle = "hover:bg-gray-300 dark:hover:bg-gray-600 p-1 rounded-md";

    return (
        <footer>
            <div className="mb-9 pb-0 px-5 md:px-10 max-w-site w-full flex items-center justify-between text-sm opacity-60 m-auto pt-20">
                <p> &copy; {new Date().getFullYear()}. {personalInfo.copyright}</p>
                <SupportingBox></SupportingBox>
            </div>
            
            <p className="text-center text-sm opacity-40 dark:opacity-50 pb-4 pt-4">
                Built with <i>Next.js, TailwindCSS</i> and <a href = {personalInfo.love}>💛</a>
                . {' '}
            </p>

            {lastUpdated && (
                <p className="text-center text-xs opacity-30 dark:opacity-40 pb-6">
                    Last updated {lastUpdated}
                </p>
            )}
        </footer>
    );
};

export default Footer;

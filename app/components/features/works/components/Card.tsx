import { FiExternalLink } from 'react-icons/fi';

export type CardProps = {
  title: string;
  version?: string;
  techStack: string[];
  description: string;
  url?: string;
};

export default function Card({ title, version, techStack, description, url }: CardProps) {
  const handleCardClick = (url?: string) => {
    if (!url) return;
    window.open(url, '_blank');
  };

  return (
    <div
      onClick={() => handleCardClick(url)}
      className="flex flex-row w-full hover:scale-105 duration-200 border border-main rounded-2xl bg-background mp-4"
    >
      <div className="p-3 flex flex-col justify-between w-full">
        <div className="flex items-center justify-between">
          <div className="flex flex-row items-center">
            <p className="text-2xl text-on-main font-semibold">{title}</p>
            {version && (
              <div className="border-2 border-main rounded-full px-2 ml-2">
                <p className="text-on-main">{version}</p>
              </div>
            )}
          </div>
          {url && <FiExternalLink style={{ fontSize: 24, color: 'var(--color-on-main)' }} />}
        </div>
        <div className="flex flex-row items-center">
          {techStack.map((tech, index) => (
            <span key={index} className="text-on-secondary text-sm font-light mr-1">
              {tech}
            </span>
          ))}
        </div>
        <p className="text-on-main text-left">{description}</p>
      </div>
    </div>
  );
}

import { FiExternalLink } from 'react-icons/fi';

export type CardProps = {
  title: string;
  version?: string;
  techStack: string[];
  description: string;
  onClick: () => void;
};

export default function Card({ title, version, techStack, description, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className="flex flex-row w-max-2/3 hover:scale-105 duration-200 border border-main rounded-2xl bg-background mx-4"
    >
      <div className="p-3">
        <div className="flex items-center justify-between">
          <div className="flex flex-row items-center">
            <p className="text-2xl text-on-main font-semibold">{title}</p>
            {version && (
              <div className="border-2 border-main rounded-full px-2 ml-2">
                <p className="text-on-main">{version}</p>
              </div>
            )}
          </div>
          <FiExternalLink style={{ fontSize: 24, color: 'var(--color-on-main)' }} />
        </div>
        {techStack.map((tech, index) => (
          <span key={index} className="text-on-secondary text-sm font-light mr-1">
            {tech}
          </span>
        ))}
        <p className="text-on-main">{description}</p>
      </div>
    </div>
  );
}

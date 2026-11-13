'use client';
import Title from '@/app/components/common/Title';
import Card from './components/Card';

const works = [
  {
    version: '1.0.1',
    title: 'List Checker',
    techStack: ['Tauri', 'Next.js', 'TypeScript', 'TailwindCSS'],
    description: 'チェックリストの作成・管理を行うデスクトップアプリケーション',
    url: 'https://github.com/Moto125/list-checker',
  },
];

export default function Works() {
  return (
    <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
      <Title title="Works" />
      {works.map((work, index) => (
        <Card
          onClick={() => window.open(work.url, '_blank')}
          key={index}
          title={work.title}
          version={work.version}
          techStack={work.techStack}
          description={work.description}
        />
      ))}
    </div>
  );
}

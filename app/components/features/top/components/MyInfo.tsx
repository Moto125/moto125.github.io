'use client';
import Image from 'next/image';
import { SiGithub, SiQiita, SiX } from 'react-icons/si';

export default function MyInfo() {
  return (
    <div className="flex items-center bg-background m-4">
      {/* 画像 */}
      <Image
        src="/myIcon.jpg"
        alt="profile"
        width={100}
        height={100}
        className="rounded-full border-3 border-main mr-2"
      />
      {/* 職業 */}
      <div className="flex flex-col">
        <p className="text-on-secondary text-sm">フロントエンドエンジニア</p>
        <h1 className="text-4xl font-bold text-on-main">Moto</h1>
        {/* リンクボタン */}
        <div className="flex flex-row items-center gap-2">
          <SiGithub
            style={{ fontSize: 30, color: 'var(--color-on-main)' }}
            onClick={() => window.open('https://github.com/Moto125', '_blank')}
          />
          <SiX
            style={{ fontSize: 30, color: 'var(--color-on-main)' }}
            onClick={() => window.open('https://twitter.com/Motooyie', '_blank')}
          />
          <SiQiita
            style={{ fontSize: 30, color: 'var(--color-on-main)' }}
            onClick={() => window.open('https://qiita.com/moto_125', '_blank')}
          />
        </div>
      </div>
    </div>
  );
}

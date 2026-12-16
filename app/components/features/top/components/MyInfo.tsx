'use client';
import Image from 'next/image';
import { SiGithub, SiQiita, SiX } from 'react-icons/si';
import { useColorGradient } from '../hooks/useColorGradient';

export default function MyInfo() {
  const bottomColor = useColorGradient().gradientColors?.bottom;
  const isReady = useColorGradient().isColorsReady;

  const hexToRgb = (hex: string) => {
    const clean = hex.replace(/^#/, '').trim();
    const fullHex =
      clean.length === 3
        ? clean
            .split('')
            .map(ch => ch + ch)
            .join('')
        : clean;

    if (!/^[0-9a-fA-F]{6}$/.test(fullHex)) {
      throw new Error(`Invalid HEX color: ${hex}`);
    }

    return {
      r: parseInt(fullHex.slice(0, 2), 16),
      g: parseInt(fullHex.slice(2, 4), 16),
      b: parseInt(fullHex.slice(4, 6), 16),
    };
  };

  const colorRGB = bottomColor ? hexToRgb(bottomColor) : undefined;

  const textColorLuminance = colorRGB
    ? (colorRGB.r * 0.299 + colorRGB.g * 0.587 + colorRGB.b * 0.114) / 255
    : 0;
  
  if (!isReady) return null;
  
  return (
    <div className="flex absolute items-center m-4">
      {/* 画像 */}
      <Image
        src="/myIcon.jpg"
        alt="profile"
        width={100}
        height={100}
        className="rounded-full border-2 border-on-secondary mr-2"
      />
      {/* 職業 */}
      <div className="flex flex-col">
        <p
          className={`${textColorLuminance > 0.5 ? 'text-on-top' : 'text-on-top-secondary'} text-sm`}
        >
          フロントエンドエンジニア
        </p>
        <h1
          className={`${textColorLuminance > 0.5 ? 'text-on-top' : 'text-on-top-secondary'} text-4xl font-bold`}
        >
          Machi
        </h1>
        {/* リンクボタン */}
        <div className="flex flex-row items-center gap-2">
          <SiGithub
            style={{
              fontSize: 30,
              color:
                textColorLuminance > 0.5 ? 'var(--color-on-top)' : 'var(--color-on-top-secondary)',
            }}
            onClick={() => window.open('https://github.com/Moto125', '_blank')}
          />
          <SiX
            style={{
              fontSize: 30,
              color:
                textColorLuminance > 0.5 ? 'var(--color-on-top)' : 'var(--color-on-top-secondary)',
            }}
            onClick={() => window.open('https://twitter.com/Motooyie', '_blank')}
          />
          <SiQiita
            style={{
              fontSize: 30,
              color:
                textColorLuminance > 0.5 ? 'var(--color-on-top)' : 'var(--color-on-top-secondary)',
            }}
            onClick={() => window.open('https://qiita.com/moto_125', '_blank')}
          />
        </div>
      </div>
    </div>
  );
}

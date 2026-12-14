'use client';
import HeroStage from './components/HeroStage';
import MyInfo from './components/MyInfo';
import { useColorGradient } from './hooks/useColorGradient';

export default function Top() {
  const gradientColors = useColorGradient();

  return (
    <div className="flex relative items-end justify-between w-full h-60">
      {/* ヘッダーで好きなことする */}
      <HeroStage colors={gradientColors.gradientColors} />
      {/* 情報 */}
      <MyInfo bottomColor={gradientColors.gradientColors?.bottom} />
    </div>
  );
}

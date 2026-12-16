'use client';
import HeroStage from './components/HeroStage';
import MyInfo from './components/MyInfo';

export default function Top() {
  return (
    <div className="flex relative items-end justify-between w-full h-60">
      {/* ヘッダーで好きなことする */}
      <HeroStage/>
      {/* 情報 */}
      <MyInfo/>
    </div>
  );
}

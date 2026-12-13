import HeroStage from './components/HeroStage';
import MyInfo from './components/MyInfo';
import { generateGradientColor } from './utils/colorGradient';

export default function Top() {
  const currentColors = generateGradientColor(new Date());

  return (
    <div className="flex relative items-end justify-between w-full h-60">
      {/* ヘッダーで好きなことする */}
      <HeroStage colors={currentColors} />
      {/* 情報 */}
      <MyInfo bottomColor={currentColors?.bottom} />
    </div>
  );
}

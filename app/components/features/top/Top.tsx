import HeroStage from './components/HeroStage';
import MyInfo from './components/MyInfo';
import { generateGradientColor } from './utils/colorGradient';

export default function Top() {
  const currentColors = generateGradientColor();

  return (
    <div className="flex relative items-end justify-between w-full h-60">
      {/* ヘッダーで好きなことする */}
      <HeroStage colors={currentColors ? currentColors[0] : undefined} test={currentColors ? currentColors[1] : undefined} />
      {/* 情報 */}
      <MyInfo bottomColor={currentColors ? currentColors[0].bottom : undefined} />
    </div>
  );
}

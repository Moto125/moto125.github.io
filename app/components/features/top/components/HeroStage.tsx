import { useColorGradient } from '../hooks/useColorGradient';
/**
 * 好きなことするステージ
 * @returns
 */
export default function HeroStage() {
  const colors = useColorGradient().gradientColors;
  const isColorsReady = useColorGradient().isColorsReady;

  if (!isColorsReady) {
    return (
      <div
        className="absolute w-full h-full items-center justify-center flex gap-2"
      >
        {/*ローディングのアニメーション */}
        <div className="w-5 h-5 bg-secondary rounded-full animate-ping [animation-duration:1200ms]" />
        <div className="w-5 h-5 bg-secondary rounded-full animate-ping [animation-duration:1200ms] [animation-delay:100ms]" />
        <div className="w-5 h-5 bg-secondary rounded-full animate-ping [animation-duration:1200ms] [animation-delay:200ms]" />
      </div>
    );
  }

  return (
    <div
      style={{
        background: `linear-gradient(to bottom, ${colors?.top}, ${colors?.middle}, ${colors?.bottom})`,
      }}
      className="absolute w-full h-full"
    >
      {/* TODO：なにか追加する */}
    </div>
  );
}

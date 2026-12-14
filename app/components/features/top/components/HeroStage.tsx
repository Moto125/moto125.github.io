import { TopColors } from '../hooks/useColorGradient';
/**
 * 好きなことするステージ
 * @returns
 */
export default function HeroStage({ colors }: { colors: TopColors | undefined }) {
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

import { TopColors } from '../utils/colorGradient';
/**
 * 好きなことするステージ
 * @returns
 */
export default function HeroStage({ colors, test }: { colors: TopColors | undefined; test: Date | undefined }) {
  return (
    <div
      style={{
        background: `linear-gradient(to bottom, ${colors?.top}, ${colors?.middle}, ${colors?.bottom})`,
      }}
      className="absolute w-full h-full"
    >
      {/* TODO：なにか追加する */}
      <div className="absolute top-0 left-0">
        <p className="text-on-secondary text-xs m-2">
          {test?.toLocaleTimeString() || 'no time'}
        </p>
        <p className="text-on-secondary text-xs m-2">
          {JSON.stringify(colors) || 'no time'}
        </p>
      </div>
    </div>
  );
}

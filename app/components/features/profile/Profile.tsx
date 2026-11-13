import Title from '@/app/components/common/Title';

export default function Profile() {
  return (
    <div className="flex flex-col items-start justify-between w-max-2/3 mx-4 gap-6">
      <Title title="PROFILE" />
      <div className="flex flex-col gap-6 mx-8">
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold tracking-wider text-secondary uppercase">
            Career & Skills
          </h2>
          <p className="text-sm font-medium text-on-main">
            フロントエンドエンジニアとして、Web・モバイルアプリの開発に携わっています。
          </p>
          <div className="flex flex-wrap gap-2 mt-1">
            <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md">
              Vue.js
            </span>
            <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md">
              React Native
            </span>
            <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md">
              TypeScript
            </span>
            <span className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded-md">
              JavaScript
            </span>
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold tracking-wider text-secondary uppercase">
            Roots & Craft
          </h2>
          <p className="text-sm text-on-main">
            祖父の影響で幼い頃からモノ作りが大好きです。押し入れが作品であふれかえったことをきっかけにかさばらないPCでの創作に惹かれましたが、リアルな手仕事の魅力も忘れられず、現在はかぎ針編みやミシンでのハンドメイドにも熱中しています。
          </p>
          <p className="text-sm text-on-main">
            名は残らずとも心は残る、そんな作品を作る人になれるよう日々精進しています。
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-semibold tracking-wider text-secondary uppercase">
            Daily Life
          </h2>
          <p className="text-sm text-on-main">
            1歳児の育児に奮闘しながら、限られた時間のなかでモノ作りを楽しんでいます。
          </p>
        </section>
      </div>
    </div>
  );
}

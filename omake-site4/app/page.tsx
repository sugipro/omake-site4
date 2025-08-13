import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MessageCircle, Play } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  const videoIds = [
    { id: "IzIHfYDAGrE", title: "【50代60代必見】ヘッドスピードが上がらない原因はこれ！" },
    { id: "IKlfAQn8IMc", title: "【50歳〜85歳まで有効】〇〇だけでスムーズに腕が回ると飛距離もグンと伸びる！" },
    { id: "qC3NOdU21t0", title: "正しい手首の動かし方。〜飛距離は手首の動きが最重要〜" },
    { id: "3vlW3UZMBY8", title: "いつまでもゴルフがヘタなのは「手首」のせいだった！" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">
            たった4日間で「脱力して飛距離を復活させる方法」
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Main Video Section */}
        <section className="mb-12">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center gap-2 mb-4">
              <Play className="h-6 w-6 text-red-600" />
              <h2 className="text-xl font-semibold text-gray-800">動画を視聴する</h2>
            </div>
            <div className="flex justify-center">
              <div className="relative w-full max-w-xl" style={{ aspectRatio: "16 / 9" }}>
                <iframe
                  src="https://www.youtube.com/embed/3vlW3UZMBY8"
                  title="アイアンが劇的に上手くなる二つの必修ポイント"
                  allowFullScreen
                  loading="lazy"
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Summary Section */}
        <section className="mb-12">
          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-bold">今日のまとめ・練習メニュー</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-6">
                {/* 動画内容の要約 */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-orange-200 pb-2">
                    動画内容の要約
                  </h3>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <p className="text-gray-700 leading-relaxed">
                      今回の動画は、ゴルフの飛距離アップと安定性を実現するための「脱力スイング」について、具体的な4日間の練習法と課題を提示しています。特にシニアゴルファーに向けて、年齢に関係なく飛距離を取り戻すための方法として、全身の力を抜くことの重要性を説いています。
                    </p>
                  </div>
                </div>

                {/* 練習法とヒント */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-orange-200 pb-2">
                    練習法とヒント
                  </h3>
                  <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg">
                    <ol className="space-y-6 text-gray-700">
                      <li className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          1
                        </span>
                        <div className="leading-relaxed">
                          <p className="font-semibold">1日目：完全脱力スイングの習得</p>
                          <p className="mt-1">
                            <span className="font-semibold">練習法：</span>
                            体全体をダラダラにし、何も考えずにただスイングする。クラブの重みを感じ、振られる感覚を体感する。形やボールに当てることを意識しない。
                          </p>
                          <p className="mt-1">
                            <span className="font-semibold">ヒント：</span>
                            他人の目を気にせず、ひたすら力を抜いて振ることに集中しましょう。クラブヘッドの重みを感じることができれば成功です。意外と体に負荷がかかることを感じられます。
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          2
                        </span>
                        <div className="leading-relaxed">
                          <p className="font-semibold">2日目：形を意識した脱力スイング</p>
                          <p className="mt-1">
                            <span className="font-semibold">練習法：</span>
                            1日目の脱力状態を保ちつつ、少しずつ形を整えていく。例えば、前傾姿勢を大きく崩さないようにしたり、顔が上がらないように意識したりする。
                          </p>
                          <p className="mt-1">
                            <span className="font-semibold">ヒント：</span>
                            脱力したまま、スイング中の動きを修正していく感覚で取り組みましょう。分からない場合は動画を撮って自分のスイングを確認すると効果的です。
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          3
                        </span>
                        <div className="leading-relaxed">
                          <p className="font-semibold">3日目：力が入り始めた時のリセット</p>
                          <p className="mt-1">
                            <span className="font-semibold">練習法：</span>
                            練習を続けていると、無意識に力が入って元のスイングに戻りがちになる。そう感じたら、すぐに1日目の「完全脱力スイング」に戻って練習する。
                          </p>
                          <p className="mt-1">
                            <span className="font-semibold">ヒント：</span>
                            力が入り始めたら、無理に進まずに原点に戻る勇気が大切です。「悪くなってきたら1日前に戻る」というルールを徹底しましょう。
                          </p>
                        </div>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-orange-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">
                          4
                        </span>
                        <div className="leading-relaxed">
                          <p className="font-semibold">4日目：ラウンドでの実践</p>
                          <p className="mt-1">
                            <span className="font-semibold">練習法：</span>
                            練習場で習得した脱力スイングを、コースでも実践する。最初は勇気がいるかもしれないが、あえて力を抜いて打つ。
                          </p>
                          <p className="mt-1">
                            <span className="font-semibold">ヒント：</span>
                            コースで力んでしまったら、また練習場で脱力スイングを徹底的に練習し直すという繰り返しが重要です。この繰り返しが、安定したスイングを定着させ、飛距離アップにつながります。
                          </p>
                        </div>
                      </li>
                    </ol>
                  </div>
                </div>

                {/* これからの課題とシニア向けのヒント */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-orange-200 pb-2">
                    これからの課題とシニア向けのヒント
                  </h3>
                  <div className="bg-red-50 p-6 rounded-lg">
                    <ul className="space-y-3 text-gray-700">
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <span className="leading-relaxed">
                          <span className="font-semibold">意識改革の継続：</span>
                          ゴルフで「力を抜く」ということが、多くの人にとって感覚的に難しい部分です。この動画の練習法を日替わりで繰り返すことで、体が「脱力した状態でのスイング」を自然と覚えていくことが課題となります。
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <span className="leading-relaxed">
                          <span className="font-semibold">シニア向け：</span>
                          若い頃の力で飛ばそうという意識を捨て、「いかに楽に、効率よくクラブを振るか」という意識に切り替えることが、怪我の防止と飛距離アップにつながります。
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <span className="leading-relaxed">
                          <span className="font-semibold">力が入り始めた時の対処：</span>
                          練習を重ねる中で再び力み始めることは避けられない課題です。その時に「また最初に戻る」というルールを徹底できるかが、スイング習得の鍵を握ります。
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <span className="leading-relaxed">
                          <span className="font-semibold">シニア向け：</span>
                          飛ばしたいという気持ちが先行して力みがちになりますが、「力を抜くことこそが飛距離を出す方法」だと自分に言い聞かせることが重要です。
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <span className="leading-relaxed">
                          <span className="font-semibold">コースでの実践：</span>
                          練習場でのスイングをコースでそのまま実践することは、多くのゴルファーにとって勇気がいることです。しかし、本当にスイングを改善するためには、コースという本番の状況で「力を抜く」というチャレンジが必要です。
                        </span>
                      </li>
                      <li className="flex items-start gap-3">
                        <span className="bg-red-500 text-white rounded-full w-2 h-2 flex-shrink-0 mt-2"></span>
                        <span className="leading-relaxed">
                          <span className="font-semibold">シニア向け：</span>
                          若いプロのように力強いスイングを目指すのではなく、尾崎プロのように「柔らかく、しなやかで、それでいて速いスイング」を目標にすると良いでしょう。年齢を重ねてもできる、理想的なスイングのヒントとなります。
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* ヒント！ */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 border-b-2 border-yellow-300 pb-2 flex items-center gap-2">
                    <span className="text-2xl">💡</span>
                    ヒント！
                  </h3>
                  <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg border-l-4 border-yellow-400">
                    <div className="text-center mb-4">
                      <h4 className="text-lg font-bold text-gray-800 mb-2">これからの練習法とヒント</h4>
                    </div>
                    <ul className="space-y-3 text-gray-800 leading-relaxed list-disc pl-6">
                      <li>日頃の練習では必ず力を抜いて練習をおこなう癖をつけましょうー！</li>
                      <li>
                        特に上半身（肩や腕）に力が入るとスムーズなスイングが出来ません。日頃から脱力するコツを覚えることも大切です。リラックスしてスイング改造に取り組みましょう！
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Senior Must-See Videos */}
        <section className="mb-12">
          <Card className="shadow-lg">
            <CardHeader className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-t-lg">
              <CardTitle className="text-2xl font-bold">シニア必修の動画</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {videoIds.map((video) => (
                  <div key={video.id} className="flex flex-col items-center">
                    <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
                      <iframe
                        src={`https://www.youtube.com/embed/${video.id}`}
                        title={video.title}
                        allowFullScreen
                        className="absolute top-0 left-0 w-full h-full rounded-lg"
                        loading="lazy"
                      />
                    </div>
                    <p className="mt-2 text-sm font-medium text-gray-700 text-center">{video.title}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Comment CTA Section */}
        <section className="text-center">
          <Card className="bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg">
            <CardContent className="p-8">
              <div className="flex flex-col items-center gap-4">
                <MessageCircle className="h-12 w-12" />
                <h2 className="text-2xl font-bold">あなたの感想をお聞かせください！</h2>
                <p className="text-orange-100 max-w-md">
                  動画を見た感想や、実践してみた結果など、ぜひコメントで教えてください。
                  皆さんの体験談が他の方の励みになります。
                </p>
                <Link href="https://youtu.be/3vlW3UZMBY8" target="_blank" rel="noopener noreferrer">
                  <Button
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-3 text-lg shadow-lg"
                  >
                    感想をコメントしてね！
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">© 2025 50代60代必見 今からでも出来る強烈なインパクトの作りかた</p>
        </div>
      </footer>
    </div>
  )
}

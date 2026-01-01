import Link from "next/link"; // 追加

async function getAnimeData() {
  const res = await fetch("https://api.jikan.moe/v4/seasons/now");
  if (!res.ok) throw new Error("データの取得に失敗しました");
  return res.json();
}

export default async function Home() {
  const animeData = await getAnimeData();

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-8 text-center border-b-2 border-blue-500 pb-2">
        今期のアニメ一覧
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {animeData.data.map((anime: any) => (
          // カード全体を Link で囲むように修正
          <Link href={`/anime/${anime.mal_id}`} key={anime.mal_id} className="group">
            <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg group-hover:ring-2 group-hover:ring-blue-500 transition-all">
              <div className="relative h-64 w-full">
                <img
                  src={anime.images.jpg.large_image_url}
                  alt={anime.title}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="p-4">
                <h2 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-blue-400">{anime.title}</h2>
                <p className="text-sm text-gray-400 line-clamp-3">{anime.synopsis}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
import Image from "next/image";

async function getAnimeData() {
  // Jikan APIから今シーズンのアニメ情報を取得
  const res = await fetch("https://api.jikan.moe/v4/seasons/now");
  if (!res.ok) throw new Error("データの取得に失敗しました");
  return res.json();
}

export default async function Home() {
  const animeData = await getAnimeData();

  return (
    <main className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-8 text-center border-b-2 border-blue-500 pb-2">
        今期のアニメ一覧（自動取得）
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {animeData.data.map((anime: any) => (
          <div key={anime.mal_id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform">
            <div className="relative h-64 w-full">
              <img
                src={anime.images.jpg.large_image_url}
                alt={anime.title}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="p-4">
              <h2 className="font-bold text-lg mb-2 line-clamp-1">{anime.title}</h2>
              <p className="text-sm text-gray-400 line-clamp-3">{anime.synopsis}</p>
              <div className="mt-4 flex justify-between items-center text-xs text-blue-400">
                <span>評価: {anime.score || "N/A"}</span>
                <span className="bg-blue-600 text-white px-2 py-1 rounded">放送中</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
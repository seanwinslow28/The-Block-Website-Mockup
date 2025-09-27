interface EpisodePageProps {
  params: {
    slug: string;
  };
}
export default function EpisodePage({ params }: EpisodePageProps) {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Episode: {params.slug}</h1>
      <p>This page will host the podcast episode '{params.slug}'.</p>
    </div>
  );
}
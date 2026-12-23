// Full-screen video that stays fixed behind the whole page (header to footer).
// MainLayout shows it for every page listed in src/data/pageVideos.js.
// No colour tint on top: the real video is shown as it is.
export default function PageVideoBackground({ src, poster, label }) {
  return (
    <video
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-label={label}
      style={{ zIndex: -10 }}
      className="fixed inset-0 h-full w-full bg-black object-cover"
    />
  );
}

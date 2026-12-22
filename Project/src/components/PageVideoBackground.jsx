// Full-screen video that stays fixed behind the whole page (header to footer).
// MainLayout shows it for every page listed in src/data/pageVideos.js.
export default function PageVideoBackground({ src, poster, label }) {
  return (
    <>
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
        className="fixed inset-0 h-full w-full bg-[#382820] object-cover"
      />
      <div style={{ zIndex: -9 }}
        className="pointer-events-none fixed inset-0 bg-[#382820]/35" />
    </>
  );
}

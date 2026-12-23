// ONE place to control the background video of every page.
//
// Every page uses the same video, shown full-screen from header to footer.
// To change it: replace src/assets/temple-background.mp4 (keep the same file name).
import templeVideo from '../assets/temple-background.mp4';

// poster = picture shown for a moment until the video loads
import templePoster from '../assets/images/temple-background-poster.jpg';

const video = { src: templeVideo, poster: templePoster };

export const PAGE_VIDEOS = {
  '/': video,
  '/history': video,
  '/stories': video,
  '/architecture': video,
  '/highlights': video,
  '/temple-city': video,
  '/sources': video,
};

// ONE place to control the background video of every page.
//
// Each page that is listed here gets a full-screen video behind it,
// from the header down to the footer. Pages that are NOT listed keep
// their normal photo background.
//
// To change a video: replace the .mp4 file in src/assets/ (keep the same file name).
// To add a video to another page: import it and add its path below.
import homeVideo from '../assets/home-background.mp4';
import historyVideo from '../assets/history-background.mp4';
import storiesVideo from '../assets/stories-background.mp4';
import architectureVideo from '../assets/architecture-background.mp4';
import highlightsVideo from '../assets/highlights-background.mp4';
import templeCityVideo from '../assets/temple-city-background.mp4';
import sourcesVideo from '../assets/sources-background.mp4';

// poster = picture shown for a moment until the video loads (optional)
import homePoster from '../assets/images/home-background-poster.jpg';
import historyPoster from '../assets/images/history-background-poster.jpg';

export const PAGE_VIDEOS = {
  '/': { src: homeVideo, poster: homePoster },
  '/history': { src: historyVideo, poster: historyPoster },
  '/stories': { src: storiesVideo },
  '/architecture': { src: architectureVideo },
  '/highlights': { src: highlightsVideo },
  '/temple-city': { src: templeCityVideo },
  '/sources': { src: sourcesVideo },
};

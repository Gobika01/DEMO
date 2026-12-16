import heroTemple from '../assets/images/hero-temple.jpg';
import mandapamPillars from '../assets/images/mandapam-pillars.jpg';
import sculptureHeritage from '../assets/images/sculpture-heritage.jpg';
import inscriptionStone from '../assets/images/inscription-stone.jpg';
import palmManuscript from '../assets/images/palm-manuscript.jpg';
import sanctumLamps from '../assets/images/sanctum-lamps.jpg';
import templeCity from '../assets/images/temple-city.jpg';
import hillSteps from '../assets/images/hill-steps.jpg';
import gopuramTwilight from '../assets/images/gopuram-twilight.jpg';
import templeTank from '../assets/images/temple-tank.jpg';
import pillarDetail from '../assets/images/pillar-detail.jpg';
import stoneCorridor from '../assets/images/stone-corridor.jpg';
import archivalLibrary from '../assets/images/archival-library.jpg';

/**
 * Central image registry for the E-Guide prototype.
 * All images are temporary illustrative visuals — never represented as authentic historical photographs.
 */
export const IMAGES = {
  heroTemple: {
    src: heroTemple,
    alt: {
      en: 'Illustrative prototype visual of a South Indian granite hill temple gopuram at golden hour',
      ta: 'தென்னிந்தியக் கருங்கல் மலைக்கோயில் கோபுரத்தின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  mandapamPillars: {
    src: mandapamPillars,
    alt: {
      en: 'Illustrative prototype visual of carved granite mandapam pillars in natural light',
      ta: 'செதுக்கப்பட்ட கருங்கல் மண்டபத் தூண்களின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  sculptureHeritage: {
    src: sculptureHeritage,
    alt: {
      en: 'Illustrative prototype visual of traditional Dravidian stone wall reliefs',
      ta: 'பாரம்பரியக் கல் சிற்பங்களின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  inscriptionStone: {
    src: inscriptionStone,
    alt: {
      en: 'Illustrative prototype visual of ancient Tamil stone inscriptions carved on granite',
      ta: 'பழமையான தமிழ் கல்வெட்டின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  palmManuscript: {
    src: palmManuscript,
    alt: {
      en: 'Illustrative prototype visual of bound Tamil palm-leaf manuscripts',
      ta: 'தமிழ் ஓலைச்சுவடிகளின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  sanctumLamps: {
    src: sanctumLamps,
    alt: {
      en: 'Illustrative prototype visual of brass temple oil lamps inside a stone corridor',
      ta: 'கோயில் திருச்சுற்றில் உள்ள குத்துவிளக்குகளின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  templeCity: {
    src: templeCity,
    alt: {
      en: 'Illustrative prototype visual of a historic Tamil Nadu temple town beneath a sacred hill',
      ta: 'புனித மலையின் அடிவாரத்தில் அமைந்த கோயில் நகரத்தின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  hillSteps: {
    src: hillSteps,
    alt: {
      en: 'Illustrative prototype visual of stone steps ascending a granite hill toward a temple gateway',
      ta: 'மலைக்கோயிலை நோக்கிச் செல்லும் கல் படிக்கட்டுப் பாதையின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  gopuramTwilight: {
    src: gopuramTwilight,
    alt: {
      en: 'Illustrative prototype visual looking up at a carved temple gopuram against twilight sky',
      ta: 'மாலை வானின் பின்னணியில் உயர்ந்து நிற்கும் கோபுரத்தின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  templeTank: {
    src: templeTank,
    alt: {
      en: 'Illustrative prototype visual of a stepped granite temple tank reflecting twilight lamps',
      ta: 'விளக்குகளின் ஒளியைப் பிரதிபலிக்கும் படிக்கட்டுக் கோயில் குளத்தின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  pillarDetail: {
    src: pillarDetail,
    alt: {
      en: 'Illustrative prototype visual of carved lotus-bracket pothigai pillar craftsmanship',
      ta: 'பூவணிப் போதிகை தூண் சிற்ப வேலைப்பாட்டின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  stoneCorridor: {
    src: stoneCorridor,
    alt: {
      en: 'Illustrative prototype visual of an ancient granite temple inner corridor illuminated by oil lamps',
      ta: 'குத்துவிளக்கு ஒளியில் ஒளிரும் கோயில் கருங்கல் திருச்சுற்றின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
  archivalLibrary: {
    src: archivalLibrary,
    alt: {
      en: 'Illustrative prototype visual of historical volumes, palm-leaf manuscripts, and epigraphic scrolls on a dark library desk',
      ta: 'பழமையான நூல்கள், ஓலைச்சுவடிகள் மற்றும் கல்வெட்டுப் படிகள் கொண்ட ஆவணக் காப்பக மேசையின் மாதிரி காட்சிப் படம்',
    },
    isPlaceholder: true,
  },
};

export function getImage(key) {
  return IMAGES[key] || IMAGES.heroTemple;
}

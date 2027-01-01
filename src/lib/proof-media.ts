/**
 * Real media for the homepage and course pages: teacher video, class clip,
 * learner stories, the founder's photo.
 *
 * The first video, on the homepage, went in on 1 January 2027.
 *
 * Every other slot is empty, and a block whose slot is empty is not rendered at
 * all: no placeholder, no stock photo, no invented story. Fill a slot only
 * with a real recording or a real learner who gave written permission, and the
 * block appears on the next build.
 *
 * Videos: put the file and its poster in /public/media/ and reference them as
 * "/media/…". Keep the teacher video around 45 seconds and the class clip
 * around 60 seconds, with captions (a .vtt file) because most phones play
 * muted.
 */

export type ProofVideo = {
  /** "/media/teacher-45s.mp4" */
  src: string;
  /** "/media/teacher-45s.jpg", shown before play. */
  poster: string;
  /** Accessible title, e.g. "Sunanda Dey explains how a class works". */
  title: string;
  /** Length in seconds, shown on the play button. */
  seconds: number;
  /** "/media/teacher-45s.vtt" */
  captions?: string;
  /** A smaller copy for phones, to save mobile data. */
  srcSmall?: string;
  /** The captions are drawn into the picture, so the track is offered but not switched on. */
  captionsInPicture?: boolean;
  /** Who speaks, as shown under the video. */
  speaker?: string;
  /** One or two sentences for search engines and AI assistants. */
  description?: string;
  /** When it first went on the site, with the time zone. */
  uploadDate?: string;
  /** Word for word, one entry per paragraph. Shown on the page. Keep it the same as the .vtt file. */
  transcript?: string[];
};

export type LearnerStory = {
  /** First name and initial only, as the learner agreed. */
  name: string;
  /** "Final-year B.Com student, Pune" */
  role: string;
  /** Where they were stuck, in one line. */
  problem: string;
  /** What changed, in one line. Something they did, not a percentage. */
  result: string;
  /** Course they took (a LINEUP slug). */
  course?: string;
  /** "/media/story-name.jpg", only with permission. */
  photo?: string;
  /** Must be true: written permission to publish the story. */
  permission: true;
};

export type Person = {
  name: string;
  /** One line under the name. */
  line: string;
  /** "/media/founder.jpg" */
  photo: string;
};

/** The Kolkata office, shown on /spoken-english-classes-kolkata only when filled. */
export type OfficeVisit = {
  /** "/media/office-sign.jpg": the office with the sign visible. */
  photo: string;
  photoAlt: string;
  /** Hours someone is really there, e.g. "Mon–Sat, 11am–7pm". Never class times. */
  hours: string;
  /** "Opposite …", "Next to …". */
  landmark: string;
  /** One or two lines on getting there (metro, bus). */
  directions: string;
  /** Google Maps link to the Business Profile pin. */
  mapUrl: string;
};

export const PROOF_MEDIA: {
  /** The teacher video at the top of the homepage snapshot (src/components/HeroVideo.tsx). */
  teacherVideo: ProofVideo | null;
  /** Snapshot 5: a 60-second clip from a real class. */
  classClip: ProofVideo | null;
  /**
   * Course hero videos, keyed by course slug ("interactive-speaking"): the
   * teacher of that course, about 45 seconds, saying who it is for.
   */
  courseVideos: Partial<Record<string, ProofVideo>>;
  /** Class 12 guides, keyed by path: a 3–5 minute teacher video. VideoObject markup is added only once a slot is filled. */
  guideVideos: Partial<Record<string, ProofVideo>>;
  /** Snapshot 7: 3–4 learner stories with role, problem and result. */
  stories: LearnerStory[];
  /** Snapshot 8: the lead educator, shown first among the teachers. Never labelled "founder" on the page. */
  founder: Person | null;
  /** Kolkata page: a 60–90 second teacher video filmed at the office. */
  kolkataVideo: ProofVideo | null;
  /** Kolkata page: office photo, real hours, landmark and map. */
  office: OfficeVisit | null;
  /** Kolkata page: 2–3 stories from Kolkata learners (area in the role line). */
  kolkataStories: LearnerStory[];
} = {
  teacherVideo: {
    src: "/media/what-is-communication-sunanda-dey.mp4",
    srcSmall: "/media/what-is-communication-sunanda-dey-540p.mp4",
    poster: "/media/what-is-communication-sunanda-dey.jpg",
    captions: "/media/what-is-communication-sunanda-dey.en.vtt",
    captionsInPicture: true,
    title: "What is communication? Sunanda Dey, Lead Educator, explains",
    speaker: "Sunanda Dey, Lead Educator",
    seconds: 58,
    uploadDate: "2027-01-01T12:00:00+05:30",
    description:
      "Sunanda Dey, Lead Educator at Learn With Smile, says what communication is: you say what you mean, the other person understands you, and you listen to them. It is not perfect grammar, difficult words or a foreign accent. Many students know the answer and stay silent because they are afraid of making mistakes.",
    transcript: [
      "What is communication? Is it perfect grammar? Difficult words? A foreign accent? We don't think so. Communication is when you say what you mean. The other person understands you, and you listen to them.",
      "Hello, welcome to Learn With Smile. I am Sunanda, Lead Educator at Learn With Smile. Over the years, we see many students who know the answer and remain silent. They are afraid of making mistakes.",
      "Here, we provide a friendly environment where you speak and nobody judges. Every mistake is a step forward. If you want to know more about our courses, book our consultation session and learn more about it. See you soon. Bye.",
    ],
  },
  classClip: null,
  courseVideos: {},
  guideVideos: {},
  stories: [],
  founder: null,
  kolkataVideo: null,
  office: null,
  kolkataStories: [],
};

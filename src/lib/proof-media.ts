/**
 * Real media for the homepage and course pages: teacher video, class clip,
 * learner stories, the founder's photo.
 *
 * Every slot starts empty, and a block whose slot is empty is not rendered at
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
  /** Snapshot 1: a 45-second teacher video beside the hero. */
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
  teacherVideo: null,
  classClip: null,
  courseVideos: {},
  guideVideos: {},
  stories: [],
  founder: null,
  kolkataVideo: null,
  office: null,
  kolkataStories: [],
};

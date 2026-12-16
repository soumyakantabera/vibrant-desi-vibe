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
  /** Snapshot 7: 3–4 learner stories with role, problem and result. */
  stories: LearnerStory[];
  /** Snapshot 8: the lead educator, shown first among the teachers. Never labelled "founder" on the page. */
  founder: Person | null;
} = {
  teacherVideo: null,
  classClip: null,
  courseVideos: {},
  stories: [],
  founder: null,
};

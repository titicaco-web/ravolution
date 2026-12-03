/** Free lessons shown to applicants: the first two lessons of the course. */
import { COU_LESSONS } from "./cou-lessons";

export const APPLICANT_LESSONS = COU_LESSONS.slice(0, 2).map((l) => ({ ...l, id: l.slug }));

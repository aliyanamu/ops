// Two trackers share this SPA. The URL path picks one:
//   /career-ops/#/...  -> job search  (jobs.json, companies.json)
//   /study-ops/#/...   -> master's search (study.json: programs + research topics)
export const TRACK = window.location.pathname.includes('/study-ops') ? 'study' : 'career'
export const IS_STUDY = TRACK === 'study'

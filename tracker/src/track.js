// Two trackers share this SPA. The URL path picks one:
//   /ops/career/#/...  -> job search  (jobs.json, companies.json)  (also the default)
//   /ops/study/#/...   -> master's search (study.json: programs + research topics)
export const TRACK = /\/study(\/|$)/.test(window.location.pathname) ? 'study' : 'career'
export const IS_STUDY = TRACK === 'study'

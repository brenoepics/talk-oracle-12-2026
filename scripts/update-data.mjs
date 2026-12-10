// Refreshes the real numbers used in the slides:
//   data/npm.json    -> node-pg-migrate monthly downloads (last 12 full months) + last 30 days
//   data/github.json -> profile, pinned repos and contribution calendar (needs the GitHub CLI, `gh auth login`)
// Run with: npm run update-data
import { execFileSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const PKG = 'node-pg-migrate'
const USER = 'brenoepics'

const iso = d => d.toISOString().slice(0, 10)
const now = new Date()
const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0)) // last day of previous month
const start = new Date(Date.UTC(end.getUTCFullYear() - 1, end.getUTCMonth() + 1, 1))

const range = await (await fetch(`https://api.npmjs.org/downloads/range/${iso(start)}:${iso(end)}/${PKG}`)).json()
const monthly = {}
for (const { day, downloads } of range.downloads) monthly[day.slice(0, 7)] = (monthly[day.slice(0, 7)] ?? 0) + downloads
const last30 = (await (await fetch(`https://api.npmjs.org/downloads/point/last-month/${PKG}`)).json()).downloads

writeFileSync('data/npm.json', JSON.stringify({ package: PKG, source: 'api.npmjs.org (downloads/range)', fetched: iso(now), last30, monthly }, null, 1))
console.log(`npm: ${Object.keys(monthly).length} months, last 30 days = ${last30.toLocaleString('pt-BR')}`)

const query = `{user(login:"${USER}"){name login avatarUrl bio followers{totalCount} contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount}}}} pinnedItems(first:6){nodes{... on Repository{nameWithOwner description stargazerCount forkCount primaryLanguage{name color}}}}}}`
try {
  const out = execFileSync('gh', ['api', 'graphql', '-f', `query=${query}`], { encoding: 'utf8' })
  writeFileSync('data/github.json', out)
  console.log('github: updated')
}
catch {
  console.warn('github: skipped (install the GitHub CLI and run `gh auth login` to refresh this one)')
}

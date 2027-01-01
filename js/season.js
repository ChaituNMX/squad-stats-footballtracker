/* ---------- Seasons: one calendar year each ----------
   Nothing is deleted at New Year. Every stats view just filters matches to
   the selected year, which starts as the current year, so a new year begins
   at zero and older years stay available from the dropdown, along with "All time"
   ('all'). Awards are per year, so they don't offer All time. */
import { state } from './state.js';

export const currentYear = () => new Date().getFullYear();

const yearOf = match => Number(String(match.date).slice(0, 4));

export function seasonYears(){
  const years = state.data.matches.map(yearOf).filter(Boolean);
  return [...new Set([currentYear(), ...years])].sort((a, b) => b - a);
}

export function getSeason(){
  if(state.season === 'all') return 'all';
  return seasonYears().includes(state.season) ? state.season : currentYear();
}

export function matchesInSeason(year = getSeason()){
  if(year === 'all') return state.data.matches;
  return state.data.matches.filter(m => yearOf(m) === year);
}

/* The year the awards show: the selected one, or this year on All time */
export function getAwardsYear(){
  const season = getSeason();
  return season === 'all' ? currentYear() : season;
}

export function seasonSelectHtml({ allTime = true } = {}){
  const selected = allTime ? getSeason() : getAwardsYear();
  return `
    <label class="season-picker">Season
      <select data-season>
        ${seasonYears().map(y => `<option value="${y}" ${y === selected ? 'selected' : ''}>${y}</option>`).join('')}
        ${allTime ? `<option value="all" ${selected === 'all' ? 'selected' : ''}>All time</option>` : ''}
      </select>
    </label>
  `;
}

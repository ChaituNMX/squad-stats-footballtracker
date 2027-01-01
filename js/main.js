/* ---------- App entry point ----------
   Wires up every module's event listeners, then does the initial render.
   Load this file as: <script type="module" src="./js/main.js"></script> */
import { initPhotoUpload } from './photos.js';
import { initAuth, updateNavVisibility } from './auth.js';
import { initFeedback } from './feedback.js';
import { initSquad } from './squad.js';
import { initMatch } from './match.js';
import { initHistory } from './history.js';
import { initPlayerStats } from './playerProfile.js';
import { initLeaderboard } from './leaderboard.js';
import { initNav } from './nav.js';
import { initAwards, renderYearlyAwards } from './awards.js';
import { state } from './state.js';
import { renderHistory } from './history.js';
import { renderLeaderboard } from './leaderboard.js';
import { renderPlayerStats } from './playerProfile.js';
import { renderAll } from './data.js';

// init
document.getElementById('match-date').valueAsDate = new Date();

initPhotoUpload();
initAuth();
initFeedback();
initSquad();
initMatch();
initHistory();
initPlayerStats();
initLeaderboard();
initNav();
initAwards();

// One season choice shared by every view that has the dropdown
document.addEventListener('change', (e) => {
  if(!e.target.matches('[data-season]')) return;
  state.season = e.target.value === 'all' ? 'all' : Number(e.target.value);
  renderHistory();
  renderLeaderboard();
  renderPlayerStats();
  renderYearlyAwards();
});

updateNavVisibility();
renderAll();
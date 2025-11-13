const startDateInput = document.getElementById('startDate');
const gradDateInput = document.getElementById('gradDate');
const percentLabel = document.getElementById('percentLabel');
const progressBar = document.getElementById('progressBar');
const daysElapsedEl = document.getElementById('daysElapsed');
const daysLeftEl = document.getElementById('daysLeft');
const daysTotalEl = document.getElementById('daysTotal');
const currentTimeEl = document.getElementById('currentTime');

const defaultGrad = new Date('2029-09-01T23:59:59');
const defaultStart = new Date(defaultGrad);
defaultStart.setFullYear(defaultGrad.getFullYear() - 4);
defaultStart.setMonth(8); // September (0-indexed months)

function toInputDate(d) {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

startDateInput.value = toInputDate(defaultStart);
gradDateInput.value = toInputDate(defaultGrad);

function updateProgress() {
  const now = new Date();
  const start = new Date(startDateInput.value + 'T00:00:00');
  const grad = new Date(gradDateInput.value + 'T23:59:59');
  const total = Math.max(grad - start, 0);
  const elapsed = Math.max(Math.min(now - start, total), 0);
  const pct = total === 0 ? 0 : (elapsed / total) * 100;

  const daysTotal = Math.ceil(total / (1000 * 60 * 60 * 24));
  const daysElapsed = Math.floor(elapsed / (1000 * 60 * 60 * 24));
  const daysLeft = Math.max(daysTotal - daysElapsed, 0);

  percentLabel.textContent = pct.toFixed(2) + '%';
  progressBar.style.width = Math.min(Math.max(pct, 0), 100) + '%';
  daysElapsedEl.textContent = daysElapsed + 'd';
  daysLeftEl.textContent = daysLeft + 'd';
  daysTotalEl.textContent = daysTotal + 'd';
  currentTimeEl.textContent = now.toLocaleString();
}

document.getElementById('setDefault').addEventListener('click', () => {
  startDateInput.value = toInputDate(defaultStart);
  gradDateInput.value = toInputDate(defaultGrad);
  updateProgress();
});

document.getElementById('copyEmbed').addEventListener('click', () => {
  const embed = `<iframe src='${location.href}' width='500' height='300' style='border:none;'></iframe>`;
  navigator.clipboard.writeText(embed).then(() => alert('Embed snippet copied!'));
});

startDateInput.addEventListener('change', updateProgress);
gradDateInput.addEventListener('change', updateProgress);

updateProgress();
setInterval(updateProgress, 30000);

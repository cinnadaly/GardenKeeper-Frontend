const icons = {
    small: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 21v-7"/>
      <path d="M12 14c0-3-2-4-4-4 0 3 2 4 4 4z"/>
      <path d="M12 14c0-2.5 1.6-3.3 3.2-3.3-0 2.5-1.6 3.3-3.2 3.3z"/>
      <path d="M8 21h8"/>
    </svg>`,
    medium: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 21v-10"/>
      <path d="M12 13c0-4-3-5.5-6-5.5 0 4 3 5.5 6 5.5z"/>
      <path d="M12 13c0-3.3 2.4-4.6 5-4.6 0 3.3-2.4 4.6-5 4.6z"/>
      <path d="M12 8c0-2.6-1.8-3.6-3.7-3.6 0 2.6 1.8 3.6 3.7 3.6z"/>
      <path d="M7 21h10"/>
    </svg>`,
    large: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 21V10"/>
      <path d="M12 10c-4 0-6-3-6-7 4 0 6 3 6 7z"/>
      <path d="M12 10c4 0 6-3 6-7-4 0-6 3-6 7z"/>
      <path d="M12 15c-3 0-4.5-2-4.5-5 3 0 4.5 2 4.5 5z"/>
      <path d="M12 15c3 0 4.5-2 4.5-5-3 0-4.5 2-4.5 5z"/>
      <path d="M6 21h12"/>
    </svg>`,
    runtime: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="13" r="7"/>
      <path d="M12 9v4l3 2"/>
      <path d="M4 3l2 2M20 3l-2 2"/>
    </svg>`,
    freq: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 12a9 9 0 1 1 3 6.7"/>
      <path d="M3 18v-4h4"/>
    </svg>`,
    ends: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8"/>
      <path d="M12 8v4l3 2"/>
      <path d="M18 18l3 1"/>
    </svg>`,
    water: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M6 4h9"/>
      <path d="M6 4v4a3 3 0 0 0 3 3h0"/>
      <path d="M15 4v3"/>
      <path d="M9 11c1 1 1.5 2.4 1.5 3.7A3.5 3.5 0 1 1 6 15c0-1.5.8-2.7 1.6-3.7"/>
    </svg>`,
    soil: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M3 16h18"/>
      <path d="M3 19h18"/>
      <path d="M11 13c0-2-1.5-2.6-1.5-2.6S8 11.5 8 13a1.5 1.5 0 0 0 3 0z"/>
    </svg>`,
    started: `<svg viewBox="0 0 24 24" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="8"/>
      <path d="M12 8v4l3 2"/>
      <path d="M18 18l-3-1"/>
    </svg>`
};

// These values are only a PREVIEW in the browser.
// The real numbers that get saved come from the server (PROFILE_PRESETS in Flask),
// so even if someone tampers with this object in the browser, it doesn't change what gets saved.
const profiles = {
    small: {
        label: "Small",
        tag: "Potted plants & herbs",
        icon: icons.small,
        runtimeMin: 2,
        water: "Low",
        moisture: 55
    },
    medium: {
        label: "Medium",
        tag: "Shrubs & garden plants",
        icon: icons.medium,
        runtimeMin: 3,
        water: "Medium",
        moisture: 55
    },
    large: {
        label: "Large",
        tag: "Trees & hedges",
        icon: icons.large,
        runtimeMin: 4,
        water: "High",
        moisture: 55
    }
};

let selected = "medium";

const profilesEl = document.getElementById('profiles');
const panelEl = document.getElementById('panel');
const lockedPanelEl = document.getElementById('lockedPanel');
const toastEl = document.getElementById('toast');
const selectionView = document.getElementById('selectionView');
const lockedView = document.getElementById('lockedView');
const applyBtn = document.getElementById('applyBtn');

function fmtTime(d) {
    let h = d.getHours();
    const m = d.getMinutes().toString().padStart(2, '0');
    const ampm = h >= 12 ? 'pm' : 'am';
    h = h % 12; if (h === 0) h = 12;
    return `${h.toString().padStart(2, '0')}:${m} ${ampm}`;
}

function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    setTimeout(() => toastEl.classList.remove('show'), 2200);
}

function renderProfiles() {
    profilesEl.innerHTML = '';
    Object.entries(profiles).forEach(([key, p]) => {
        const card = document.createElement('div');
        card.className = 'profile-card' + (key === selected ? ' active' : '');
        card.dataset.key = key;
        card.innerHTML = `
        <div class="check"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12l5 5L20 6"/></svg></div>
        <div class="plant-icon">${p.icon}</div>
        <div class="profile-name">${p.label}</div>
        <div class="profile-tag">${p.tag}</div>
      `;
        card.addEventListener('click', () => {
            selected = key;
            renderProfiles();
            renderPanel();
        });
        profilesEl.appendChild(card);
    });
}

// Builds the summary panel rows. Reused for both the preview (selection)
// panel and the locked (already-saved) panel.
function buildPanelRows({ runtimeMin, moisture, water }) {
    return `
      <div class="row">
        <div class="icon">${icons.runtime}</div>
        <div class="label">Run time</div>
        <div class="value">${runtimeMin} minutes</div>
      </div>
      <div class="row">
        <div class="icon">${icons.soil}</div>
        <div class="label">Waters when soil drops below</div>
        <div class="value">${moisture}%</div>
      </div>
      <div class="row">
        <div class="icon">${icons.water}</div>
        <div class="label">Water usage</div>
        <div class="value">${water}</div>
      </div>
    `;
}

function renderPanel() {
    panelEl.innerHTML = buildPanelRows(profiles[selected]);
}

// --------------------------------------------------
// BACKEND CONNECTION
// --------------------------------------------------

function showSelectedView() {
    selectionView.style.display = 'block';
    lockedView.style.display = 'none';
    renderProfiles();
    renderPanel();
}

function showLockedView(data) {
    selectionView.style.display = 'none';
    lockedView.style.display = 'block';

    lockedPanelEl.innerHTML = buildPanelRows({
        runtimeMin: data.duration_min,
        moisture: data.moisture_threshold,
        water: data.water_usage
    });
}

async function loadProfile() {
    try {
        const res = await fetch('http://localhost:5000/api/plant');
        const data = await res.json();

        if (data.configured) {
            showLockedView(data);
        } else {
            showSelectedView();
        }
    } catch (err) {
        console.error('Error loading profile:', err);
        // If the connection fails, fall back to the selector view
        showSelectedView();
    }
}

applyBtn.addEventListener('click', async () => {
    applyBtn.disabled = true;
    applyBtn.textContent = 'Applying...';

    try {
        const res = await fetch('http://localhost:5000/api/plant', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ size: selected })
        });

        const data = await res.json();

        if (!res.ok) {
            showToast(data.error || 'Something went wrong');
            applyBtn.disabled = false;
            applyBtn.textContent = 'Apply watering profile';
            return;
        }

        showToast(`"${profiles[selected].label}" profile applied successfully`);
        setTimeout(() => showLockedView(data), 1200);

    } catch (err) {
        console.error('Error applying profile:', err);
        showToast('Connection error, try again');
        applyBtn.disabled = false;
        applyBtn.textContent = 'Apply watering profile';
    }
});

loadProfile();
/* ==========================================================================
   Kim Lab — interactive bits
   ========================================================================== */

// ---------- Mobile nav toggle ----------
document.querySelectorAll('.nav-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const links = btn.parentElement.querySelector('.nav-links');
    const open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
});

// ---------- Footer year ----------
const y = document.getElementById('year');
if (y) y.textContent = new Date().getFullYear();

// ---------- Publications filter ----------
const filterRoot = document.getElementById('pubFilter');
const pubsRoot = document.getElementById('pubs');
if (filterRoot && pubsRoot) {
  const pubs = Array.from(pubsRoot.querySelectorAll('.pub'));
  filterRoot.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    filterRoot.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    pubs.forEach(p => {
      if (f === 'all') { p.style.display = ''; return; }
      if (f === 'review') {
        p.style.display = p.dataset.type === 'review' ? '' : 'none';
        return;
      }
      p.style.display = p.dataset.year === f ? '' : 'none';
    });
  });
}

// ---------- Helpers ----------
function initialsOf(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  const a = parts[0]?.[0] ?? '';
  const b = parts[1]?.[0] ?? '';
  return (a + b).toUpperCase() || a.toUpperCase();
}

function photoHTML(m, size) {
  const dim = size || 84;
  const style = `width:${dim}px;height:${dim}px;`;
  if (m.photo) {
    return `<div class="member-photo" style="${style}">
      <img src="${m.photo}" alt="${m.name}" loading="lazy"
           onerror="this.parentElement.innerHTML='${initialsOf(m.name)}'">
    </div>`;
  }
  return `<div class="member-photo" style="${style}">${initialsOf(m.name)}</div>`;
}

function escapeHTML(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// ---------- Team list rendering ----------
const teamRoot = document.getElementById('teamRoot');
if (teamRoot && window.MEMBERS && window.MEMBER_GROUPS) {
  const members = window.MEMBERS;
  const groups = window.MEMBER_GROUPS;

  const html = groups.map(g => {
    const rows = members.filter(m => m.group === g.key);
    if (!rows.length) return '';

    if (g.key === 'pi') {
      const pi = rows[0];
      return `
        <a class="pi-feature" href="member.html?id=${encodeURIComponent(pi.id)}">
          ${photoHTML(pi, 140)}
          <div>
            <h3>${escapeHTML(pi.name)}${pi.degree ? ', ' + escapeHTML(pi.degree) : ''}
              ${pi.nameKor ? `<span class="kor muted" style="font-weight:400; font-size:0.9em;">${escapeHTML(pi.nameKor)}</span>` : ''}
            </h3>
            <div class="member-role">${escapeHTML(pi.role)}</div>
            <p>${escapeHTML((pi.bio && pi.bio[0]) || '')}</p>
            ${pi.email ? `<p class="muted" style="font-size:0.9rem; margin-top:0.5rem;">📧 ${escapeHTML(pi.email)}${pi.phone ? ' · ☎ ' + escapeHTML(pi.phone) : ''}</p>` : ''}
            <div class="pi-more">View profile →</div>
          </div>
        </a>
      `;
    }

    const cards = rows.map(m => `
      <a class="member" href="member.html?id=${encodeURIComponent(m.id)}">
        ${photoHTML(m, 84)}
        <div class="member-name">${escapeHTML(m.name)}${m.degree ? ', ' + escapeHTML(m.degree) : ''}
          ${m.nameKor ? `<span class="kor">${escapeHTML(m.nameKor)}</span>` : ''}
        </div>
        <div class="member-role">${escapeHTML(m.role)}</div>
        ${m.since ? `<div class="member-meta">${escapeHTML(m.since)}</div>` : ''}
      </a>
    `).join('');

    return `
      <div class="team-group">
        <div class="team-group-title">${escapeHTML(g.label)}</div>
        <div class="team-grid">${cards}</div>
      </div>
    `;
  }).join('');

  teamRoot.innerHTML = html + `
    <div style="text-align:center; margin: 2rem 0 1rem;">
      <a href="alumni.html" class="section-link">See former lab members →</a>
    </div>
    <div class="card" style="margin-top:1rem; text-align:center;">
      <h3 style="margin-top:0;">Join the lab</h3>
      <p style="max-width:60ch; margin: 0 auto 1rem;">Highly motivated students and postdoctoral candidates are encouraged to get in touch. We welcome curiosity from all disciplines — immunology, neuroscience, microbiology, computation.</p>
      <a class="btn btn-primary" href="contact.html">Contact us →</a>
    </div>
  `;
}

// ---------- Alumni list rendering ----------
const alumniRoot = document.getElementById('alumniRoot');
if (alumniRoot && window.ALUMNI && window.ALUMNI_GROUPS) {
  const rows = window.ALUMNI;
  const groups = window.ALUMNI_GROUPS;

  const html = groups.map(g => {
    const items = rows.filter(m => m.group === g.key);
    if (!items.length) return '';

    const cards = items.map(m => `
      <div class="member alum">
        ${photoHTML(m, 84)}
        <div class="member-name">${escapeHTML(m.name)}${m.degree ? ', ' + escapeHTML(m.degree) : ''}
          ${m.nameKor ? `<span class="kor">${escapeHTML(m.nameKor)}</span>` : ''}
        </div>
        <div class="member-role">${escapeHTML(m.role)}</div>
        ${m.years ? `<div class="member-meta">${escapeHTML(m.years)}</div>` : ''}
        ${m.now ? `<div class="alum-now"><span class="alum-now-label">Now at</span> ${escapeHTML(m.now)}</div>` : ''}
      </div>
    `).join('');

    return `
      <div class="team-group">
        <div class="team-group-title">${escapeHTML(g.label)} <span class="muted" style="font-weight:400; margin-left:0.5rem;">· ${items.length}</span></div>
        <div class="team-grid">${cards}</div>
      </div>
    `;
  }).join('');

  alumniRoot.innerHTML = html + `
    <div style="text-align:center; margin-top:2rem;">
      <a href="team.html" class="section-link">← Back to current team</a>
    </div>
  `;
}

// ---------- Member detail rendering ----------
const memberRoot = document.getElementById('memberRoot');
if (memberRoot && window.MEMBERS) {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const m = window.MEMBERS.find(x => x.id === id);

  if (!m) {
    memberRoot.innerHTML = `
      <h1>Member not found</h1>
      <p class="muted">This profile doesn't exist. <a href="team.html">Back to team →</a></p>
    `;
  } else {
    document.title = `${m.name} · Kim Lab`;

    const bioHTML = (m.bio && m.bio.length)
      ? m.bio.map(p => `<p>${escapeHTML(p)}</p>`).join('')
      : '<p class="muted">Profile details coming soon.</p>';

    const eduHTML = (m.education && m.education.length) ? `
      <section class="detail-section">
        <h4>Education & Training</h4>
        <ul class="detail-list">
          ${m.education.map(e => `<li>${escapeHTML(e)}</li>`).join('')}
        </ul>
      </section>` : '';

    const interestsHTML = (m.interests && m.interests.length) ? `
      <section class="detail-section">
        <h4>Research interests</h4>
        <div class="chips">${m.interests.map(i => `<span class="chip">${escapeHTML(i)}</span>`).join('')}</div>
      </section>` : '';

    const contactRows = [];
    if (m.email) contactRows.push(`<div><span class="label">Email</span><a href="mailto:${escapeHTML(m.email)}">${escapeHTML(m.email)}</a></div>`);
    if (m.phone) contactRows.push(`<div><span class="label">Phone</span>${escapeHTML(m.phone)}</div>`);
    if (m.office) contactRows.push(`<div><span class="label">Office</span>${escapeHTML(m.office)}</div>`);
    if (m.since) contactRows.push(`<div><span class="label">In the lab</span>${escapeHTML(m.since)}</div>`);
    const contactHTML = contactRows.length ? `
      <section class="detail-section">
        <h4>Contact</h4>
        <div class="kv">${contactRows.join('')}</div>
      </section>` : '';

    const linksList = [];
    if (m.links?.scholar)  linksList.push(`<a href="${escapeHTML(m.links.scholar)}" target="_blank" rel="noopener">Google Scholar</a>`);
    if (m.links?.orcid)    linksList.push(`<a href="${escapeHTML(m.links.orcid)}" target="_blank" rel="noopener">ORCID</a>`);
    if (m.links?.linkedin) linksList.push(`<a href="${escapeHTML(m.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
    const linksHTML = linksList.length ? `
      <section class="detail-section">
        <h4>Links</h4>
        <div class="chips">${linksList.map(l => `<span class="chip">${l}</span>`).join('')}</div>
      </section>` : '';

    memberRoot.innerHTML = `
      <div class="member-detail">
        <div>
          ${photoHTML(m, 240)}
        </div>
        <div>
          <h1 class="member-detail-name">${escapeHTML(m.name)}${m.degree ? ', ' + escapeHTML(m.degree) : ''}</h1>
          <div class="member-detail-sub">
            ${m.nameKor ? `<span class="kor">${escapeHTML(m.nameKor)}</span><span class="dot">·</span>` : ''}
            <span class="role">${escapeHTML(m.role)}</span>
          </div>
          <div class="member-detail-bio">${bioHTML}</div>
          ${interestsHTML}
          ${eduHTML}
          ${contactHTML}
          ${linksHTML}
        </div>
      </div>

      <div class="member-nav">
        ${prevNextHTML(m)}
      </div>
    `;
  }
}

function prevNextHTML(current) {
  const list = window.MEMBERS || [];
  const i = list.findIndex(x => x.id === current.id);
  if (i < 0) return '';
  const prev = list[i - 1];
  const next = list[i + 1];
  return `
    ${prev ? `<a class="member-nav-btn" href="member.html?id=${encodeURIComponent(prev.id)}">← ${escapeHTML(prev.name)}</a>` : '<span></span>'}
    ${next ? `<a class="member-nav-btn" href="member.html?id=${encodeURIComponent(next.id)}">${escapeHTML(next.name)} →</a>` : '<span></span>'}
  `;
}

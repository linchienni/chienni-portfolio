(() => {
  'use strict';
  const projects = window.portfolioProjects || [];
  const isZh = document.documentElement.lang === 'zh-Hant';
  const copy = isZh ? {
    openMenu: '開啟選單', closeMenu: '關閉選單', count: n => n + ' 件作品',
    originalImage: '查看原始大圖', enlarge: '放大檢視',
    about: '專案介紹', role: '負責項目', scope: '作品範圍', date: '日期',
    aboutExhibition: '展覽介紹', exhibition: '查看個展', work: '返回作品列表',
    next: '下一個專案', selected: 'CHIENNI / 精選作品'
  } : {
    openMenu: '메뉴 열기', closeMenu: '메뉴 닫기', count: n => n + '개의 프로젝트',
    originalImage: '원본 이미지 크게 보기', enlarge: '크게 보기',
    about: 'ABOUT THIS PROJECT', role: 'ROLE', scope: 'SCOPE', date: 'DATE',
    aboutExhibition: 'ABOUT THE EXHIBITION', exhibition: '개인전 보기', work: '작품 목록',
    next: 'NEXT PROJECT', selected: 'CHIENNI / SELECTED WORK'
  };
  function updateLanguageLinks() {
    const target = isZh ? './' : 'zh-tw.html';
    document.querySelectorAll('[data-language-switch]').forEach(link => {
      link.setAttribute('href', target + location.hash);
    });
  }
  const dialog = document.getElementById('project-dialog');
  const content = document.getElementById('project-content');
  const menu = document.getElementById('primary-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  let lastTrigger = null;
  let activeProject = null;
  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? copy.closeMenu : copy.openMenu);
    menu.classList.toggle('is-open', open);
  });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    menu.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', copy.openMenu);
  }));
  document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
    const category = button.dataset.filter;
    document.querySelectorAll('.filter').forEach(filter => {
      const selected = filter === button;
      filter.classList.toggle('is-active', selected);
      filter.setAttribute('aria-pressed', String(selected));
    });
    let count = 0;
    document.querySelectorAll('.work-card').forEach(card => {
      const visible = category === 'all' || card.dataset.category.split(' ').includes(category);
      card.hidden = !visible;
      if (visible) count++;
    });
    document.querySelector('.work-count').textContent = `${copy.count(count)}`;
  }));
  document.querySelectorAll('[data-project]').forEach(card => card.addEventListener('click', () => { lastTrigger = card; }));
  function renderMedia(media, {eager = false, caption = true} = {}) {
    const kind = media.kind || 'flat';
    return `<figure class="case-figure case-figure--${escapeHtml(kind)}${media.className ? ` ${escapeHtml(media.className)}` : ''}"><a class="case-image-link" href="${escapeHtml(media.src)}" target="_blank" rel="noopener" aria-label="${escapeHtml(media.alt)} · ${copy.originalImage}"><span class="case-image-stage"><img src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt)}" width="${media.width}" height="${media.height}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></span><span class="case-expand" aria-hidden="true">${copy.enlarge} <span>+</span></span></a>${caption && media.caption ? `<figcaption>${escapeHtml(media.caption)}</figcaption>` : ''}</figure>`;
  }
  function renderOverview(project, label = copy.about) {
    return `<div class="case-overview"><p class="eyebrow">${label}</p><p class="case-description">${escapeHtml(project.description)}</p><dl class="case-facts"><div><dt>${copy.role}</dt><dd>${escapeHtml(project.role)}</dd></div><div><dt>${copy.scope}</dt><dd>${escapeHtml(project.scope)}</dd></div>${project.date ? `<div><dt>${copy.date}</dt><dd>${escapeHtml(project.date)}</dd></div>` : ''}</dl>${project.external ? `<a class="case-external" href="${escapeHtml(project.external.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(project.external.label)}</a>` : ''}</div>`;
  }
  function renderSection(section, projectId, index, heading = 'h3') {
    const id = `case-${projectId}-${index}`;
    const figures = section.media.map(media => renderMedia(media));
    const gallery = section.layout === "xerf"
      ? figures[0] + '<div class="xerf-formats">' + figures.slice(1).join("") + "</div>"
      : figures.join("");
    return `<section class="case-section case-section--${escapeHtml(section.layout || 'wide')} case-tone--${escapeHtml(section.tone || 'plain')}" aria-labelledby="${id}"><div class="case-section-inner"><header class="case-section-heading"><div>${section.eyebrow ? `<p class="eyebrow">${escapeHtml(section.eyebrow)}</p>` : ''}<${heading} id="${id}">${escapeHtml(section.title)}</${heading}></div>${section.text ? `<p class="case-section-note">${escapeHtml(section.text)}</p>` : ''}</header><div class="case-media-grid">${gallery}</div></div></section>`;
  }
  function renderExhibition(ex) {
    if (!ex) return '';
    return `<section class="exhibition" aria-labelledby="exhibition-title">
      <header class="case-header">
        <p class="eyebrow">03 / ${escapeHtml(ex.category)}</p>
        <h3 id="exhibition-title" tabindex="-1">${escapeHtml(ex.title)}</h3>
      </header>
      <div class="case-opening case-opening--panorama">
        <div class="case-opening-media">${renderMedia(ex.opening.media, {caption:false})}</div>
        ${renderOverview(ex, copy.aboutExhibition)}
      </div>
      ${ex.sections.map((section,i) => renderSection(section, ex.id, i, 'h4')).join('')}
    </section>`;
  }
  function renderStandardCase(project) {
    return `<div class="case-opening case-opening--${escapeHtml(project.opening.layout)}"><div class="case-opening-media">${renderMedia(project.opening.media, {eager:true,caption:false})}</div>${renderOverview(project)}</div><div class="case-sections">${project.sections.map((section, i) => renderSection(section, project.id, i)).join('')}</div>${renderExhibition(project.exhibition)}`;
  }
  function showProject(project) {
    const index = projects.findIndex(item => item.id === project.id);
    const next = projects[(index + 1) % projects.length];
    activeProject = project.id;
    dialog.dataset.project = project.id;
    document.getElementById('dialog-project-label').textContent = project.title;
    content.innerHTML = `<div class="case-study case-study--${escapeHtml(project.id)}"><header class="case-header"><p class="eyebrow">${escapeHtml(project.category)}</p><h2 id="project-title">${escapeHtml(project.displayTitle || project.title).replace(/\n/g, '<br>')}</h2>${project.exhibition ? `<a class="case-external exhibition-link" href="#project/birthday">${copy.exhibition} · ${escapeHtml(project.exhibition.title)}</a>` : ""}</header>${renderStandardCase(project)}<footer class="case-footer"><div class="case-footer-top"><span>${copy.selected}</span><button type="button" class="back-to-work">${copy.work}</button></div><a class="case-next" href="#project/${escapeHtml(next.id)}"><div><span class="eyebrow">${copy.next}</span><strong>${escapeHtml(next.title)}</strong><span class="case-next-category">${escapeHtml(next.category)}</span></div><img src="${escapeHtml(next.preview || next.opening.media.src)}" alt="" width="240" height="150" loading="lazy"><span class="case-next-plus" aria-hidden="true">+</span></a></footer></div>`;
    content.querySelector('.back-to-work').addEventListener('click', closeProject);
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
    document.querySelector('.close-project').focus({preventScroll:true});
  }
  function resetDialog({returnToWork = false} = {}) {
    const wasOpen = dialog.open;
    if (wasOpen) dialog.close();
    document.body.classList.remove('dialog-open');
    activeProject = null;
    if (wasOpen && lastTrigger?.isConnected && !lastTrigger.hidden) {
      lastTrigger.focus({preventScroll:true});
    } else if (wasOpen && returnToWork) {
      const work = document.getElementById('work');
      work.scrollIntoView({block:'start'});
      document.getElementById('work-title').focus({preventScroll:true});
    }
    if (wasOpen) lastTrigger = null;
  }
  function closeProject() {
    if (location.hash.startsWith('#project/')) history.replaceState(null, '', `${location.pathname}${location.search}#work`);
    resetDialog({returnToWork:true});
  }
  function route() {
    updateLanguageLinks();
    const match = location.hash.match(/^#project\/([a-z-]+)$/);
    const project = match && projects.find(item => item.id === match[1] || item.exhibition?.id === match[1]);
    if (project) {
      if (activeProject !== project.id) showProject(project);
      if (project.exhibition?.id === match[1]) {
        const section = content.querySelector('.exhibition');
        const align = () => {
          if (!section.isConnected || !dialog.open || location.hash !== "#project/birthday") return;
          dialog.scrollTop += section.getBoundingClientRect().top - dialog.getBoundingClientRect().top - dialog.querySelector('.dialog-toolbar').offsetHeight;
        };
        align();
        document.fonts.ready.then(align);
        section.querySelector('h3').focus({preventScroll:true});
      } else dialog.scrollTop = 0;
    } else resetDialog();
  }
  document.querySelector('.close-project').addEventListener('click', closeProject);
  dialog.addEventListener('cancel', event => { event.preventDefault(); closeProject(); });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeProject();
  });
  window.addEventListener('hashchange', route);
  route();
})();

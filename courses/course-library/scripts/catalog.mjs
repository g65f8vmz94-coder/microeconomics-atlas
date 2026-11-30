import {URL} from 'node:url';

const esc = value => String(value).replace(/[&<>"']/g, c => (
  {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]
));

export function catalog(courses) {
  const ids = new Set();
  const live = [], preview = [], planned = [];
  for (const course of courses) {
    if (!/^[a-z][a-z0-9-]*$/.test(course.id) || ids.has(course.id) || !course.subject?.trim()) {
      throw new Error('课程标识或名称无效：' + course.id);
    }
    ids.add(course.id);
    if (course.status === 'planned') {
      planned.push(course);
      continue;
    }
    const localSite = course.site === '/courses/' + course.id + '/';
    if (course.status === 'preview' || (course.status === 'live' && localSite)) {
      if (!course.title?.trim() || !localSite) {
        throw new Error('课程缺少名称或对应的站内托管路径：' + course.id);
      }
      if (course.status === 'live' && !course.reviewedScope?.trim()) throw new Error('站内正式课程必须说明已审核范围：' + course.id);
      const entries = (course.entries || []).map(entry => {
        if (!entry.label?.trim() || !/^#\/[a-z0-9?&=\-_/]*$/i.test(entry.path || '')) {
          throw new Error('本地预览快捷入口无效：' + course.id);
        }
        return {label:entry.label, href:course.site + entry.path};
      });
      (course.status === 'live' ? live : preview).push({...course, entries, local:true});
      continue;
    }
    if (course.status !== 'live' || !course.site || !course.title?.trim()) {
      throw new Error('开放课程缺少名称或正式网址：' + course.id);
    }
    const address = new URL(course.site);
    if (address.protocol !== 'https:' || address.username || address.password) {
      throw new Error('课程应使用正式 HTTPS 网址：' + course.id);
    }
    if (course.art && !/^[a-z0-9_-]+\.webp$/.test(course.art)) throw new Error('封面文件名无效：' + course.id);
    const entries = (course.entries || []).map(entry => {
      const url = new URL(entry.path, address);
      if (!entry.label?.trim() || url.origin !== address.origin || url.username || url.password) {
        throw new Error('快捷入口需位于该课程站内：' + course.id);
      }
      return {label:entry.label, href:url.href};
    });
    live.push({...course, site:address.href, entries});
  }
  return {live, preview, planned};
}

const newTab = 'target="_blank" rel="noopener noreferrer"';
function windowCard(course) {
  const {id, subject, title, site, art, facts = [], entries} = course;
  const image = art ? '<img src="assets/'+esc(art)+'" alt="">' : '';
  const shortcutLinks = entries.map(entry =>
    '<a href="'+esc(entry.href)+'" '+newTab+'>'+esc(entry.label)+'</a>'
  );
  const shortcuts = shortcutLinks.length
    ? '<details class="more-shortcuts"><summary>快捷入口 <span>'+shortcutLinks.length+'</span></summary><nav aria-label="'+esc(subject)+'快捷入口（新标签页）">'+shortcutLinks.join('')+'</nav></details>'
    : '';
  const isPreview = course.status === 'preview';
  return `<article class="course-window${isPreview ? ' course-preview' : ''}" id="course-${esc(id)}" tabindex="-1" aria-labelledby="title-${esc(id)}">
    <a class="course-cover" href="${esc(site)}" ${newTab} aria-label="进入${esc(title)}，${esc(subject)}（新标签页）">
      ${image}<div class="cover-caption"><div><p class="subject">${esc(subject)}${isPreview ? ' · 互动预览' : ''}</p><h3 id="title-${esc(id)}">${esc(title)}</h3></div><span class="enter">${isPreview ? '打开预览' : '进入课程'}</span></div>
    </a>
    <div class="card-body">${course.reviewedScope ? '<p class="reviewed-scope">'+esc(course.reviewedScope)+'</p>' : ''}${facts.length ? '<p class="facts">'+facts.map(f=>'<span>'+esc(f)+'</span>').join('')+'</p>' : ''}
    </div>
    <div class="card-tools"><a class="materials-link" href="/materials.html?course=${esc(id)}" aria-label="查看${esc(subject)}资料">查看资料</a>${shortcuts}</div>
  </article>`;
}

function plannedItem(course) {
  return `<li id="course-${esc(course.id)}"><span class="spine" aria-hidden="true"></span><span>${esc(course.subject)}</span></li>`;
}

export function renderPage(template, courses) {
  const {live, preview, planned} = catalog(courses);
  const open = [...live, ...preview];
  const slots = {
    COURSE_INDEX:open.length ? '<nav class="course-index" aria-label="按科目跳到课程窗口">'+open.map(c=>'<a href="#course-'+esc(c.id)+'">'+esc(c.subject)+'</a>').join('')+'</nav>' : '',
    OPEN:open.length ? open.map(windowCard).join('\n') : '<p>课程上线后，可从这里进入。</p>',
    OPEN_COUNT:live.length, PREVIEW_LABEL:preview.length ? '<span>'+preview.length+' 门互动预览</span>' : '', PLANNED:planned.map(plannedItem).join('\n'), PLANNED_COUNT:planned.length,
    PLANNED_NAV:planned.length ? '<a href="#upcoming">后续课程</a>' : '',
    PLANNED_LABEL:planned.length ? '<span>'+planned.length+' 门待接入</span>' : '',
    PLANNED_HIDDEN:planned.length ? '' : ' hidden',
    DESCRIPTION:open.length ? esc(open.map(c=>c.subject).join('、')+'的课程总览和学习入口。') : '课程书房的学习入口。'
  };
  return template.replace(/@@([A-Z_]+)@@/g,(placeholder,key) => {
    if (!(key in slots)) throw new Error('未知的页面位置：' + placeholder);
    return slots[key];
  });
}

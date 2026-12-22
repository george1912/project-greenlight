/* Standalone course routes. Week 1 content may be supplied by PharmWeek1. */
const PharmStudy = (() => {
  const root='#/pharm',overview={label:'Pharmacology',url:root};
  const url=week=>`${root}/week-${week.number}`;
  const hasDraft=number=>typeof pharmFoundation!=='undefined'&&pharmFoundation.weeks.find(item=>item.week===number)?.topics.some(topic=>topic.draftNotes?.length);
  function overviewPage(){
    document.title='Pharmacology · Project Green Light';
    main.innerHTML=`${courseBreadcrumb('Pharmacology',{overview,isOverview:true,backLabel:'Back to study shelf'})}
      <section class="hero exam-hero"><p class="eyebrow">${escapeHTML(pharmCourse.code)} / COURSE MATERIALS</p><h1>Pharmacology<span>.</span></h1><p class="hero-copy">Explore medications, nursing care and safe administration one week at a time.</p><p class="pharm-syllabus-note">Organized from the supplied Fall 2025 syllabus. Review ranges reflect that syllabus.</p></section>
      <nav class="pharm-guide-entry" aria-label="Pharmacology study tools"><a href="${root}/study-guide"><strong>Browse the study guide</strong><span>Find topics and open the matching week →</span></a></nav>
      <section class="pharm-weeks" aria-labelledby="pharm-weeks-title"><div class="section-heading"><h2 id="pharm-weeks-title">Weekly material</h2></div><p>Choose a week to see its course topics and available study notes.</p><div class="pharm-week-grid">${pharmCourse.weeks.map(week=>`<a class="pharm-week-card" href="${url(week)}"><span>WEEK ${week.number}</span><strong>${escapeHTML(week.title)}</strong><small>${week.status==='holiday'?'Holiday':week.number===1||hasDraft(week.number)?pharmVideos.some(video=>video.week===week.number)?'Draft notes · videos':'Study notes · draft':pharmVideos.some(video=>video.week===week.number)?'Videos · notes coming soon':'Notes coming soon'}</small></a>`).join('')}</div></section>
      <section class="pharm-exams" aria-labelledby="pharm-exams-title"><h2 id="pharm-exams-title">Exam review</h2><p>For the Fall 2025 syllabus, the midterm reviews Weeks 1–8 and the final reviews Weeks 9–14. These are historical syllabus ranges; review guides are being prepared.</p><div><a href="${root}/week-8">Week 8 · Midterm</a><a href="${root}/week-16">Week 16 · Final</a></div></section>`;
  }
  function studyGuide(){
    document.title='Study guide · Pharmacology · Project Green Light';
    const periods=[{title:'Foundations & midterm',detail:'Weeks 1–8',first:1,last:8},{title:'Final topics',detail:'Weeks 9–13',first:9,last:13},{title:'Course review',detail:'Weeks 14–16',first:14,last:16}];
    const sections=periods.map(period=>{
      const rows=pharmCourse.weeks.filter(week=>week.number>=period.first&&week.number<=period.last).map(week=>{
        const outline=pharmFoundation.weeks.find(item=>item.week===week.number);
        const status=week.status==='holiday'?'Holiday':week.number===1?'Notes and practice':hasDraft(week.number)?'Draft notes available':'Topics mapped';
        const topics=outline?.topics||[];
        return `<details class="pharm-guide-week"><summary><span><small>WEEK ${week.number} · ${escapeHTML(status)}</small><strong>${escapeHTML(week.title)}</strong></span><span aria-hidden="true">+</span></summary>${topics.length?`<ul>${topics.map(topic=>`<li>${escapeHTML(topic.title)}</li>`).join('')}</ul>`:'<p>The historical syllabus lists this week as a holiday.</p>'}<a href="${url(week)}">Open Week ${week.number} →</a></details>`;
      }).join('');
      return `<section class="pharm-guide-period"><div class="section-heading"><p class="eyebrow">${escapeHTML(period.detail)}</p><h2>${escapeHTML(period.title)}</h2></div><div class="pharm-guide-list">${rows}</div></section>`;
    }).join('');
    main.innerHTML=`${courseBreadcrumb('Study guide',{overview,backLabel:'All pharmacology weeks'})}<section class="hero exam-hero"><p class="eyebrow">PHARMACOLOGY / STUDY GUIDE</p><h1>Find your topic<span>.</span></h1><p class="hero-copy">Explore the course by week, then open the notes and resources available for that topic.</p><p class="pharm-syllabus-note">Based on the Fall 2025 course schedule. Some topics are mapped while their study materials are still being prepared.</p></section><details class="pharm-guide-how"><summary>How to study a medication</summary><ol><li>Identify its class, intended action and use.</li><li>Connect the medication to assessment, monitoring and adverse effects.</li><li>Review patient teaching and check your understanding with available practice.</li></ol></details>${sections}<nav class="guide-bottom"><a class="text-link" href="${root}">All pharmacology weeks</a></nav>`;
  }
  function weekPage(week){
    if(week.number===1 && typeof PharmWeek1!=='undefined' && typeof PharmWeek1.render==='function'){PharmWeek1.render();return;}
    document.title=`Week ${week.number} · Pharmacology · Project Green Light`;
    const outline=typeof pharmFoundation!=='undefined'?pharmFoundation.weeks.find(item=>item.week===week.number):null;
    const message=week.status==='holiday'?'The Fall 2025 syllabus lists this week as a holiday.':outline?.topics.some(topic=>topic.draftNotes?.length)?'These initial notes are a draft and have not had a complete clinical review; more notes and practice are being prepared.':'Study notes for this week are being prepared.';
    const conceptSection=outline?`<section class="pharm-concepts" aria-labelledby="pharm-concepts-title"><div class="section-heading"><p class="eyebrow">STUDY MAP</p><h2 id="pharm-concepts-title">What you’ll study</h2></div><p>Use this map to see the topics for the week. Detailed notes, quick tips, mnemonics and practice are being built.${outline.topics.some(topic=>topic.draftNotes?.length)?' These draft notes have not had a complete clinical review.':''}</p><ol class="pharm-concept-grid">${outline.topics.map(topic=>`<li id="${escapeHTML(topic.id)}"><h3>${escapeHTML(topic.title)}</h3><p>${escapeHTML(topic.focus)}</p>${topic.draftNotes?.length?`<details class="pharm-concept-notes"><summary>Read draft notes</summary><ul>${topic.draftNotes.map(note=>`<li><strong>${escapeHTML(note.lead)}</strong> ${escapeHTML(note.text)} <small>(${escapeHTML(note.source)})</small></li>`).join('')}</ul></details>`:''}</li>`).join('')}</ol><p class="pharm-concept-basis">Study groupings from the supplied course materials. The full set of course objectives is still being checked.</p></section>`:'';
    const videos=pharmVideos.filter(video=>video.week===week.number && /^[\w-]{11}$/.test(video.id));
    const videoSection=videos.length?`<section class="pharm-pilot pharm-week-videos" aria-labelledby="pharm-video-heading"><h2 id="pharm-video-heading">Watch &amp; understand</h2><p>These optional creator videos supplement the course material. Follow your course instructions, current references and local policy.</p><div class="topic"><div class="topic-body">${videos.map(video=>`<details class="pharm-video"><summary>${escapeHTML(video.title)} <span>${escapeHTML(video.duration)}</span></summary><div class="pharm-video-body"><h3>${escapeHTML(video.title)}</h3><p class="pharm-video-by">${escapeHTML(video.creator)} · YouTube · ${escapeHTML(video.duration)}</p><p>${escapeHTML(video.description)}</p>${video.note?`<p class="pharm-video-note"><strong>Study note:</strong> ${escapeHTML(video.note)}${video.noteUrl && video.noteUrl.startsWith("https://www.fda.gov/")?` <a href="${escapeHTML(video.noteUrl)}" target="_blank" rel="noopener noreferrer">FDA safety notice ↗</a>`:""}</p>`:''}<button class="pharm-video-load" type="button" data-id="${escapeHTML(video.id)}" data-title="${escapeHTML(video.title)}">Watch here</button><div class="pharm-video-frame" hidden></div><p class="pharm-video-status" role="status" aria-live="polite"></p><a href="https://www.youtube.com/watch?v=${escapeHTML(video.id)}" target="_blank" rel="noopener noreferrer">Open on YouTube ↗</a></div></details>`).join('')}</div></div></section>`:'';
    main.innerHTML=`${courseBreadcrumb(`Week ${week.number}`,{overview,backLabel:'All pharmacology weeks'})}<section class="hero exam-hero"><p class="eyebrow">PHARMACOLOGY / WEEK ${String(week.number).padStart(2,'0')}</p><h1>${escapeHTML(week.title)}</h1>${week.note?`<p class="pharm-syllabus-note">${escapeHTML(week.note)}</p>`:''}</section>${conceptSection}<section class="pharm-empty" aria-label="Week status"><h2>${week.status==='holiday'?'Holiday':outline?.topics.some(topic=>topic.draftNotes?.length)?'Notes in progress':'Coming soon'}</h2><p>${escapeHTML(message)}</p></section>${videoSection}<nav class="guide-bottom"><a class="text-link" href="${root}">All pharmacology weeks</a></nav>`;
    if(videos.length && typeof PharmWeek1!=='undefined')PharmWeek1.mountVideos(main);
  }
  function render(route){
    if(route===root){overviewPage();return true;}
    if(route===`${root}/study-guide`){studyGuide();return true;}
    const match=route.match(/^#\/pharm\/week-(\d+)$/);
    const week=match&&pharmCourse.weeks.find(item=>item.number===Number(match[1]));
    if(!week)return false;
    weekPage(week);return true;
  }
  return {render};
})();

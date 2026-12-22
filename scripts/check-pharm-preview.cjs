/* Pharmacology shell and Week 1 draft checks. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const main={innerHTML:'',querySelector:()=>null,querySelectorAll:()=>[],focus(){}};
const ctx={URL,console,document:{querySelector:()=>main,title:''},location:{hash:'#/'},window:{addEventListener(){},scrollTo(){}},PresentationViewer:{mount:()=>()=>{}}};vm.createContext(ctx);
const html=read('index.html');for(const m of html.matchAll(/<script src="([^?]+)\?[^\"]+" defer><\/script>/g))if(!['viewer.js','analytics.js'].includes(m[1]))vm.runInContext(read(m[1]),ctx,{filename:m[1]});
const render=route=>{ctx.location.hash=route;vm.runInContext('render()',ctx);return main.innerHTML;};
const home=render('#/');assert(home.includes('href="#/final"')&&home.includes('href="#/ob-final"')&&home.includes('href="#/pharm"'));
const overview=render('#/pharm');assert.equal((overview.match(/class="pharm-week-card"/g)||[]).length,16);let last=-1;for(let n=1;n<=16;n++){let i=overview.indexOf(`WEEK ${n}</span>`);assert(i>last,`Week ${n} appears in order`);last=i;}assert(overview.includes('Fall 2025')&&overview.includes('Weeks 1–8')&&overview.includes('Weeks 9–14'));
assert(overview.includes('href="#/pharm/study-guide"'));const guide=render('#/pharm/study-guide');assert.equal((guide.match(/class="pharm-guide-week"/g)||[]).length,16);assert(guide.includes('Topics mapped')&&guide.includes('Fall 2025'));assert(guide.includes('href="#/pharm/week-4"'));assert(guide.includes('Anticoagulants and monitoring'));
const foundation=vm.runInContext('pharmFoundation',ctx);
for(const week of foundation.weeks.filter(w=>w.week>1&&w.topics.some(t=>t.draftNotes?.length))){const card=overview.slice(overview.indexOf(`WEEK ${week.week}</span>`),overview.indexOf('</a>',overview.indexOf(`WEEK ${week.week}</span>`)));assert(card.includes('draft')||card.includes('Draft'),`Week ${week.week} is labeled as a draft`);assert(!card.includes('notes coming soon'));}
const week1=render('#/pharm/week-1');assert(week1.includes('REVIEW DRAFT')&&week1.includes('Follow the medication'));assert.equal((week1.match(/class="practice"/g)||[]).length,12);assert.equal((week1.match(/class="visual /g)||[]).length,2);assert.equal((week1.match(/<figure class="pv"/g)||[]).length,4);assert(!week1.includes('class="visual safety"'));assert(week1.indexOf('Presentations &amp; handouts')<week1.indexOf('Week 1, at a glance'));assert(!week1.includes('private-materials/'));
assert.equal((week1.match(/class="pharm-video"/g)||[]).length,2);
for(const [topic,id] of [[3,'XlEGpphUtZk'],[5,'TqVrR69Swr0']]){const segment=week1.slice(week1.indexOf(`id="topic-${topic}"`),week1.indexOf(`id="topic-${topic+1}"`));assert(segment.includes(`data-id="${id}"`));assert(segment.includes(`https://www.youtube.com/watch?v=${id}`));assert(!segment.includes('<iframe'));}
for(let n=2;n<=16;n++){const page=render(`#/pharm/week-${n}`);assert(page.includes('href="#/pharm"'));const hasDraft=foundation.weeks.find(w=>w.week===n)?.topics.some(t=>t.draftNotes?.length);assert(page.includes(n===14?'Holiday':hasDraft?'Notes in progress':'Coming soon'));}
const topicIds=new Set();
for(const week of foundation.weeks){for(const topic of week.topics){assert(!topicIds.has(topic.id),'Concept IDs are unique');topicIds.add(topic.id);assert.deepEqual(Object.keys(topic.slots).sort(),['mnemonic','practice-question','quick-tip','study-guide','video','visual']);if(week.week!==1){const page=render(`#/pharm/week-${week.week}`);assert(page.includes(`id="${topic.id}"`));assert(page.includes(topic.title.replace(/&/g,'&amp;')));}}}
assert.equal(topicIds.size,75);assert(!render('#/pharm/week-14').includes('pharm-concepts'));
assert(read('.github/workflows/pages.yml').includes('cp pharm-foundation-data.js _site/'));
const week2=render('#/pharm/week-2');assert.equal((week2.match(/class="pharm-concept-notes"/g)||[]).length,5);assert(week2.includes('These initial notes are a draft'));assert(week2.includes('Lifespan slides 21–23'));
for(const week of foundation.weeks.filter(w=>w.week>1&&w.topics.some(t=>t.draftNotes?.length))){const page=render(`#/pharm/week-${week.week}`);assert(page.includes('class="pharm-concept-notes"'),`Week ${week.week} has source-linked draft notes`);assert(page.includes('These initial notes are a draft'));assert(!page.includes('private-materials/'));}
const videos=vm.runInContext('pharmVideos',ctx);assert.equal(videos.length,4);
for(const video of videos){assert(/^[\w-]{11}$/.test(video.id));const page=render(`#/pharm/week-${video.week}`);assert(page.includes(`data-id="${video.id}"`));assert(page.includes(`https://www.youtube.com/watch?v=${video.id}`));assert(page.includes('being prepared.'));assert(!page.includes('<iframe'));}
assert(!render('#/pharm/week-14').includes('pharm-week-videos'));assert(!render('#/pharm/week-3').includes('pharm-week-videos'));
assert(render('#/pharm/week-17').includes('page hasn’t been added'));assert(render('#/final').includes('Med-Surg'));assert(render('#/ob-final').includes('OB'));
console.log('Passed: separate course card, 16 ordered weeks, draft Week 1, visual aids, 12 embedded checks, placeholders, routes and other-course navigation.');

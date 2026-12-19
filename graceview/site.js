
(function(){
const WA='2348155881290';
const MSG={
 general:'Hello Graceview Eye Clinic, I would like to make an enquiry about your eye-care services.',
 book:'Hello Graceview Eye Clinic, I would like to book an appointment.',
 child:'Hello Graceview Eye Clinic, I would like to book an eye check for my child.',
 doctor:"Hello Graceview Eye Clinic, I would like to book an appointment with [doctor's name].",
 'doctor-mela':'Hello Graceview Eye Clinic, I would like to book an appointment with Dr Chimela Njoku.',
 directions:'Hello Graceview Eye Clinic, please could you share directions to your clinic?',
 hmo:'Hello Graceview Eye Clinic, I would like to know if you accept my HMO.',
 corporate:'Hello Graceview Eye Clinic, I would like to ask about eye screening for our organisation.',
 optical:'Hello Graceview Eye Clinic, I would like to ask about frames and lenses.'
};
const waUrl=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
const svcMsg=n=>'Hello Graceview Eye Clinic, I would like to ask about '+n.toLowerCase()+'.';
function wire(root){root.querySelectorAll('[data-wa]').forEach(a=>{const k=a.dataset.wa;if(k==='book'||k==='child'||k==='doctor-mela'){a.href='#book';a.setAttribute('role','button');return}a.href=waUrl(MSG[k]||k);a.target='_blank';a.rel='noopener'});}
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=id=>'<svg><use href="#'+id+'"/></svg>';
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* services */
const SV=[
 {g:'Examinations and vision correction',d:'Routine eye care for patients of all ages.',items:[
  ['Comprehensive eye examination','A complete assessment of the eye, from external examination to the back of the eye, together with a refraction test.','Patients of all ages','A thorough examination with clear explanations at each stage.','10 to 30 minutes','Both clinics'],
  ['Counselling','Time to understand your diagnosis and your options. We explain what we find in plain language, answer your questions, and advise on how to look after your eyes, including ongoing care for long-term conditions such as glaucoma.','Patients and families','A clear explanation and practical advice you can act on.','Part of every visit','Both clinics'],
  ['Eye test and glasses prescription','Precise correction for short-sightedness, long-sightedness, astigmatism and age-related reading difficulty.','Patients with refractive errors','A careful refraction and a clear explanation of your prescription.','About 20 minutes','Both clinics'],
  ['Frames and lenses','A wide selection of designer and standard frames, with a full range of lens options.','All patients','Expert advice on frames and lenses suited to your prescription.','About 10 minutes','Both clinics'],
  ['Contact lens fitting','Fitting of contact lenses for clear, comfortable vision, suitable for sport, for those who prefer not to wear glasses, and for patients who alternate between the two.','Adults and older children','A fitting and guidance on safe wear and care.','About 10 minutes','Etta Agbor'],
  ['Low vision support','Magnifying devices and advice to help patients with reduced vision make the most of their sight.','Patients with reduced vision','Refraction and assessment with a range of magnifying aids.','About 1 hour','Etta Agbor'],
  ["Driver's and pre-employment eye test","Specialised tests of visual acuity and colour vision for drivers and employers.",'Drivers and job applicants','A series of specialised tests.','About 30 minutes','Etta Agbor']]},
 {g:'Eye conditions',d:'Diagnosis, treatment and long-term management.',items:[
  ['Glaucoma screening and care','Glaucoma is known as the silent thief of sight because it often has no symptoms until vision is lost. Regular screening allows early detection, and treatment with eye drops, or surgery where needed, helps protect your sight.','Adults, particularly those with a family history of glaucoma','Eye pressure measurement and visual field testing.','About 30 minutes','Etta Agbor'],
  ['Cataract assessment','Assessment of the lens of the eye for clouding. Where a cataract is found, we refer patients to a trusted ophthalmology clinic for surgery.','Mainly older adults and patients with a history of eye injury','A detailed examination of the lens and a clear plan of care.','About 30 minutes','Assessment at our clinics, surgery at a partner clinic'],
  ['Dry eye treatment','Dry eye can result from reduced tear production, prolonged screen use, ageing and other factors. We identify the cause and recommend appropriate treatment.','Frequent users of phones and computers, and older adults','A thorough diagnosis and counselling.','About 10 minutes','Both clinics'],
  ['Eye infections and allergies','Eye infections are commonly caused by microbes and poor hygiene, while allergic conjunctivitis is triggered by irritants in the environment. We establish the cause and treat accordingly.','Patients with red, itchy, sticky or watery eyes','A careful differential diagnosis and advice on prevention.','About 20 minutes','Both clinics'],
  ['Squint care','A squint occurs when the eye muscles are unequal in strength, causing one eye to turn. Early treatment with orthoptic exercises and correct glasses gives the best results.','Children and adults with a squint','Orthoptic assessment and refraction.','About 30 minutes','Both clinics']]},
 {g:'Outreach and remote care',d:'Eye care beyond the clinic.',items:[
  ['Home visits','Primary eye care delivered in the comfort of your home, at a slightly higher fee than a clinic visit.','Older patients and those who prefer care at home','The same standard of care as in the clinic.','About 1 hour','Calabar'],
  ['WhatsApp or video consultation','An initial consultation by WhatsApp or video before you travel to the clinic.','Patients outside Calabar','Professional advice and a plan for your visit.','Varies','Online'],
  ['Corporate eye screening','Eye screening and eye health education for staff and groups.','Companies, churches and associations','Visual acuity testing and fundus examination.','Depends on group size','At your venue'],
  ['School eye screening','Vision screening for pupils, and training for teachers in identifying children with eye problems.','Schools','Screening to identify children who need a full examination.','Depends on school size','At your school'],
  ['Community outreach','Eye screening in rural communities, with free reading glasses and medication, and referral of serious cases.','Rural communities','Free screening, reading glasses and medication.','A full day','Across Cross River State']]}
];
const sWrap=$('[data-services]');
if(sWrap){const SID=['svc-exams','svc-conditions','svc-outreach'];const SIC=n=>/counsel/i.test(n)?'i-talk':/child|baby|school/i.test(n)?'i-school':/frame|glasses|low vision/i.test(n)?'i-glasses':/contact/i.test(n)?'i-lens':/glaucoma|pressure/i.test(n)?'i-shield':/dry|allerg|infect/i.test(n)?'i-drop':/home/i.test(n)?'i-home':/whatsapp|video/i.test(n)?'i-chat':/corporate|communit/i.test(n)?'i-team':/driver|employment/i.test(n)?'i-car':/cataract|squint/i.test(n)?'i-eye':'i-eye';
 const ART=['<div class="tip-art mg mg-exam"><span class="mg-lens l1"></span><span class="mg-lens l2"></span><span class="mg-chart"><b><i style="--k:0">E</i></b><b><i style="--k:1">F</i><i style="--k:2">P</i></b><b><i style="--k:3">T</i><i style="--k:4">O</i><i style="--k:5">Z</i></b><b><i style="--k:6">L</i><i style="--k:7">P</i><i style="--k:8">E</i><i style="--k:9">D</i></b></span></div>','<div class="tip-art mg mg-eye"><span class="mg-halo h1"></span><span class="mg-halo h2"></span><span class="mg-halo h3"></span><svg class="mg-orbit" viewBox="0 0 200 200"><defs><linearGradient id="mgo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E2A57"/><stop offset=".5" stop-color="#1C7A86"/><stop offset="1" stop-color="#5BB38A"/></linearGradient></defs><circle cx="100" cy="100" r="86" fill="none" stroke="url(#mgo)" stroke-width="2.2" stroke-dasharray="380 160" stroke-linecap="round"/><circle cx="100" cy="14" r="5" fill="#0E2A57"/><circle cx="186" cy="100" r="5" fill="#1C7A86"/><circle cx="39" cy="161" r="5" fill="#5BB38A"/></svg><svg class="mg-gold" viewBox="0 0 200 200"><circle cx="100" cy="100" r="62" fill="none" stroke="#1C7A86" stroke-width="1.2" opacity=".5"/></svg><span class="mg-iris"><img src="images/iris-real.webp" alt=""><i class="mg-pupil"></i></span><span class="mg-beam"></span></div>','<div class="tip-art mg mg-map"><svg viewBox="0 0 300 200" preserveAspectRatio="xMidYMid slice"><defs><pattern id="mgg" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="rgba(20,121,79,.10)" stroke-width="1"/></pattern><mask id="mgm"><path class="mg-draw d0" d="M140 122C112 112 96 74 58 62" pathLength="1" fill="none" stroke="#fff" stroke-width="8"/><path class="mg-draw d1" d="M140 122C160 100 175 80 196 52" pathLength="1" fill="none" stroke="#fff" stroke-width="8"/><path class="mg-draw d2" d="M140 122C175 124 200 112 228 120S252 140 262 150" pathLength="1" fill="none" stroke="#fff" stroke-width="8"/></mask></defs><rect width="300" height="200" fill="url(#mgg)"/><path d="M-10 150C60 120 90 170 160 150S260 60 320 80" fill="none" stroke="rgba(20,121,79,.10)" stroke-width="10"/><g mask="url(#mgm)"><path d="M140 122C112 112 96 74 58 62" fill="none" stroke="#14794F" stroke-width="1.6" stroke-dasharray="4 5"/><path d="M140 122C160 100 175 80 196 52" fill="none" stroke="#14794F" stroke-width="1.6" stroke-dasharray="4 5"/><path d="M140 122C175 124 200 112 228 120S252 140 262 150" fill="none" stroke="#14794F" stroke-width="1.6" stroke-dasharray="4 5"/></g><g class="mg-pin p1" transform="translate(58 62)"><g class="mg-drop"><path d="M0 -4c-7 0-12 5-12 11 0 8 12 19 12 19s12-11 12-19c0-6-5-11-12-11z" transform="translate(0 -20)" fill="#1A8A5A"/><circle cy="-13" r="4" fill="#fff"/></g></g><g class="mg-pin p2" transform="translate(196 52)"><g class="mg-drop"><path d="M0 -4c-7 0-12 5-12 11 0 8 12 19 12 19s12-11 12-19c0-6-5-11-12-11z" transform="translate(0 -20)" fill="#1C6E8A"/><circle cy="-13" r="4" fill="#fff"/></g></g><g class="mg-pin p3" transform="translate(262 150)"><g class="mg-drop"><path d="M0 -4c-7 0-12 5-12 11 0 8 12 19 12 19s12-11 12-19c0-6-5-11-12-11z" transform="translate(0 -20)" fill="#4FAF7A"/><circle cy="-13" r="4" fill="#fff"/></g></g><g class="mg-pin p0" transform="translate(140 122)"><circle class="mg-ping" r="26"/><path d="M0 -6c-10 0-17 7-17 16 0 11 17 27 17 27s17-16 17-27c0-9-7-16-17-16z" transform="translate(0 -30)" fill="#14794F"/><path d="M-8 -20q8-7 16 0q-8 7-16 0z" fill="none" stroke="#fff" stroke-width="1.8"/><circle cy="-20" r="2.6" fill="#fff"/></g></svg></div>'];
 const jump=$('[data-svc-jump]');if(jump)jump.innerHTML=SV.map((g,i)=>'<a href="#'+SID[i]+'">'+g.g+'</a>').join('');
 const card=(x,feat)=>'<article class="sc'+(feat?' sc-feat':'')+'" id="svc-'+x[0].toLowerCase().replace(/[^a-z]+/g,'-').replace(/^-|-$/g,'')+'"><div class="sc-top"><span class="sc-time">'+ic('i-clock')+x[4]+'</span></div><h3>'+esc(x[0])+'</h3><p class="sc-desc">'+esc(x[1])+'</p>'+(feat?'<p class="sc-exp"><b>What to expect.</b> '+esc(x[3])+'</p>':'')+'<p class="sc-who">'+ic('i-user')+'<span><b>For</b> '+esc(x[2].charAt(0).toLowerCase()+x[2].slice(1))+'</span></p><div class="sc-foot"><span class="sc-chip">'+ic('i-pin')+esc(x[5])+'</span><a class="sc-go" href="contact.html?topic=enquiry&amp;about='+encodeURIComponent(x[0])+'" aria-label="Enquire about '+esc(x[0])+'" title="Enquire about this service">'+ic('i-arrow')+'</a></div></article>';
 sWrap.outerHTML=SV.map((g,i)=>'<section class="svc-sec" id="'+SID[i]+'"><div class="wrap svc-lay"><aside class="svc-side"><div aria-hidden="true">'+ART[i]+'</div><p class="eyebrow">'+g.items.length+' services</p><h2>'+g.g+'</h2><p class="lead">'+g.d+'</p></aside><div class="sc-grid">'+g.items.map((x,j)=>card(x,g.items.length%2===1&&j===0)).join('')+'</div></div></section>').join('')+'<section class="svc-help"><div class="wrap svc-help-in"><div><p class="eyebrow">Not sure where to start?</p><h2>Tell us what you are noticing</h2><p class="lead">Describe your symptoms and our team will recommend the right service and the best time to come in.</p></div><div class="row-btns"><a class="btn" href="contact.html?topic=enquiry">'+ic('i-chat')+'Contact us</a><a class="btn-ghost" href="conditions.html">Conditions we treat</a></div></div></section>';}

/* conditions */
const CD=[['Short sight, long sight and astigmatism','treat','Corrected with prescription glasses or contact lenses.'],['Reading trouble with age','treat','Corrected with reading or multifocal lenses.'],['Red eye (Apollo)','treat','Treated with medication.'],['Corneal ulcer','treat','Treated with medication and close follow-up.'],['Uveitis','treat','Treated, with regular review.'],['Glaucoma','manage','Controlled with eye drops and regular pressure monitoring.'],['Eye allergies','manage','Managed with medication and counselling.'],['Dry eye','manage','Managed with medication and counselling.'],['Squint','manage','Managed with orthoptic exercises and glasses.'],['Lazy eye','manage','Managed with early treatment in childhood.'],['Keratoconus','manage','Monitored closely, with specialist lenses where needed.'],['Pterygium (growth on the eye)','manage','Managed until surgery is appropriate.'],['Cataract','refer','Assessed and referred for surgery.'],['Diabetic eye disease','refer','Assessed and referred to a retina specialist.'],['Age-related macular degeneration','refer','Assessed and referred to a specialist.'],['Stye and chalazion','refer','Persistent cases are referred for a minor procedure.'],['Eye injury or foreign body','refer','Assessed and referred for urgent care.'],['Eye problems from high blood pressure','refer','Assessed and referred to the appropriate specialist.']];
const CG=[['treat','Treatment','Conditions treated at Graceview.'],['manage','Ongoing management','Conditions monitored and managed over time.'],['refer','Specialist referral','Conditions assessed here and referred to a specialist, with follow-up care.']];
const cW=$('[data-conds]');if(cW){
 cW.insertAdjacentHTML('beforebegin','<div class="cd-tabs" role="tablist" aria-label="Filter conditions">'+CG.map((g,k)=>'<button type="button" role="tab" aria-selected="'+(k===0)+'" data-cdt="'+g[0]+'"><span class="cd-dot cd-'+g[0]+'-d" aria-hidden="true"></span>'+['Treatment','Management','Referral'][k]+'<small>'+CD.filter(c=>c[1]===g[0]).length+'</small></button>').join('')+'</div>');
 cW.innerHTML=CG.map((g,k)=>'<section class="cd-g cd-'+g[0]+(k===0?' on':'')+'"><h3><span class="cd-dot" aria-hidden="true"></span>'+g[1]+'</h3><p class="cd-gd">'+g[2]+'</p><ul>'+CD.filter(c=>c[1]===g[0]).map(c=>'<li><b>'+c[0]+'</b><span>'+c[2]+'</span></li>').join('')+'</ul></section>').join('');
 const gs=[...cW.querySelectorAll('.cd-g')];
 document.querySelectorAll('[data-cdt]').forEach(t=>t.addEventListener('click',()=>{document.querySelectorAll('[data-cdt]').forEach(x=>x.setAttribute('aria-selected',String(x===t)));gs.forEach(g=>g.classList.toggle('on',g.classList.contains('cd-'+t.dataset.cdt)))}));
}

/* kids services */
const KS=[['k1','Vision screening','A quick, fun check of how well your child sees.'],['k2','Squint check','Looking for eyes that turn in, out, up or down.'],['k3','Lazy eye care','Helping a weaker eye catch up while your child is young.'],['k4','Short-sight care','Glasses and advice for children who struggle to see far.'],['k1','Glasses for children','Tough, comfortable frames that fit small faces.'],['k2','Baby eye checks','Gentle checks for babies from one month old.']];
const kW=$('[data-kidsvc]');if(kW)kW.innerHTML=KS.map((k,i)=>'<div class="kcard '+k[0]+'"><span class="kbadge">'+'★✿●◆▲♥'[i]+'</span><h3>'+k[1]+'</h3><p>'+k[2]+'</p></div>').join('');

/* rooms + equipment */
const RM=[['Reception','A warm welcome and quick check-in.','images/room-reception.webp','MCC Clinic'],['Check-in','Registration takes just a few minutes.','images/room-checkin-mcc.webp','MCC Clinic'],['Waiting area','Comfortable, air-conditioned seating.','images/room-waiting.webp','Etta Agbor Clinic'],['Waiting lounge','A quiet place to sit before your appointment.','images/room-lounge-mcc.webp','MCC Clinic'],['Consulting room','Time to talk through your history and concerns.','images/room-consult.webp','Etta Agbor Clinic'],['Diagnostic room','Equipped with modern diagnostic instruments.','images/room-diagnostic.webp','Etta Agbor Clinic'],['Visual field test','Checking peripheral vision, a key test for glaucoma.','images/room-field-test.webp','Etta Agbor Clinic'],['Frames display','A wide choice of frames for adults.','images/room-frames.webp','Etta Agbor Clinic'],["Children's frames",'Bright, durable frames sized for children.','images/room-kids.webp','Etta Agbor Clinic']];
const rW=$('[data-rooms]');if(rW)rW.innerHTML=RM.map(r=>'<div class="shot"><div class="ph rnd photo"><img src="'+r[2]+'" alt="'+r[0]+' at the Graceview '+r[3]+'" loading="lazy"></div><h3>'+r[0]+'</h3><p>'+r[1]+'</p><span class="shot-loc">'+r[3]+'</span></div>').join('');
const EQ=[['Autorefractor','Provides a fast, automated measurement of your prescription.','images/eq-autoref.webp'],['Visual field analyser','Assesses peripheral vision, which can be affected by glaucoma.','images/eq-field.webp'],['Tonometer','Measures intraocular pressure, a key test for glaucoma.','images/eq-tono.webp'],['Retinoscope','Measures how the eye focuses light, to determine your prescription.','images/eq-retino.webp'],['Trial lens set','Used to fine-tune your prescription, one lens at a time.','images/eq-trial.webp']];
const eW=$('[data-equip]');if(eW)eW.innerHTML=EQ.map(e=>'<div class="card eq-card"><div class="eq-img"><img src="'+e[2]+'" alt="'+e[0]+' at Graceview" loading="lazy"></div><h3>'+e[0]+'</h3><p>'+e[1]+'</p></div>').join('');

/* hmos */
const HM=['AXA Mansard','Leadway Health','Total Health Trust','Avon Healthcare','Health Partners','NEM Health','LAPO','Medical Partners','Hygeia','Philips','Bastion Health','Hadiel Health','Crown Jewel','Healthspring'];
$$('[data-hmos]').forEach(w=>w.innerHTML=HM.map(h=>'<span>'+h+'</span>').join(''));
const hC=$('[data-hmo-cards]');if(hC)hC.innerHTML=HM.map(h=>'<div class="hmo-card hmo-logo"><span class="hl-img"><img src="images/hmo/'+h.toLowerCase().replace(/ /g,'-')+'.png" alt="'+h+' logo" loading="lazy"></span><b>'+h+'</b></div>').join('');

/* locations */
const LC=[['Etta Agbor Clinic','79 Etta Agbor Road, Calabar, Cross River State','Near Orok Orok Roundabout, in the storey building beside the Airtel office. First floor.','All services, including contact lenses and low vision support','images/ea-front.webp'],['MCC Clinic','96 MCC Road, Calabar, Cross River State','Near Effio Ette Roundabout, in the two-storey building beside UD King filling station, opposite Millicent filling station.','Eye examinations, glasses and most treatments','images/mcc-front.webp']];
$$('[data-locs]').forEach(w=>w.innerHTML=LC.map(l=>'<div class="loc"><div class="ph photo"><img src="'+l[4]+'" alt="'+l[0]+' building, '+l[1].split(',')[0]+'" loading="lazy"></div><div class="body"><h3>'+l[0]+'</h3><dl><dt>Address</dt><dd>'+l[1]+'</dd><dt>Directions</dt><dd>'+l[2]+'</dd><dt>Services</dt><dd>'+l[3]+'</dd><dt>Phone</dt><dd><a href="tel:+2348035079789">0803 507 9789</a></dd><dt>Parking</dt><dd>Yes</dd></dl><div class="loc-acts"><a class="btn-ghost" data-wa="directions" href="#" aria-label="Ask for directions on WhatsApp">'+ic('i-chat').replace('<svg>','<svg width="18" height="18">')+'Directions</a><a class="btn-ghost" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(l[1])+'" target="_blank" rel="noopener" aria-label="Open '+l[0]+' in Google Maps">'+ic('i-pin').replace('<svg>','<svg width="18" height="18">')+'Google Maps</a></div></div></div>').join(''));

/* sample quotes */
const CS=[['Care that comes to you','A patient who had recently lost a loved one could not come in for her routine eye check. We took the clinic to her home, at no extra cost. It was our way of showing that we care.'],['The most comfortable prescription','Some of our most rewarding moments come when a patient calls back to tell us their new glasses are the most comfortable they have ever worn.'],['Free glasses in rural communities','On our outreach days we screen people in rural communities, give reading glasses and medication free of charge, and refer serious cases for specialist care.'],['Where it started','As a corps member in 2008, Dr Njoku ran a rural eye care programme in Cross River State. The work earned him an award for excellent performance and a nomination as best corps member.']];
const csHTML=c=>'<div class="quote story"><span class="story-l">From our clinic</span><h3 style="font-size:1.25rem">'+c[0]+'</h3><p>'+esc(c[1])+'</p><footer><span class="av" style="background:var(--tint)"><svg width="18" height="18" style="color:var(--green)"><use href="#i-heart"/></svg></span><span><strong style="color:var(--ink)">The Graceview team</strong></span></footer></div>';
const QT=[['I was anxious about wearing glasses. The doctor explained everything clearly, and I have been very happy with the result.','A. E.','Calabar'],['The team was patient and gentle with my son. His examination was thorough, and he now sees clearly at school.','Mrs O.','Parent'],['My glaucoma was detected early, before I noticed any symptoms. I am grateful for the care I received.','Mr B. I.','Calabar']];
const qHTML=q=>'<div class="quote"><span class="sample">Example</span><blockquote>"'+esc(q[0])+'"</blockquote><footer><span class="av">'+q[1].replace(/[^A-Z]/g,'').slice(0,2)+'</span><span><strong style="color:var(--ink)">'+q[1]+'</strong><br>'+q[2]+'</span></footer></div>';
$$('[data-quotes]').forEach(w=>w.innerHTML=CS.map(csHTML).join('')+QT.map(qHTML).join(''));
const qg=$('[data-quotes-grid]');if(qg)qg.innerHTML=QT.map(qHTML).join('');


/* faqs */
const MY=[['Can I wash my eyes so I don\'t need glasses?','No. Washing the eyes does not change how they focus light, and it cannot replace a prescription.'],['Will glasses correct my eyes after a few months?','No. Glasses improve your vision while you wear them. Continue to wear them as long as they help you see better.'],['Will wearing glasses make my sight worse?','No. Glasses do not damage your eyes. They correct your vision.'],['Does drinking garri cause eye problems?','No. Well-processed garri, eaten as part of a varied diet, is not known to harm the eyes. Research has linked very high, long-term intake of poorly processed cassava to nerve damage that can affect vision, so choose properly processed garri and keep a balanced diet.']];
const FQ=[['Do I need a referral or an appointment?','No. You may call, send a WhatsApp message or walk in during opening hours. Referrals from other doctors are also welcome.'],['How long will my visit take?','A first consultation takes 20 to 30 minutes. Most patients are seen within 10 to 30 minutes of arrival.'],['Will my vision be blurred afterwards?','Some examinations require dilating drops, which blur vision for a few hours. Please arrange for someone to accompany you home.'],['How soon will my glasses be ready?','Standard prescriptions are ready within 24 to 48 hours. Complex lenses take up to seven working days.'],['Can I use a prescription from another clinic?','Yes. We can dispense glasses from an external prescription.'],['What if I need surgery?','Surgery is not performed at Graceview. We refer patients to a trusted ophthalmology clinic and provide care before and after the procedure.'],['How often should I have my eyes checked?','We recommend an eye examination once a year for children and adults, particularly if there is a family history of glaucoma.'],['How can I obtain my medical records?','Requests can be made by phone or WhatsApp.']];
const fHTML=(arr,myth)=>arr.map(f=>'<details><summary>'+esc(f[0])+'</summary><div class="a"><p>'+(myth?'<span class="no">No.</span> '+esc(f[1].replace(/^No\.\s*/,'')):esc(f[1]))+'</p></div></details>').join('');
const FQd=Object.fromEntries(FQ.map(f=>[f[0],f[1]]));
const FG=[
 {id:'faq-booking',s:'Booking',t:'Booking and your visit',ic:'i-calendar-ic',q:[['Do I need a referral or an appointment?','Neither is required. You can walk in during opening hours, or book ahead by WhatsApp or phone. Referrals from other doctors are welcome.'],['How do I book?','Use the form on our contact page, send a WhatsApp message to 0815 588 1290 or call 0803 507 9789. Walk-in patients are welcome during opening hours.'],['How long will my visit take?',FQd['How long will my visit take?']],['What should I bring?','A valid ID, your HMO card if you have one, your current glasses, any previous eye reports or prescriptions, a list of the medication you take, and a referral letter if you have one.'],['Will my vision be blurred afterwards?',FQd['Will my vision be blurred afterwards?']],['Can I reschedule my appointment?','Yes. Call us or send a WhatsApp message.']]},
 {id:'faq-payment',s:'Payment',t:'HMOs and payment',ic:'i-card',q:[['Do you accept my HMO?','We accept fourteen HMOs, including AXA Mansard, Leadway Health, Hygeia and Total Health Trust. The full list is on our HMOs and payment page. Please bring your HMO card and a valid ID.'],['How do I pay?','Payment is made by bank transfer at the end of your visit, or through your HMO.'],['How much does an eye examination cost?','Fees depend on the care you need, and costs are always explained before any service is provided. Contact us for details.'],['Are review visits charged?','Yes. Details are provided when you book.']]},
 {id:'faq-glasses',s:'Glasses',t:'Glasses and lenses',ic:'i-glasses',q:[['How soon will my glasses be ready?',FQd['How soon will my glasses be ready?']],['Can I use a prescription from another clinic?',FQd['Can I use a prescription from another clinic?']]]},
 {id:'faq-care',s:'Treatment',t:'Treatment and records',ic:'i-shield',q:[['How often should I have my eyes checked?',FQd['How often should I have my eyes checked?']],['What if I need surgery?',FQd['What if I need surgery?']],['Can you refer me to another hospital?','Yes. Referral letters to other hospitals are provided where needed.'],['How will I receive my results?','Results are provided in print or by WhatsApp.'],['How can I obtain my medical records?',FQd['How can I obtain my medical records?']]]},
 {id:'faq-myths',s:'Myths',t:'Eye health myths',ic:'i-eye',myth:true,q:MY}];
const fqW=$('[data-fq]');if(fqW){fqW.innerHTML=FG.map(g=>'<section class="fq-group" id="'+g.id+'"><div class="fq-head"><span class="ico">'+ic(g.ic)+'</span><h2>'+g.t+'</h2></div><div class="faq">'+fHTML(g.q,g.myth)+'</div></section>').join('');
 const nv=$('[data-fq-nav]');if(nv)nv.innerHTML=FG.map(g=>'<a href="#'+g.id+'">'+ic(g.ic)+'<span class="fq-l">'+g.t+'</span><span class="fq-s">'+g.s+'</span><small>'+g.q.length+'</small></a>').join('');}

/* tips */
const TP=[['Know the warning signs','Urgent symptoms','See an eye doctor straight away if you notice a sudden shower of floaters, flashes of light, or a dark shadow or curtain moving across your vision. These can be signs of a detached retina, which needs urgent treatment to save sight. Sudden loss of vision, severe eye pain or an eye injury also need same-day care.'],['Reducing digital eye strain','Computer vision syndrome','Long periods on phones and computers can cause eye strain, headaches, blurred vision and dry eyes, partly because we blink far less while looking at screens. Follow the 20-20-20 rule: every 20 minutes, look at something about 20 feet away for 20 seconds. Keep your screen at about arm\'s length and slightly below eye level, and make a conscious effort to blink. If symptoms persist, book an eye examination, as you may benefit from glasses for screen use.'],['Understanding dry eye','Dry eyes','Stinging, burning, a gritty feeling and, surprisingly, bouts of watery eyes can all be signs of dry eye. It becomes more common with age, and is made worse by long screen use, dry air and drafts from air conditioning. Rest your eyes during long periods of close work, keep air from fans and air conditioners away from your face, and ask us to recommend suitable lubricating drops.'],['Glaucoma: the silent thief of sight','Glaucoma','Glaucoma damages the optic nerve, usually with no pain or early warning signs. Side vision is affected first, and vision that has been lost cannot be restored, but early treatment can stop it getting worse. People over 60, people of African descent over 40, and anyone with a family history of glaucoma are at higher risk. Ask your eye doctor how often you should be checked.'],['Protect your eyes from the sun','UV protection','Long exposure to the sun\'s ultraviolet rays is linked to cataracts, growths on the eye such as pterygium, and other eye problems. Outdoors, wear sunglasses that block 99 to 100 percent of UVA and UVB rays, and add a wide-brimmed hat. Darker lenses do not mean more protection, so check the UV label. Never look directly at the sun.'],['Diabetes and your eyes','Diabetic eye disease','Diabetes can damage the blood vessels at the back of the eye, a condition called diabetic retinopathy, which often has no symptoms at first. If you have diabetes, have a dilated eye examination at least once a year, and keep your blood sugar, blood pressure and cholesterol under control. Report blurred or patchy vision promptly.'],['Avoid home remedies in the eye','Eye safety','Putting herbs, breast milk, urine, kerosene or other home remedies into the eye can cause serious infection, ulcers on the cornea and permanent loss of sight. Studies in Nigerian hospitals have linked traditional eye medicines to these complications. Avoid using eye drops that were not prescribed for you. If your eye is red, painful or injured, see an eye doctor.'],['Stopping Apollo from spreading','Conjunctivitis','Apollo spreads easily through hands and shared items. Wash your hands often with soap and water, avoid touching or rubbing your eyes, and do not share towels, pillowcases, eye drops or eye make-up. See an eye doctor if there is pain, blurred vision or strong sensitivity to light.'],['First aid for eye injuries','Eye injuries','If a chemical such as bleach or a cleaning product gets into the eye, rinse it straight away with plenty of clean running water for at least 15 minutes, holding the eyelids open, then go to an eye clinic or hospital. Do not rub the eye. If an object is stuck in the eye, do not try to remove it; cover the eye gently and seek urgent care.'],['Outdoor play for healthy eyes','Children','Children who spend more time playing outdoors are less likely to become short-sighted. Encourage outdoor play every day, build breaks into homework and screen time, and have your child\'s eyes checked before they start school and regularly after that.'],['Caring for contact lenses','Contact lenses','Wash and dry your hands before handling your lenses. Do not sleep in them unless your eye doctor says it is safe, keep them away from water, including showers and swimming, and never top up old solution. Replace your lens case at least every three months. If your eye becomes red or painful, remove the lenses and contact us.'],['Book a baseline eye exam at 40','Eye examinations','Many eye diseases cause no symptoms in the early stages. The American Academy of Ophthalmology advises adults with no signs of eye disease to have a baseline eye examination at 40, when early signs of disease and changes in vision may begin. People with diabetes, high blood pressure or a family history of eye disease may need to start sooner.'],['Eating for healthy eyes','Nutrition','A balanced diet supports good vision. Dark leafy greens such as ugu and spinach, oily fish, eggs, beans and brightly coloured fruit and vegetables are all good for the eyes. Vitamin A, found in carrots, sweet potatoes and red palm oil, is vital for sight, especially in children. Not smoking also lowers your risk of cataracts and macular degeneration.'],['Protect your eyes at work and play','Protective eyewear','Most eye injuries can be prevented with the right protective eyewear. Wear safety glasses or goggles when using tools, cutting grass, welding or working with chemicals, and suitable eye protection for sports such as squash or football.'],['Smoking and your eyes','Smoking','Smoking raises the risk of cataracts and age-related macular degeneration, two leading causes of sight loss in older adults. Stopping smoking at any age lowers that risk.']];
const TA={
'Computer vision syndrome':'<div class="tip-art t-screen"><span class="scr"><i></i><i></i><i></i></span><span class="tt">20 · 20 · 20</span></div>',
'Dry eyes':'<div class="tip-art t-drop"><span class="drp"></span><span class="drp d2"></span><span class="drp d3"></span></div>',
'Glaucoma':'<div class="tip-art t-glauc"><span class="ring"></span><span class="ring r2"></span><span class="ring r3"></span></div>',
'UV protection':'<div class="tip-art t-sun"><span class="sun"></span><svg class="shades" viewBox="0 0 120 40"><path d="M6 8h44l-4 18a10 10 0 0 1-10 8H18A10 10 0 0 1 8 26Z"/><path d="M70 8h44l-2 18a10 10 0 0 1-10 8H84a10 10 0 0 1-10-8Z"/><path d="M50 12q10-6 20 0" fill="none"/></svg></div>',
'Diabetic eye disease':'<div class="tip-art t-retina"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="78" class="fund"/><circle cx="130" cy="96" r="13" class="disc"/><path class="v" d="M130 96C110 70 80 60 50 66"/><path class="v" d="M130 96C112 122 82 136 52 132"/><path class="v v2" d="M130 96C140 66 128 40 108 30"/><path class="v v2" d="M130 96C142 126 132 154 112 168"/><path class="v v3" d="M96 72C84 86 70 92 56 96"/></svg></div>',
'Eye safety':'<div class="tip-art t-nope"><svg viewBox="0 0 200 120"><path class="leaf" d="M70 92C60 50 96 26 140 28C142 72 112 98 70 92Z"/><path class="leafv" d="M74 88Q104 60 134 34"/><circle class="ban" cx="104" cy="60" r="46"/><path class="ban bl" d="M72 28L136 92"/></svg></div>',
'Conjunctivitis':'<div class="tip-art t-soap"><span class="bub"></span><span class="bub b2"></span><span class="bub b3"></span><span class="bub b4"></span><span class="bub b5"></span><span class="bar"></span></div>',
'Eye injuries':'<div class="tip-art t-rinse"><span class="tap"></span><span class="flow"><i></i><i></i><i></i><i></i></span><span class="clock">15 min</span></div>',
'Children':'<div class="tip-art t-play"><span class="psun"></span><span class="hill"></span><span class="hill h2"></span><span class="ball"></span></div>',
'Contact lenses':'<div class="tip-art t-lens"><span class="cl"><i></i></span><span class="case"><b></b><b></b></span></div>',
'Eye examinations':'<div class="tip-art t-chart"><span class="ch"><b>E</b><b>F P</b><b>T O Z</b><b>L P E D</b></span><span class="age">40</span></div>',
'Urgent symptoms':'<div class="tip-art t-urg"><span class="ur"></span><span class="ur u2"></span><span class="uc">!</span></div>','Protective eyewear':'<div class="tip-art t-goggle"><svg viewBox="0 0 140 60"><path d="M10 18h120v18a18 18 0 0 1-18 18H90l-8-10H58l-8 10H28A18 18 0 0 1 10 36Z"/></svg></div>','Smoking':'<div class="tip-art t-smoke"><span class="cig"></span><span class="ban"></span></div>','Nutrition':'<div class="tip-art t-food"><span class="f f1"></span><span class="f f2"></span><span class="f f3"></span><span class="f f4"></span><span class="f f5"></span></div>'};
const tW=$('[data-tips]');if(tW)tW.innerHTML=TP.map(t=>'<article class="card tipcard tc3"><div aria-hidden="true">'+(TA[t[1]]||TA['Glaucoma'])+'</div><p class="eyebrow">'+t[1]+'</p><h3>'+t[0]+'</h3><p class="tp-body">'+esc(t[2])+'</p><button type="button" class="tp-more" aria-expanded="false">Read more</button></article>').join('');

/* wa list */
const WL=[['book','i-calendar','Book an appointment'],['general','i-chat','General enquiry'],['child','i-heart','Child eye examination'],['doctor-mela','i-user','Book with Dr Njoku'],['hmo','i-card','HMO enquiry'],['optical','i-glasses','Frames and lenses'],['directions','i-pin','Directions'],['corporate','i-team','School or corporate screening']];
const wl=$('[data-walist]');if(wl)wl.innerHTML=WL.map(w=>'<a data-wa="'+w[0]+'" href="#"><span class="ico">'+ic(w[1]==='i-calendar'?'i-clock':w[1])+'</span><span><b>'+w[2]+'</b><small>"'+esc(MSG[w[0]])+'"</small></span></a>').join('');

wire(document);

/* copy */
$$('[data-copy]').forEach(b=>b.addEventListener('click',()=>{const v=b.dataset.copy,old=b.textContent;const done=()=>{b.textContent='Copied';setTimeout(()=>b.textContent=old,1600)};try{navigator.clipboard.writeText(v).then(done,()=>{b.textContent=v})}catch(e){b.textContent=v}}));

/* bubbles */
const BC=['#7CB9E4','#EE8B6B','#F4C84B','#11704A','#A9D8C0'];
$$('[data-bubbles]').forEach(w=>{const n=+w.dataset.bubbles;let h='';for(let i=0;i<n;i++){const s=10+Math.round(Math.random()*34);h+='<i style="left:'+Math.round(Math.random()*100)+'%;width:'+s+'px;height:'+s+'px;background:'+BC[i%5]+';animation-duration:'+(12+Math.random()*14).toFixed(1)+'s;animation-delay:-'+(Math.random()*20).toFixed(1)+'s"></i>'}w.innerHTML=h});

/* buddy eye follows pointer */
document.addEventListener('pointermove',e=>{$$('[data-buddy]').forEach(b=>{const r=b.getBoundingClientRect();if(!r.width)return;const cx=r.left+r.width/2,cy=r.top+r.height/2;const dx=e.clientX-cx,dy=e.clientY-cy;const d=Math.hypot(dx,dy)||1;const m=Math.min(r.width*.13,d/6);const iris=$('.iris',b);const tr='translate('+(dx/d*m).toFixed(1)+'px,'+(dy/d*m).toFixed(1)+'px)';iris.style.transform=tr;const sp=$('.specs',b);if(sp)sp.style.translate=(dx/d*m*0.8).toFixed(1)+'px '+(dy/d*m*0.8).toFixed(1)+'px'})},{passive:true});

/* carousels */
function car(c){const t=$('.car-track',c),dots=$('[data-dots]',c);if(!t)return;const items=[...t.children];dots.innerHTML=items.map(()=>'<i></i>').join('');
 const step=()=>{const f=items[0];return f?f.getBoundingClientRect().width+20:300};
 const upd=()=>{const i=Math.round(t.scrollLeft/step());$$('i',dots).forEach((d,j)=>d.classList.toggle('on',j===Math.min(i,items.length-1)))};
 $('[data-prev]',c).addEventListener('click',()=>t.scrollBy({left:-step(),behavior:'smooth'}));
 $('[data-next]',c).addEventListener('click',()=>{if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)t.scrollTo({left:0,behavior:'smooth'});else t.scrollBy({left:step(),behavior:'smooth'})});
 t.addEventListener('scroll',upd,{passive:true});upd();}
$$('[data-car]').forEach(car);

/* open now (Lagos time) */
function openState(){const now=new Date(Date.now()+ (new Date().getTimezoneOffset()+60)*60000);const d=now.getDay(),h=now.getHours()+now.getMinutes()/60;let open=false,txt='';
 if(d>=1&&d<=5){open=h>=8&&h<18;txt=open?'Open now until 6pm':(h<8?'Opens today at 8am':(d===5?'Opens Saturday at 8am':'Opens tomorrow at 8am'))}
 else if(d===6){open=h>=8&&h<14;txt=open?'Open now until 2pm':(h<8?'Opens today at 8am':'Opens Monday at 8am')}
 else{txt='Closed today. Opens Monday at 8am'}
 $$('[data-open-dot]').forEach(x=>x.classList.toggle('open',open));$$('[data-open-text]').forEach(x=>x.textContent=txt);
 const y=now.getFullYear()-2014-((now.getMonth()<5)?1:0);$$('[data-years]').forEach(x=>x.textContent=y);$$('[data-year]').forEach(x=>x.textContent=now.getFullYear());}
openState();

})();
/* always open pages at the top (unless a #section is requested) */
try{if('scrollRestoration' in history)history.scrollRestoration='manual'}catch(e){}
(()=>{const top=()=>{if(!location.hash||location.hash.length<2)window.scrollTo(0,0)};top();addEventListener('DOMContentLoaded',top);addEventListener('load',()=>setTimeout(top,0));addEventListener('pageshow',e=>{if(e.persisted){document.documentElement.classList.remove('pg-out');top()}})})();
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* menu panel */
const mnav=$('#mnav'), openB=$('#burger'), closeB=$('#mclose');
function closeMenu(){mnav.classList.remove('open');document.body.style.overflow='';}
if(openB)openB.addEventListener('click',()=>{mnav.classList.add('open');document.body.style.overflow='hidden';$$('.mnav-group a',mnav).forEach((a,i)=>a.style.transitionDelay=(80+i*25)+'ms');closeB&&closeB.focus()});
if(closeB)closeB.addEventListener('click',closeMenu);
if(mnav)mnav.addEventListener('click',e=>{if(e.target===mnav)closeMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

/* header shadow */
const top=$('#top');const onS=()=>top&&top.classList.toggle('scrolled',scrollY>10);addEventListener('scroll',onS,{passive:true});onS();

/* scroll reveal: only items that start below the fold */
if(false){
  const sel='.sv,.h-svc-head>*,.h-copy>*,.h-media,.h-list li,.h-facts>div,.tm,.h-tm-head,.h-hmo li,.h-anchor .h-copy>*,.head,.card,.shot,.quote,.loc,.person,.kcard,.steps>div,.tl>div,.svc,.cond>div,.split>*,.strip,.cta,.faq details,.sticker,.bub,.ladder>div,.fact,.note-card,.game,.why .card,.wa-list a,.kv';
  const vh=innerHeight;
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$(sel).forEach(el=>{if(el.closest('.car-track'))return;const r=el.getBoundingClientRect();if(r.top>vh*0.92){const sib=el.parentElement?[...el.parentElement.children].indexOf(el):0;el.style.transitionDelay=Math.min(sib,5)*70+'ms';el.classList.add('rv');io.observe(el)}});
  setTimeout(()=>$$('.rv').forEach(el=>el.classList.add('in')),6000);
}

/* count up the years */
$$('[data-years]').forEach(el=>{const n=+el.textContent;if(reduce||!n)return;let i=0;const t=setInterval(()=>{i++;el.textContent=i;if(i>=n)clearInterval(t)},70)});

/* carousels autoplay gently */
$$('[data-car]').forEach(c=>{const t=$('.car-track',c);if(!t||reduce)return;let hover=false;c.addEventListener('pointerenter',()=>hover=true);c.addEventListener('pointerleave',()=>hover=false);
  setInterval(()=>{if(hover||document.hidden)return;const r=t.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;$('[data-next]',c).click()},5200)});

/* home testimonials */
const TM=[['I have used Graceview for my eye care since it first opened, and they have never let me down. The reception is always warm, and they always do their best to make sure I get the care I need. I have had both my contact lenses and my prescription glasses from them. Even after I moved away recently, they still found a way to get my new glasses to me. If you want reliable eye care and peace of mind, choose Graceview!','Mrs Edith','Glasses and contact lenses','images/edith.webp'],['I have been coming to Graceview since I arrived in Calabar as a student, and six years later I am still a loyal patient. From my student days to working here now, Graceview has stayed my trusted choice for eye care. In all these years I have never had a single problem, and that says a lot about how much I trust them.','Ms Mfon','Calabar','images/mfon-frame.webp']];
/* patient stories page */
(()=>{const g=document.querySelector('[data-stories-tm]');if(!g)return;g.innerHTML=TM.map((q,i)=>'<figure class="st-card'+(i===0?' st-feat':'')+'"><span class="st-mark" aria-hidden="true">“</span>'+(q[3]?'<img class="st-photo" src="'+q[3]+'" alt="'+(/frame/.test(q[3])?'':q[1])+'" width="160" height="160" loading="lazy">':'<span class="sample">Example</span>')+'<blockquote>'+q[0]+'</blockquote><figcaption>'+(q[3]?'<img class="av av-ph" src="'+q[3]+'" alt="" width="48" height="48">':'<span class="av">'+q[1].replace(/[^A-Z]/g,'').slice(0,2)+'</span>')+'<span><b>'+q[1]+'</b>'+q[2]+'</span></figcaption></figure>').join('')})();

$$('[data-tm]').forEach(w=>{w.innerHTML=TM.map(q=>'<figure class="tm">'+(q[3]?'':'<span class="sample">Example</span>')+'<blockquote>\u201c'+q[0]+'\u201d</blockquote><figcaption>'+(q[3]?'<img class="av av-ph" src="'+q[3]+'" alt="" width="48" height="48">':'<span class="av">'+q[1].replace(/[^A-Z]/g,'').slice(0,2)+'</span>')+'<span><b>'+q[1]+'</b><br>'+q[2]+'</span></figcaption></figure>').join('');
 const c=w.closest('.h-sec');const ctl=c.querySelector('[data-tm-ctrl]');const t=w;const step=()=>{const f=t.children[0];return f?f.getBoundingClientRect().width+24:400};
 ctl.querySelector('[data-prev]').addEventListener('click',()=>t.scrollBy({left:-step(),behavior:'smooth'}));
 ctl.querySelector('[data-next]').addEventListener('click',()=>{if(t.scrollLeft+t.clientWidth>=t.scrollWidth-4)t.scrollTo({left:0,behavior:'smooth'});else t.scrollBy({left:step(),behavior:'smooth'})});});
/* hero eye follows pointer */
(function(){const ir=document.querySelector('.eye-iris');if(!ir||reduce)return;const svg=ir.closest('svg');
 addEventListener('pointermove',e=>{const r=svg.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;const dx=e.clientX-cx,dy=e.clientY-cy;const d=Math.hypot(dx,dy)||1;const m=Math.min(46,d/8);ir.style.transform='translate('+(dx/d*m).toFixed(1)+'px,'+(dy/d*m*0.7).toFixed(1)+'px)'},{passive:true});})();
/* HMO list */
$$('[data-hmo-list]').forEach(u=>u.innerHTML=['AXA Mansard','Leadway Health','Total Health Trust','Avon Healthcare','Health Partners','NEM Health','LAPO','Medical Partners','Hygeia','Philips','Bastion Health','Hadiel Health','Crown Jewel','Healthspring'].map(h=>'<li><img src="images/hmo/'+h.toLowerCase().replace(/ /g,'-')+'.png" alt="'+h+'" loading="lazy"><span>'+h+'</span></li>').join(''));
/* HMO marquee */
$$('[data-marquee]').forEach(m=>{const tr=$('.track',m);if(tr)tr.innerHTML+=tr.innerHTML});

/* kids: services bubbles */
const KB=[['#DDF0FF','#3D9BE0','circle','Vision screening','A simple, child-friendly assessment of vision.'],['#FFE3D8','#EE6F4E','star','Squint check','Assessment for eyes that turn in, out, up or down.'],['#DDF4E6','#2FA36B','heart','Lazy eye care','Early treatment to strengthen a weaker eye.'],['#FFF0BC','#F2B62E','tri','Short-sight care','Correction and monitoring of short-sightedness.'],['#EDE6FF','#9B6BE0','square','Glasses for children','Durable, comfortable frames sized for children.'],['#FFE3EC','#E0577F','circle','Baby eye checks','Gentle examinations for babies from one month of age.']];
const shp={circle:'<circle cx="23" cy="23" r="20"/>',star:'<path d="M23 3l6 13 14 1-11 9 4 14-13-8-13 8 4-14L3 17l14-1z"/>',heart:'<path d="M23 41S4 29 4 15A9.5 9.5 0 0 1 23 11a9.5 9.5 0 0 1 19 4c0 14-19 26-19 26z"/>',tri:'<path d="M23 4l20 36H3z"/>',square:'<rect x="5" y="5" width="36" height="36" rx="9"/>'};
const bg=$('.bubbles-grid[data-kidsvc]');if(bg)bg.innerHTML=KB.map((k,i)=>'<div class="bub" style="background:'+k[0]+'"><svg class="shape" viewBox="0 0 46 46" fill="'+k[1]+'" style="animation:bob '+(2.6+i*.3)+'s ease-in-out infinite">'+shp[k[2]]+'</svg><h3>'+k[3]+'</h3><p>'+k[4]+'</p></div>').join('');

/* kids: glasses for Iris */
const FR={
 none:()=>'',
 round:c=>'<g fill="none" stroke="'+c+'" stroke-width="9" stroke-linecap="round"><circle cx="100" cy="100" r="56"/><path d="M44 94 L6 82M156 94 L194 82"/></g>',
 square:c=>'<g fill="none" stroke="'+c+'" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><rect x="44" y="48" width="112" height="104" rx="26"/><path d="M44 92 L6 82M156 92 L194 82"/></g>',
 star:c=>'<g fill="none" stroke="'+c+'" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path d="M100 26l20 44 48 5-36 32 11 47-43-25-43 25 11-47-36-32 48-5z"/><path d="M52 98 L6 84M148 98 L194 84"/></g>',
 heart:c=>'<g fill="none" stroke="'+c+'" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path d="M100 168C60 140 36 112 36 84a32 32 0 0 1 64-6 32 32 0 0 1 64 6c0 28-24 56-64 84z"/><path d="M38 90 L6 80M162 90 L194 80"/></g>',
 shades:c=>'<g stroke-linecap="round"><path d="M38 70h124l-8 46a40 40 0 0 1-40 34H86a40 40 0 0 1-40-34z" fill="#0E2A57" fill-opacity=".86" stroke="'+c+'" stroke-width="8" stroke-linejoin="round"/><path d="M70 86q14-10 30-6" stroke="#fff" stroke-width="6" fill="none" opacity=".6"/><path d="M40 80 L6 72M160 80 L194 72" stroke="'+c+'" stroke-width="8"/></g>'};
const RB='<defs><linearGradient id="rbw" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#EE6F4E"/><stop offset=".25" stop-color="#F2B62E"/><stop offset=".5" stop-color="#2FA36B"/><stop offset=".75" stop-color="#3D9BE0"/><stop offset="1" stop-color="#E0577F"/></linearGradient></defs>';
let dShape='round',dCol='#0E2A57';
function dress(pop,src){const s=$('[data-specs]');if(!s)return;const c=dCol==='rainbow'?'url(#rbw)':dCol;s.innerHTML=(dCol==='rainbow'?RB:'')+FR[dShape](c);if(pop){s.classList.remove('pop');void s.offsetWidth;s.classList.add('pop');if(src&&dShape!=='none')burst(src)}}
$$('[data-frame]').forEach(b=>b.addEventListener('click',()=>{$$('[data-frame]').forEach(x=>x.classList.toggle('on',x===b));dShape=b.dataset.frame;dress(true,b)}));
$$('[data-col]').forEach(b=>b.addEventListener('click',()=>{$$('[data-col]').forEach(x=>x.classList.toggle('on',x===b));dCol=b.dataset.col;if(dShape==='none'){dShape='round';$$('[data-frame]').forEach(x=>x.classList.toggle('on',x.dataset.frame==='round'))}dress(true,b)}));
dress(false);

/* kids: Find Iris shell game */
const sh=$('[data-shell]');
if(sh){const cups=$$('[data-cup]',sh),iris=$('[data-iris]',sh),msg=$('[data-msg]',sh),stars=$('[data-stars]',sh),rd=$('[data-round]',sh),start=$('[data-start]',sh);
 let pos=[0,1,2],hide=0,round=1,score=0,busy=false,ready=false;
 const X=i=>(i*33.333+16.666)+'%';
 const place=(dur)=>cups.forEach((c,k)=>{c.style.transitionDuration=dur+'ms';c.style.left=X(pos[k])});
 const drawStars=()=>{stars.innerHTML=Array.from({length:5},(_,i)=>'<i class="'+(i<score?'':'off')+'"></i>').join('')};
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 const lift=(k,up)=>cups[k].classList.toggle('up',up);
 place(0);drawStars();
 async function play(){if(busy)return;busy=true;ready=false;start.hidden=true;cups.forEach(c=>c.classList.remove('right','wrong'));
  hide=Math.floor(Math.random()*3);iris.style.transitionDuration='0ms';iris.style.left=X(pos[hide]);iris.classList.add('show');
  msg.textContent='There she is! Watch closely...';lift(hide,true);await wait(900);lift(hide,false);await wait(450);iris.classList.remove('show');
  const swaps=3+round*2, speed=Math.max(170,520-round*60);
  for(let n=0;n<swaps;n++){let a=Math.floor(Math.random()*3),b=(a+1+Math.floor(Math.random()*2))%3;
   const ka=pos.indexOf(a),kb=pos.indexOf(b);pos[ka]=b;pos[kb]=a;cups[ka].classList.add('hop');cups[kb].classList.add('dip');place(speed);await wait(speed+40);cups[ka].classList.remove('hop');cups[kb].classList.remove('dip');}
  msg.textContent='Where is Iris? Tap a pair of glasses.';ready=true;busy=false}
 cups.forEach((c,k)=>c.addEventListener('click',async()=>{if(!ready)return;ready=false;busy=true;
  iris.style.left=X(pos[hide]);iris.classList.add('show');lift(k,true);if(k!==hide)lift(hide,true);
  if(k===hide){c.classList.add('right');score=Math.min(5,score+1);drawStars();burst(c);msg.textContent=score>=5?'Amazing! You found Iris five times. You have super tracking eyes!':['Yes! Great eyes!','Brilliant! Faster now...','Wow, you are good at this!','One more star to go!'][score-1];
   if(score>=5){round=1;score=0;await wait(1800);drawStars()}else round++}
  else{c.classList.add('wrong');msg.textContent='Oops, she was over here! Try again.';round=Math.max(1,round-1)}
  rd.textContent=round;await wait(1200);cups.forEach((cc,i)=>lift(i,false));await wait(300);iris.classList.remove('show');busy=false;start.hidden=false;start.textContent='Next round'}));
 start.addEventListener('click',play);
}

/* confetti */
function burst(el){if(reduce)return;const r=el.getBoundingClientRect();const cx=r.left+r.width/2,cy=r.top+r.height/2;const C=['#EE6F4E','#F2B62E','#2FA36B','#3D9BE0','#9B6BE0','#E0577F'];
  for(let i=0;i<22;i++){const s=document.createElement('i');s.className='confetti';const a=Math.random()*Math.PI*2,d=60+Math.random()*90;s.style.left=cx+'px';s.style.top=cy+'px';s.style.background=C[i%6];s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',(Math.sin(a)*d-40)+'px');s.style.setProperty('--r',(Math.random()*720-360)+'deg');document.body.appendChild(s);setTimeout(()=>s.remove(),1100)}}
$$('[data-confetti]').forEach(b=>{b.addEventListener('pointerenter',()=>burst(b));b.addEventListener('click',()=>burst(b))});
})();

/* ===== shared form helpers: names, phone with country (default Nigeria) ===== */
window.GVF=(()=>{
 const TITLES=['Mr','Mrs','Miss','Ms','Master','Dr','Prof','Chief','Pastor','Rev','Engr','Barr','Hon'];
 const C=[['NG','Nigeria','+234'],['GH','Ghana','+233'],['CM','Cameroon','+237'],['BJ','Benin','+229'],['TG','Togo','+228'],['KE','Kenya','+254'],['ZA','South Africa','+27'],['GB','United Kingdom','+44'],['IE','Ireland','+353'],['US','United States or Canada','+1'],['DE','Germany','+49'],['FR','France','+33'],['AE','United Arab Emirates','+971'],['SA','Saudi Arabia','+966'],['IN','India','+91'],['CN','China','+86']];
 const esc=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
 const nameHTML=(id,v={},opts={})=>`<div class="nm-grid">
  <div class="bk-f nm-t"><label for="${id}t">Title</label><select id="${id}t" data-k="title"><option value="">Select</option>${TITLES.map(t=>`<option${t===v.title?' selected':''}>${t}</option>`).join('')}</select></div>
  <div class="bk-f"><label for="${id}f">First name</label><input id="${id}f" data-k="first" value="${esc(v.first)}" autocomplete="${opts.ac===false?'off':'given-name'}" autocapitalize="words"><span class="msg"></span></div>
  <div class="bk-f"><label for="${id}m">Middle name <span class="opt">optional</span></label><input id="${id}m" data-k="middle" value="${esc(v.middle)}" autocomplete="${opts.ac===false?'off':'additional-name'}" autocapitalize="words"></div>
  <div class="bk-f"><label for="${id}l">Last name</label><input id="${id}l" data-k="last" value="${esc(v.last)}" autocomplete="${opts.ac===false?'off':'family-name'}" autocapitalize="words"><span class="msg"></span></div></div>`;
 const phoneHTML=(id,label,opt=true)=>`<div class="bk-f ph-f"><label for="${id}">${label}${opt?' <span class="opt">optional</span>':''}</label><div class="ph-row"><select id="${id}c" aria-label="Country code">${C.map(c=>`<option value="${c[2]}"${c[0]==='NG'?' selected':''}>${c[0]} ${c[2]}</option>`).join('')}</select><input id="${id}" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="0803 000 0000"></div><span class="msg"></span></div>`;
 const tidy=s=>s.trim().replace(/\s+/g,' ').replace(/(^|[\s'-])([a-z])/g,(m,a,b)=>a+b.toUpperCase());
 const fullName=v=>[v.title,tidy(v.first||''),tidy(v.middle||''),tidy(v.last||'')].filter(Boolean).join(' ');
 // returns {ok, value, error}
 function phone(code,raw){const d=String(raw||'').replace(/[^\d+]/g,'');if(!d)return{ok:true,value:''};
  let n=d.replace(/^\+/,'');if(n.startsWith(code.slice(1)))n=n.slice(code.length-1);
  if(code==='+234'){n=n.replace(/^0/,'');if(!/^[789]\d{9}$/.test(n))return{ok:false,error:'Enter a valid Nigerian number, for example 0803 000 0000.'};return{ok:true,value:'+234 '+n.slice(0,3)+' '+n.slice(3,6)+' '+n.slice(6)}}
  n=n.replace(/^0/,'');if(n.length<6||n.length>13)return{ok:false,error:'Check the phone number.'};return{ok:true,value:code+' '+n}}
 const lagosNow=()=>{try{return new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Lagos'}))}catch(e){return new Date()}};
 function dateCheck(v){if(!v)return{ok:true,msg:'Open Monday to Saturday.'};const d=new Date(v+'T12:00:00'),now=lagosNow(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  if(d<today)return{ok:false,msg:'Please choose today or a later date.'};if(d.getDay()===0)return{ok:false,msg:'We are closed on Sundays. Please choose another day.'};
  if(+d===+today){const close=d.getDay()===6?14:18;if(now.getHours()+now.getMinutes()/60>=close-0.5)return{ok:false,msg:'We are closing soon today. Please choose another day.'}}
  if(d.getDay()===6)return{ok:true,msg:'Saturday hours are 8am to 2pm.'};return{ok:true,msg:'Open 8am to 6pm.'}}
 return{nameHTML,phoneHTML,fullName,phone,dateCheck,TITLES};
})();
/* ===== smart booking panel (multi-patient) ===== */
(function(){
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const WA='2348155881290', TEL='0803 507 9789', MAX=6;
const SERVICES=['Comprehensive eye examination','Eye test and glasses','Contact lenses','Child eye examination','Blurry vision at a distance','Blurry vision up close','Itchy eyes','Red eyes','Glaucoma screening','Dry or tired eyes','Squint','Low vision support',"Driver's or pre-employment test",'Not sure, please advise','Other'];
const MORE=['Glaucoma screening','Dry or tired eyes','Squint','Low vision support',"Driver's or pre-employment test"];
const REL=['Myself','My child','Spouse','Parent','Relative','Friend','Other'];
const HMOS=['AXA Mansard','Leadway Health','Total Health Trust','Avon Healthcare','Health Partners','NEM Health','LAPO','Medical Partners','Hygeia','Philips','Bastion Health','Hadiel Health','Crown Jewel','Healthspring'];
const ic=id=>'<svg><use href="#'+id+'"/></svg>';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const wrap=document.createElement('div'); wrap.className='bk'; wrap.setAttribute('role','dialog'); wrap.setAttribute('aria-modal','true'); wrap.setAttribute('aria-labelledby','bk-title');
wrap.innerHTML=`<div class="bk-card">
 <div class="bk-top"><div><p class="eyebrow">Graceview Eye Clinic</p><h2 id="bk-title">Book a visit</h2><p>Share a few details and we will confirm your appointment.</p></div><button class="bk-x" type="button" aria-label="Close" data-bk-close>${ic('i-x')}</button></div>
 <div class="bk-tabs" role="tablist"><button type="button" class="on" data-tab="form" role="tab">${ic('i-chat')}Book</button><a class="bk-tab-call" href="tel:+2348035079789" aria-label="Call 0803 507 9789">${ic('i-phone')}Call us</a></div>
 <div class="bk-pane" data-pane="form">
  <div class="bk-sec"><div class="bk-sec-h"><span class="lbl">Who is the appointment for?</span><span class="bk-count" data-count></span></div>
   <div class="pts" data-pts></div>
   <button type="button" class="add-pt" data-add>${ic('i-plus-ic')}Add another person</button>
   <div class="bk-f bk-you" data-f="phone">${GVF.phoneHTML('bk-phone','Your phone number')}<span class="bk-hint">So we can confirm the appointment with you.</span></div>
  </div>
  <div class="bk-grid" style="margin-top:18px">
   <div class="bk-f full"><label for="bk-mode">Type of visit</label><select id="bk-mode" data-seg="mode"><option value="Clinic visit">At the clinic</option><option value="Home visit">Home visit</option><option value="Online consultation">WhatsApp or video call</option></select><span class="bk-hint" data-mode-hint></span></div>
   <div class="bk-f full" data-f="area" hidden><label for="bk-area">Home address or area</label><input id="bk-area" placeholder="Street and area in Calabar"><span class="msg"></span></div>
   <div class="bk-f full" data-f="clinic"><label for="bk-clinic">Preferred clinic</label><select id="bk-clinic" data-seg="clinic"><option value="Either clinic">Either clinic</option><option value="Etta Agbor Clinic">Etta Agbor Clinic</option><option value="MCC Clinic">MCC Clinic</option></select></div>
   <div class="bk-f" data-f="date"><label for="bk-date">Preferred date</label><input id="bk-date" type="date" min="${iso(new Date())}"><span class="bk-hint" data-date-hint>Open Monday to Saturday.</span></div>
   <div class="bk-f"><label for="bk-time">Preferred time</label><select id="bk-time" data-seg="time"><option value="Morning">Morning</option><option value="Afternoon">Afternoon</option><option value="Any time">Any time</option></select></div>
   <details class="bk-opt full" data-opt><summary>Add more details <span class="opt">(optional: HMO, notes)</span></summary><div class="bk-grid">
   <div class="bk-f"><label for="bk-hmoyn">Using an HMO?</label><select id="bk-hmoyn" data-seg="hmo"><option value="No">No</option><option value="Yes">Yes</option></select></div>
   <div class="bk-f" data-f="hmoname" hidden><label for="bk-hmo">HMO name</label><input id="bk-hmo" list="bk-hmos" placeholder="Start typing"><datalist id="bk-hmos">${HMOS.map(h=>'<option value="'+h+'">').join('')}</datalist></div>
   <div class="bk-f full"><label for="bk-note">Anything we should know? <span class="opt">(optional)</span></label><textarea id="bk-note" placeholder="Symptoms, current glasses, or questions for the doctor"></textarea></div>
   </div></details>
  </div>
  <details class="bk-prevd"><summary class="bk-prev-l">Preview your message</summary><div class="bk-prev" data-prev aria-live="polite"></div></details>
  <div class="bk-actions" style="margin-top:18px"><span class="bk-small">Opens WhatsApp. Review, then send.</span><a class="btn" data-bk-send href="#" target="_blank" rel="noopener">${ic('i-chat')}Send request on WhatsApp</a></div>
 </div>
</div>
</div>`;
document.body.appendChild(wrap);
const st={mode:'Clinic visit',clinic:'Either clinic',time:'Morning',hmo:'No'};
let pts=[];let uid=0;
const blank=(rel)=>({id:++uid,title:'',first:'',middle:'',last:'',name:'',rel:rel||(pts.length?'My child':'Myself'),relOther:'',age:'',svcs:[],svcOther:''});
const isChild=p=>p.rel==='My child';
function renderPts(focusId){
 const box=$('[data-pts]',wrap);
 box.innerHTML=pts.map((p,i)=>`<div class="pt" data-id="${p.id}">
  <div class="pt-h"><span class="pt-n">${i+1}</span><b>${pts.length>1?'Person '+(i+1):'Patient'}</b>${pts.length>1?`<button type="button" class="pt-rm" data-rm="${p.id}" aria-label="Remove person ${i+1}">${ic('i-x')}Remove</button>`:''}</div>
  <div class="bk-grid">
   <div class="bk-f full">${GVF.nameHTML('pn'+p.id,p,{ac:!i})}</div>
   <div class="bk-f"><label for="pr${p.id}">Relationship to you</label><select id="pr${p.id}" data-k="rel">${REL.map(r=>`<option${r===p.rel?' selected':''}>${r}</option>`).join('')}</select></div>
   ${p.rel==='Other'?`<div class="bk-f"><label for="po${p.id}">Please specify</label><input id="po${p.id}" data-k="relOther" value="${esc(p.relOther)}" placeholder="For example, colleague"></div>`:''}
   <div class="bk-f"><label for="pa${p.id}">Age ${isChild(p)?'':'<span class="opt">(optional)</span>'}</label><div class="age-row"><input id="pa${p.id}" data-k="age" value="${esc(p.age)}" inputmode="numeric" maxlength="3" placeholder="${isChild(p)?'e.g. 6':'Age'}"><select data-k="ageUnit" aria-label="Age unit"><option${p.ageUnit!=='months'?' selected':''} value="years">years</option><option${p.ageUnit==='months'?' selected':''} value="months">months</option></select></div><span class="msg"></span></div>
   <div class="bk-f full" data-reasons><span class="lbl">Reason for visit <span class="opt">(select all that apply)</span></span><details class="rs-dd" data-rs="${p.id}"${p.rsOpen?' open':''}><summary>${p.svcs.length?esc(p.svcs.join(', ')):'<span class="rs-ph">Select one or more reasons</span>'}</summary><div class="chk">${SERVICES.filter(s=>p.more||!MORE.includes(s)||p.svcs.includes(s)).map(s=>`<button type="button" class="${p.svcs.includes(s)?'on':''}" data-svc="${esc(s)}" aria-pressed="${p.svcs.includes(s)}">${s}</button>`).join('')}${p.more||MORE.every(m=>p.svcs.includes(m))?'':`<button type="button" class="chk-more" data-more="${p.id}">More reasons</button>`}</div></details>
    ${p.svcs.includes('Other')?`<input data-k="svcOther" value="${esc(p.svcOther)}" placeholder="Describe the reason for the visit" style="margin-top:8px">`:''}<span class="msg"></span></div>
  </div></div>`).join('');
 $('[data-count]',wrap).textContent=pts.length>1?pts.length+' people':'';
 $('[data-add]',wrap).hidden=pts.length>=MAX;
 if(focusId){const el=$('#pn'+focusId+'f');el&&el.focus()}
 sync();
}
$('[data-pts]',wrap).addEventListener('click',e=>{const b=e.target.closest('[data-more]');if(!b)return;const p=pts.find(x=>x.id===+b.dataset.more);if(p){p.more=true;renderPts();const c=$('.pt[data-id="'+p.id+'"] .chk button:not(.on)',wrap);c&&c.focus()}});
$('[data-pts]',wrap).addEventListener('input',e=>{const el=e.target;const id=+el.closest('.pt').dataset.id;const p=pts.find(x=>x.id===id);if(el.dataset.k==='age')el.value=el.value.replace(/\D/g,'');p[el.dataset.k]=el.value;p.name=GVF.fullName(p);el.closest('.bk-f').classList.remove('err');const m=el.closest('.bk-f').querySelector('.msg');if(m)m.textContent='';
 if(el.dataset.k==='title'){sync();return}if(el.dataset.k==='ageUnit'){sync();return}if(el.dataset.k==='rel'){if(p.rel==='My child'&&!p.svcs.length)p.svcs=['Child eye examination'];renderPts();if(p.rel==='Other'){const o=$('#po'+p.id);o&&o.focus()}return}
 sync()});
$('[data-pts]',wrap).addEventListener('change',e=>{if(e.target.matches('select[data-k=title],select[data-k=ageUnit]'))e.target.dispatchEvent(new Event('input',{bubbles:true}))});
$('[data-pts]',wrap).addEventListener('click',e=>{const r=e.target.closest('[data-rm]');if(r){pts=pts.filter(p=>p.id!==+r.dataset.rm);renderPts();return}
 const c=e.target.closest('[data-svc]');if(!c)return;const p=pts.find(x=>x.id===+c.closest('.pt').dataset.id);const v=c.dataset.svc;
 p.svcs=p.svcs.includes(v)?p.svcs.filter(x=>x!==v):p.svcs.concat(v);
 if(v==='Not sure, please advise'&&p.svcs.includes(v))p.svcs=[v]; else if(v!=='Not sure, please advise')p.svcs=p.svcs.filter(x=>x!=='Not sure, please advise');
 const f=c.closest('.bk-f');f.classList.remove('err');p.rsOpen=true;renderPts();if(v!=='Other'||!p.svcs.includes('Other')){const again=$('.pt[data-id="'+p.id+'"] [data-svc="'+CSS.escape(v)+'"]',wrap);again&&again.focus()}
 if(v==='Other'&&p.svcs.includes('Other')){const el=$('.pt[data-id="'+p.id+'"] [data-k=svcOther]',wrap);el&&el.focus()}});
$('[data-pts]',wrap).addEventListener('toggle',e=>{const d=e.target;if(!d.matches||!d.matches('.rs-dd'))return;const p=pts.find(x=>x.id===+d.dataset.rs);if(p)p.rsOpen=d.open},true);
$('[data-add]',wrap).addEventListener('click',()=>{const p=blank('My child');p.svcs=['Child eye examination'];pts.push(p);renderPts(p.id)});
$$('[data-seg]',wrap).forEach(g=>g.addEventListener('change',()=>{st[g.dataset.seg]=g.value;sync()}));
$$('[data-tab]',wrap).forEach(t=>t.addEventListener('click',()=>{$$('[data-tab]',wrap).forEach(x=>x.classList.toggle('on',x===t));$$('[data-pane]',wrap).forEach(p=>p.hidden=p.dataset.pane!==t.dataset.tab)}));
const fmtDate=v=>{if(!v)return'';const d=new Date(v+'T12:00:00');return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
const relTxt=p=>p.rel==='Other'?(p.relOther.trim()?p.relOther.trim():''):({'Myself':'','My child':'my child','Spouse':'my spouse','Parent':'my parent','Relative':'a relative','Friend':'a friend'}[p.rel]||'');
const reasons=p=>{const a=p.svcs.filter(s=>s!=='Other');if(p.svcs.includes('Other'))a.push(p.svcOther.trim()||'other');return a.length?a.join(', '):'[reason for visit]'};
function line(p){const bits=[relTxt(p),p.age?('aged '+p.age+' '+(p.ageUnit==='months'?(p.age==='1'?'month':'months'):(p.age==='1'?'year':'years'))):''].filter(Boolean).join(', ');return (p.name||'[name]')+(bits?' ('+bits+')':'')+': '+reasons(p)}
function message(){
 const date=$('#bk-date').value, hmo=$('#bk-hmo').value.trim(), phone=(GVF.phone($('#bk-phonec').value,$('#bk-phone').value).value||$('#bk-phone').value.trim()), note=$('#bk-note').value.trim();
 const many=pts.length>1;
 const L=['Hello Graceview Eye Clinic, I would like to book '+(many?'appointments for '+pts.length+' people.':'an appointment.'),''];
 if(many){pts.forEach((p,i)=>L.push((i+1)+'. '+line(p)));L.push('')}
 else{const p=pts[0];const bits=[relTxt(p),p.age?('aged '+p.age+' '+(p.ageUnit==='months'?(p.age==='1'?'month':'months'):(p.age==='1'?'year':'years'))):''].filter(Boolean).join(', ');L.push('Patient: '+(p.name||'[name]')+(bits?' ('+bits+')':''));L.push('Reason for visit: '+reasons(p))}
 L.push('Type of visit: '+(st.mode==='Clinic visit'?'At the clinic':st.mode));
 if(st.mode==='Clinic visit')L.push('Clinic: '+st.clinic);
 if(st.mode==='Home visit'){const a=$('#bk-area').value.trim();L.push('Address: '+(a||'[address]'))}
 L.push('Preferred date: '+(date?fmtDate(date):'Flexible')+', '+st.time.toLowerCase());
 if(st.hmo==='Yes')L.push('HMO: '+(hmo||'Yes'));
 if(phone)L.push('Phone: '+phone);
 if(note)L.push('Note: '+note);
 return L.join('\n');
}
function sync(){
 $('[data-f="hmoname"]',wrap).hidden=st.hmo!=='Yes';
 $('[data-f="clinic"]',wrap).hidden=st.mode!=='Clinic visit'; $('[data-f="area"]',wrap).hidden=st.mode!=='Home visit';
 $('[data-mode-hint]',wrap).textContent=st.mode==='Home visit'?'Home visits carry a slightly higher fee than clinic visits.':st.mode==='Online consultation'?'Ideal if you live outside Calabar or would like advice before visiting.':'';
 const d=$('#bk-date').value,h=$('[data-date-hint]',wrap);
 const dc=GVF.dateCheck(d);h.textContent=dc.msg;h.classList.toggle('warn',!dc.ok);
 const m=message();$('[data-prev]',wrap).textContent=m;$('[data-bk-send]',wrap).href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);
}
$$('#bk-date,#bk-hmo,#bk-phone,#bk-phonec,#bk-note,#bk-area',wrap).forEach(el=>{el.addEventListener('input',sync);el.addEventListener('change',sync)});
$('[data-bk-send]',wrap).addEventListener('click',e=>{
 let ok=true,first=null;
 pts.forEach(p=>{const box=$('.pt[data-id="'+p.id+'"]',wrap);const chk=[['first',(p.first||'').trim(),'Enter a first name.'],['last',(p.last||'').trim(),'Enter a last name.']];if(isChild(p)){chk.push(['age',p.age.trim(),"Enter the child's age."]);if(p.age&&p.ageUnit!=='months'&&+p.age>17){ok=false;const el=$('[data-k=age]',box);const f=el.closest('.bk-f');f.classList.add('err');f.querySelector('.msg').textContent='For adults, choose a different relationship.';first=first||el}}else if(p.age&&(+p.age>120)){ok=false;const el=$('[data-k=age]',box);const f=el.closest('.bk-f');f.classList.add('err');f.querySelector('.msg').textContent='Check the age.';first=first||el}
  chk.forEach(([k,v,msg])=>{if(!v){ok=false;const el=$('[data-k="'+k+'"]',box);const f=el.closest('.bk-f');f.classList.add('err');const m=f.querySelector('.msg');if(m)m.textContent=msg;first=first||el}});
  if(!p.svcs.length||(p.svcs.includes('Other')&&!p.svcOther.trim()&&p.svcs.length===1)){ok=false;const f=$('[data-reasons]',box);f.classList.add('err');f.querySelector('.msg').textContent=p.svcs.length?'Describe the reason for the visit.':'Select at least one reason.';(f.querySelector('.rs-dd')&&(f.querySelector('.rs-dd').open=true),first=first||f.querySelector('summary')||f.querySelector('button'))}});
 if(st.mode==='Home visit'&&!$('#bk-area').value.trim()){ok=false;const f=$('[data-f="area"]',wrap);f.classList.add('err');f.querySelector('.msg').textContent='Enter the address for the home visit.';first=first||$('#bk-area')}
 const d=$('#bk-date').value;if(!GVF.dateCheck(d).ok){ok=false;first=first||$('#bk-date')}
 const ph=GVF.phone($('#bk-phonec').value,$('#bk-phone').value);const pf=$('[data-f="phone"] .ph-f',wrap);if(!ph.ok){ok=false;pf.classList.add('err');pf.querySelector('.msg').textContent=ph.error;first=first||$('#bk-phone')}else{pf.classList.remove('err');pf.querySelector('.msg').textContent=''}
 if(!ok){e.preventDefault();first&&first.focus()}
});

let last=null;
function open(preset){last=document.activeElement;$$('[data-tab]',wrap)[0].click();
 if(!pts.length)pts=[blank('Myself')];
 if(preset==='child'&&pts.length===1&&!pts[0].first){pts[0].rel='My child';pts[0].svcs=['Child eye examination']}
 if(preset==='doctor-mela'&&!$('#bk-note').value){$('#bk-note').value='I would like to see Dr Chimela Njoku.';const o=$('[data-opt]',wrap);if(o)o.open=true}
 renderPts();wrap.classList.add('open');document.body.style.overflow='hidden';setTimeout(()=>{const el=$('#pn'+pts[0].id+'f');el&&el.focus()},250)}
function close(){wrap.classList.remove('open');document.body.style.overflow='';last&&last.focus&&last.focus()}
wrap.addEventListener('click',e=>{if(e.target===wrap||e.target.closest('[data-bk-close]'))close()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&wrap.classList.contains('open'))close()});
const BOOK=['book','child','doctor-mela'];
document.addEventListener('click',e=>{const a=e.target.closest('[data-wa]');if(!a||wrap.contains(a))return;if(BOOK.includes(a.dataset.wa)){e.preventDefault();e.stopPropagation();const m=document.getElementById('mnav');m&&m.classList.remove('open');open(a.dataset.wa)}},true);
function unhook(){$$('[data-wa]').forEach(a=>{if(BOOK.includes(a.dataset.wa)&&!wrap.contains(a)){a.setAttribute('href','#book');a.removeAttribute('target');a.removeAttribute('rel');a.setAttribute('role','button');a.setAttribute('aria-haspopup','dialog')}})}
unhook();setTimeout(unhook,0);
window.GVBook=open;
})();

/* in-page links: scroll with JS so they work inside any frame */
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;const h=a.getAttribute('href');if(h==='#'||h==='#book'||a.hasAttribute('data-wa'))return;
 if(h==='#top'){e.preventDefault();scrollTo({top:0,behavior:'smooth'});return}
 const t=document.getElementById(h.slice(1));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth',block:'start'})}});

/* hero floating cards rotate every 5 seconds */
(()=>{const SETS={a:[['i-glasses','Child eye care','Gentle exams from one month'],['i-eye','Glaucoma care','Screening and long-term management'],['i-glasses','Frames and lenses','Designer and standard frames on site'],['i-shield','Modern diagnostics','Examinations with up-to-date equipment']],
 b:[['i-chat','Prefer WhatsApp?','We usually reply within the hour'],['i-card','HMOs accepted','Bring your HMO card and a valid ID'],['i-pin','Two clinics in Calabar','Etta Agbor Road and MCC Road'],['i-home','Home and online visits','For patients who cannot travel']]};
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 document.querySelectorAll('[data-hf]').forEach((card,ci)=>{const list=SETS[card.dataset.hf];if(!list||reduce)return;let i=0;const use=card.querySelector('use'),t=card.querySelector('.hf-t');
  setTimeout(()=>setInterval(()=>{if(document.hidden)return;i=(i+1)%list.length;const [ic,b,s]=list[i];
   const swap=()=>{use.setAttribute('href','#'+ic);t.innerHTML='<b>'+b+'</b>'+s;card.classList.remove('hf-out')};
   if(reduce)return swap();card.classList.add('hf-out');setTimeout(swap,350)},5000),ci*2500)})})();

/* contact form: topic-aware, WhatsApp / email / call */
(()=>{const f=document.querySelector('[data-ct-form]');if(!f)return;
 const nmBox=f.querySelector('[data-gvf-name]'),phBox=f.querySelector('[data-gvf-phone]');
 if(nmBox)nmBox.outerHTML=GVF.nameHTML('ctn',{});if(phBox)phBox.outerHTML=GVF.phoneHTML('ct-phone','Phone number');
 const L={book:'I would like to book an appointment.',child:'I would like to book an eye examination for my child.',doctor:'I would like to book an appointment with Dr Chimela Njoku.',hmo:'I would like to ask about using my HMO.',optical:'I would like to ask about glasses and lenses.',screening:'I would like to arrange an eye screening for our organisation.',enquiry:'I have an enquiry.'};
 const S={book:'Appointment request',child:'Child eye examination',doctor:'Appointment with Dr Njoku',hmo:'HMO enquiry',optical:'Glasses and lenses',screening:'Eye screening request',enquiry:'Enquiry'};
 const q=s=>f.querySelector(s),val=s=>((q(s)||{}).value||'').trim();
 const date=q('#ct-date');if(date){const n=new Date();date.min=new Date(n.getTime()-n.getTimezoneOffset()*6e4).toISOString().slice(0,10)}
 const topic=()=>(f.querySelector('input[name=topic]:checked')||{}).value||'enquiry';
 const via=()=>(f.querySelector('input[name=via]:checked')||{}).value||'wa';
 const fmtDate=v=>{if(!v)return'';const d=new Date(v+'T12:00');return d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})};
 const name=()=>GVF.fullName({title:val('#ctnt'),first:val('#ctnf'),middle:val('#ctnm'),last:val('#ctnl')});
 const phone=()=>GVF.phone(val('#ct-phonec'),val('#ct-phone'));
 function build(){const tp=topic(),n=name()||'[your name]',lines=['Hello Graceview, my name is '+n+'. '+L[tp]],det=[];
  if(['book','child','doctor'].includes(tp)){det.push('Clinic: '+(tp==='doctor'?'Etta Agbor Clinic':val('#ct-clinic')));if(val('#ct-date'))det.push('Preferred date: '+fmtDate(val('#ct-date')));det.push('Time: '+val('#ct-time'));if(tp==='child')det.push("Child's age: "+val('#ct-age'))}
  if(tp==='hmo'&&val('#ct-hmo'))det.push('HMO: '+val('#ct-hmo'));
  if(tp==='optical')det.push('Interested in: '+val('#ct-opt'));
  if(tp==='screening'){if(val('#ct-org'))det.push('Organisation: '+val('#ct-org'));if(val('#ct-people'))det.push('Number of people: '+val('#ct-people'))}
  if(det.length)lines.push(det.join('\n'));if(val('#ct-msg'))lines.push(val('#ct-msg'));const p=phone();if(p.ok&&p.value)lines.push('My phone number is '+p.value+'.');return lines.join('\n\n')}
 const setErr=(el,msg)=>{const fld=el.closest('.bk-f')||el.parentElement;fld.classList.toggle('err',!!msg);const m=fld.querySelector('.msg');if(m)m.textContent=msg||''};
 function sync(){const tp=topic(),v=via();
  f.querySelectorAll('[data-show]').forEach(el=>{el.hidden=!el.dataset.show.split(' ').includes(tp)});
  const dc=GVF.dateCheck(val('#ct-date'));const w=f.querySelector('[data-ct-sunday]');w.textContent=dc.ok?'':dc.msg;w.hidden=dc.ok||!['book','child','doctor'].includes(tp);
  f.querySelector('[data-ct-preview]').textContent=build();
  f.querySelector('.ct-preview').hidden=v==='call';
  const go=f.querySelector('[data-ct-go]'),hint=f.querySelector('[data-ct-hint]');
  go.querySelector('use').setAttribute('href',v==='mail'?'#i-mail':v==='call'?'#i-phone':'#i-chat');
  go.querySelector('span').textContent=v==='mail'?'Send by email':v==='call'?'Call 0803 507 9789':'Send on WhatsApp';
  hint.textContent=v==='mail'?'Opens your email app.':v==='call'?'Opens your phone app.':'Opens WhatsApp. Review, then send.';hint.hidden=false}
 try{const qs=new URLSearchParams(location.search),tp=qs.get('topic'),ab=qs.get('about');if(tp){const r=f.querySelector('input[name=topic][value="'+tp+'"]');if(r)r.checked=true}if(ab&&q('#ct-msg')){q('#ct-msg').value='I would like to know more about '+ab.toLowerCase()+'.'}}catch(e){}
 f.addEventListener('input',e=>{const el=e.target;if(el.id==='ct-people')el.value=el.value.replace(/\D/g,'');if(el.closest('.bk-f'))setErr(el,'');sync()});f.addEventListener('change',sync);sync();
 f.addEventListener('submit',e=>{e.preventDefault();const v=via(),err=f.querySelector('[data-ct-err]');
  if(v==='call'){err.hidden=true;location.href='tel:+2348035079789';return}
  let first=null;
  if(!val('#ctnf')){setErr(q('#ctnf'),'Enter your first name.');first=first||q('#ctnf')}
  if(!val('#ctnl')){setErr(q('#ctnl'),'Enter your last name.');first=first||q('#ctnl')}
  const p=phone();if(!p.ok){setErr(q('#ct-phone'),p.error);first=first||q('#ct-phone')}
  const tp=topic();if(['book','child','doctor'].includes(tp)&&!GVF.dateCheck(val('#ct-date')).ok)first=first||q('#ct-date');
  if(tp==='screening'&&!val('#ct-org')){setErr(q('#ct-org'),'Enter the organisation name.');first=first||q('#ct-org')}
  if(first){err.hidden=false;first.focus();return}err.hidden=true;const msg=build();
  if(v==='mail'){location.href='mailto:gracevieweyeclinic@gmail.com?subject='+encodeURIComponent(S[tp]+' from '+name())+'&body='+encodeURIComponent(msg);return}
  const u='https://wa.me/2348155881290?text='+encodeURIComponent(msg);const w=window.open(u,'_blank');if(w){try{w.opener=null}catch(e){}}else location.href=u})})();


/* banner emblem: tilt toward pointer, tags jump to content */
(()=>{const art=document.querySelector('.ph-art');if(!art)return;const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const core=art.querySelector('.pa-core'),r2=art.querySelector('.r2');
 if(!red)addEventListener('pointermove',e=>{const r=art.getBoundingClientRect();if(r.bottom<0)return;const dx=(e.clientX-(r.left+r.width/2))/innerWidth,dy=(e.clientY-(r.top+r.height/2))/innerHeight;core.style.transform='translate('+(dx*18).toFixed(1)+'px,'+(dy*18).toFixed(1)+'px) rotate('+(dx*10).toFixed(1)+'deg)';r2.style.transform='translate('+(dx*8).toFixed(1)+'px,'+(dy*8).toFixed(1)+'px)'},{passive:true});
 art.querySelectorAll('[data-go]').forEach(a=>{const g=a.dataset.go;if(/\.html/.test(g)){a.href=g;return}
  a.addEventListener('click',e=>{e.preventDefault();let t=null;const main=document.querySelector('main');const secs=[...main.children].filter(x=>!x.classList.contains('ph-head'));
   if(g==='next')t=secs[0];else if(g==='next2')t=secs[1]||secs[0];else t=document.querySelector(g);
   if(t){const y=t.getBoundingClientRect().top+scrollY-100;scrollTo({top:y,behavior:red?'auto':'smooth'})}})})})();

/* ===== motion system: page enter / leave + varied scroll reveals ===== */
(()=>{const red=matchMedia('(prefers-reduced-motion: reduce)').matches;if(red)return;const H=document.documentElement;
 H.classList.add('pg-in');setTimeout(()=>H.classList.remove('pg-in'),2200);
 addEventListener('pageshow',e=>{if(e.persisted)H.classList.remove('pg-out')});
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||a.target==='_blank')return;const h=a.getAttribute('href');if(!/^[\w-]+\.html(#.*)?$/.test(h))return;if(location.pathname.endsWith('/'+h))return;e.preventDefault();H.classList.add('pg-out');setTimeout(()=>{location.href=h},260)});
 const G=[['v-left','.ab-copy,.fd-bio-copy,.svc-side,.op-lens-copy,.fq-side,.ct-visit,.h-anchor .h-copy,.split>*:first-child,.h-svc-head>*:first-child,.dm-main'],
  ['v-right','.ab-panel,.fd-glance,.op-types,.h-hmo,.split>*:last-child,.h-svc-head>*:last-child,.dm-side'],
  ['v-pop','.sc,.op-card,.st-card,.tc3,.hmo-card,.fe-steps li,.why .card,.fb,.sv,.tm,.op-know .card,.fd-cards .card,.val,.ct-card,.sticker,.kcard,.fact,.bub,.ladder>div'],
  ['v-wipe','.tip-art:not(.tc3 .tip-art):not(.svc-side .tip-art),.h-media:not(.h-photo),.ph.has-img,.svc-side .tip-art'],
  ['v-fade','.fq-group .faq details,.tl>div,.h-hmo li,.faq details'],
  ['v-up','.head,.h-tm-head,.fe-head,.fe-bar,.op-head,.op-h,.svc-sec-head,.fq-head,.op-first,.st-share,.svc-help-in,.ct-form,.h-copy>*,.card,.cta,.dm,.kv,.note-card,.game']];
 const vh=innerHeight,seen=new Set();
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -10% 0px'});
 const run=()=>G.forEach(([v,s])=>document.querySelectorAll(s).forEach(el=>{if(seen.has(el)||el.closest('.car-track,.ph-head,.h-hero,.kz-hero,footer'))return;seen.add(el);const r=el.getBoundingClientRect();const early=r.top<vh*0.9;if(early&&!el.closest('main'))return;
   const i=el.parentElement?[...el.parentElement.children].indexOf(el):0;el.style.setProperty('--d',Math.min(i,6)*(v==='v-fade'?45:80)+'ms');el.classList.add('mv',v);if(early){requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('in')))}else io.observe(el)}));
 requestAnimationFrame(()=>requestAnimationFrame(run));setTimeout(run,600);
 setTimeout(()=>document.querySelectorAll('.mv:not(.in)').forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight)el.classList.add('in')}),1500);
})();

/* safety net: anything that has scrolled into or past view is always shown */
(()=>{let t=0;const chk=()=>{t=0;document.querySelectorAll('.mv:not(.in)').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight*0.98)el.classList.add('in')})};addEventListener('scroll',()=>{if(!t)t=setTimeout(chk,120)},{passive:true});addEventListener('resize',chk)})();
/* tips: tap to expand long text on small screens */
document.addEventListener('click',e=>{const b=e.target.closest('.tp-more');if(!b)return;const c=b.closest('.tc3');if(!c)return;const op=c.classList.toggle('open');b.textContent=op?'Read less':'Read more';b.setAttribute('aria-expanded',op)});
(()=>{const fit=()=>document.querySelectorAll('.tc3').forEach(c=>{const p=c.querySelector('.tp-body'),b=c.querySelector('.tp-more');if(!p||!b||c.classList.contains('open'))return;b.hidden=p.scrollHeight<=p.clientHeight+2});addEventListener('load',fit);addEventListener('resize',fit);setTimeout(fit,300)})();

/* growth timeline: draw when in view */
(()=>{const g=document.querySelector('[data-grow]');if(!g)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){g.classList.add('drawn');return}
 const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){g.classList.add('drawn');io.disconnect()}},{rootMargin:'0px 0px -15% 0px'});io.observe(g);setTimeout(()=>{if(g.getBoundingClientRect().top<innerHeight)g.classList.add('drawn')},800)})();

/* kids: flip fact cards */
document.querySelectorAll('[data-fx] .fx-card').forEach(c=>c.addEventListener('click',()=>{c.classList.toggle('flip');if(c.classList.contains('flip')&&typeof burst==='function')burst(c)}));

/* opening hours: highlight today, live status (Lagos time) */
(()=>{const w=document.querySelector('.oh-week');if(!w)return;
 let now;try{now=new Date(new Date().toLocaleString('en-US',{timeZone:'Africa/Lagos'}))}catch(e){now=new Date()}
 const d=now.getDay(),h=now.getHours()+now.getMinutes()/60;const t=w.querySelector('[data-dow="'+d+'"]');if(t)t.classList.add('oh-today');
 const close=d===0?0:d===6?14:18,open=d===0?0:8;const isOpen=h>=open&&h<close;
 document.querySelectorAll('.ohc-row[data-dows]').forEach(r=>{if(r.dataset.dows.split(',').map(Number).includes(d))r.classList.add('ohc-today')});
 document.querySelectorAll('[data-oh-now]').forEach(el=>{el.classList.add(isOpen?'is-open':'is-closed');
 el.querySelector('span').textContent=isOpen?'Open now, until '+(close===14?'2pm':'6pm'):'Closed now';});})();

/* Iris looks around on her own when nobody is moving the pointer */
(()=>{const bs=[...document.querySelectorAll('[data-buddy]')];if(!bs.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 let last=0;addEventListener('pointermove',()=>{last=Date.now()},{passive:true});
 const spots=[[0,0],[-14,-6],[14,-6],[-10,8],[12,8],[0,-12],[0,0],[16,2],[-16,2]];
 setInterval(()=>{if(Date.now()-last<2500||document.hidden)return;const [x,y]=spots[Math.floor(Math.random()*spots.length)];
  bs.forEach(b=>{const r=b.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const k=r.width/340;const ir=b.querySelector('.iris');if(ir)ir.style.transform='translate('+(x*k).toFixed(1)+'px,'+(y*k).toFixed(1)+'px)';const sp=b.querySelector('.specs');if(sp)sp.style.translate=(x*k*.8).toFixed(1)+'px '+(y*k*.8).toFixed(1)+'px'})},1400)})();

/* kids facts carousel */
(()=>{const w=document.querySelector('[data-fxcar]');if(!w)return;const t=w.querySelector('[data-fx]'),cards=[...t.children],dots=w.querySelector('[data-fxd]');
 const per=()=>Math.max(1,Math.round(t.clientWidth/cards[0].getBoundingClientRect().width));
 const pages=()=>Math.ceil(cards.length/per());
 const draw=()=>{const n=pages();dots.innerHTML=Array.from({length:n},(_,i)=>'<i data-i="'+i+'"></i>').join('');upd()};
 const step=()=>cards[1].getBoundingClientRect().left-cards[0].getBoundingClientRect().left;
 const upd=()=>{const i=Math.round(t.scrollLeft/(step()*per()));[...dots.children].forEach((d,j)=>d.classList.toggle('on',j===Math.min(i,pages()-1)))};
 const go=d=>{const max=t.scrollWidth-t.clientWidth;let x=t.scrollLeft+d*step()*per();if(x>max+4)x=0;if(x<-4)x=max;t.scrollTo({left:x,behavior:'smooth'})};
 w.querySelector('[data-fxn]').addEventListener('click',()=>go(1));w.querySelector('[data-fxp]').addEventListener('click',()=>go(-1));
 dots.addEventListener('click',e=>{const d=e.target.closest('i');if(d)t.scrollTo({left:+d.dataset.i*step()*per(),behavior:'smooth'})});
 t.addEventListener('scroll',()=>{clearTimeout(t._u);t._u=setTimeout(upd,80)},{passive:true});addEventListener('resize',draw);draw();
 let hold=false;w.addEventListener('pointerenter',()=>hold=true);w.addEventListener('pointerleave',()=>hold=false);t.addEventListener('click',()=>{hold=true;setTimeout(()=>hold=false,8000)});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{const r=w.getBoundingClientRect();if(hold||document.hidden||r.bottom<0||r.top>innerHeight)return;go(1)},6000)})();

/* journey: line fills with scroll, items light up as they pass */
(()=>{const j=document.querySelector('[data-jr]');if(!j)return;const fill=j.querySelector('[data-jr-fill]'),items=[...j.querySelectorAll('.jr-item')];
 const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const run=()=>{const r=j.getBoundingClientRect(),mid=innerHeight*0.62;const p=Math.max(0,Math.min(1,(mid-r.top)/r.height));fill.style.transform='scaleY('+(red?1:p)+')';
  items.forEach(it=>{const t=it.getBoundingClientRect().top+30;it.classList.toggle('on',red||t<mid)})};
 addEventListener('scroll',run,{passive:true});addEventListener('resize',run);run();})();

/* service graphics: play once when seen, pause when off screen */
(()=>{const g=[...document.querySelectorAll('.mg')];if(!g.length)return;if(matchMedia('(prefers-reduced-motion: reduce)').matches){g.forEach(e=>e.classList.add('play','vis','done'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;el.classList.toggle('vis',e.isIntersecting);if(e.isIntersecting&&!el.classList.contains('play')){el.classList.add('play');setTimeout(()=>el.classList.add('done'),4200)}}),{threshold:.4});g.forEach(e=>io.observe(e))})();
/* hide the floating chat button while the footer (which has its own WhatsApp icon) is on screen */
(function(){const f=document.querySelector('footer.ft3'),b=document.querySelector('.fab');if(!f||!b||!('IntersectionObserver' in window))return;
new IntersectionObserver(es=>es.forEach(e=>b.classList.toggle('fab-off',e.isIntersecting)),{threshold:.15}).observe(f)})();
/* ===== phone carousels and read-more for long text blocks ===== */
(function(){
 const mq=matchMedia('(max-width:700px)');
 const SEL=['.ab-panel','.why','body:has(.ab-intro) main .grid.g3','.fd-cards'];
 const built=[];
 function make(el){
  if(el.dataset.mc)return;const kids=[...el.children];if(kids.length<2)return;
  el.dataset.mc='1';el.classList.add('mcar');
  const dots=document.createElement('div');dots.className='mc-dots';dots.setAttribute('aria-hidden','true');
  dots.innerHTML=kids.map((_,i)=>'<i'+(i?'':' class="on"')+'></i>').join('');
  el.after(dots);
  dots.addEventListener('click',e=>{const i=[...dots.children].indexOf(e.target);if(i<0)return;el._glide&&el._glide(i)});
  let t;el.addEventListener('scroll',()=>{clearTimeout(t);t=setTimeout(()=>{const x=el.scrollLeft;let best=0,d=1e9;kids.forEach((k,i)=>{const dd=Math.abs(k.offsetLeft-el.offsetLeft-x-parseFloat(getComputedStyle(el).paddingLeft));if(dd<d){d=dd;best=i}});[...dots.children].forEach((n,i)=>n.classList.toggle('on',i===best))},60)},{passive:true});
  built.push([el,dots]);
  /* smooth glide with time to read each card first */
  const pad=()=>parseFloat(getComputedStyle(el).paddingLeft)||0;
  const cur=()=>{const x=el.scrollLeft;let b=0,d=1e9;kids.forEach((k,i)=>{const dd=Math.abs(k.offsetLeft-el.offsetLeft-pad()-x);if(dd<d){d=dd;b=i}});return b};
  const readMs=k=>{const w=(k.textContent||'').trim().split(/\s+/).length;return Math.min(11000,Math.max(4000,1500+w/3.3*1000))};
  let busy=false,held=0,timer;
  const glide=to=>{const max=el.scrollWidth-el.clientWidth;const target=Math.min(max,Math.max(0,kids[to].offsetLeft-el.offsetLeft-pad()));const from=el.scrollLeft,dist=target-from;if(Math.abs(dist)<2)return;
   busy=true;el.style.scrollSnapType='none';const t0=performance.now(),D=Math.min(1100,500+Math.abs(dist)*0.9);
   const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
   const step=n=>{const t=Math.min(1,(n-t0)/D);el.scrollLeft=from+dist*ease(t);if(t<1)requestAnimationFrame(step);else{el.style.scrollSnapType='';busy=false;[...dots.children].forEach((d,i)=>d.classList.toggle('on',i===to))}};requestAnimationFrame(step)};
  el._glide=glide;
  const hold=()=>{held=Date.now()};
  ['touchstart','pointerdown','wheel'].forEach(ev=>el.addEventListener(ev,hold,{passive:true}));
  const vis={on:false};if('IntersectionObserver' in window)new IntersectionObserver(es=>es.forEach(e=>vis.on=e.isIntersecting),{threshold:.6}).observe(el);
  const tick=()=>{const i=cur();timer=setTimeout(()=>{if(vis.on&&!busy&&!document.hidden&&Date.now()-held>6000&&mq.matches){glide((i+1)%kids.length)}tick()},readMs(kids[i]))};
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)tick();
 }
 function clip(p){
  if(p.dataset.rm)return;const ps=[...p.querySelectorAll(':scope > p')];if(ps.length<2)return;p.dataset.rm='1';p.classList.add('rm-clip');
  const b=document.createElement('button');b.type='button';b.className='tp-more rm-btn';b.textContent='Read more';
  b.addEventListener('click',()=>{const open=p.classList.toggle('rm-open');b.textContent=open?'Read less':'Read more'});p.after(b);
 }
 function run(){if(!mq.matches)return;SEL.forEach(s=>{try{document.querySelectorAll(s).forEach(make)}catch(e){}});document.querySelectorAll('.ab-intro .prose,.fd-bio .prose').forEach(clip)}
 run();mq.addEventListener&&mq.addEventListener('change',run);
})();
/* reviews: clamp long quotes with Read more / Read less */
(function(){
 const fit=()=>document.querySelectorAll('.h-tm .tm blockquote').forEach(q=>{
  let b=q.nextElementSibling&&q.nextElementSibling.classList.contains('rv-more')?q.nextElementSibling:null;
  if(q.classList.contains('rv-open'))return;
  q.classList.add('rv-clip');const over=q.scrollHeight>q.clientHeight+2;
  if(over&&!b){b=document.createElement('button');b.type='button';b.className='rv-more';b.textContent='Read more';b.setAttribute('aria-expanded','false');q.after(b);
   b.addEventListener('click',e=>{e.stopPropagation();const o=q.classList.toggle('rv-open');q.classList.toggle('rv-clip',!o);b.textContent=o?'Read less':'Read more';b.setAttribute('aria-expanded',o)})}
  if(b)b.hidden=!over;if(!over)q.classList.remove('rv-clip')});
 addEventListener('load',fit);addEventListener('resize',()=>{clearTimeout(fit.t);fit.t=setTimeout(fit,150)});setTimeout(fit,300);if(document.fonts)document.fonts.ready.then(fit);
})();
/* hero carousel: one photo every 5 seconds */
(function(){const w=document.querySelector('[data-hslides]');if(!w)return;const im=[...w.querySelectorAll('img')];if(im.length<2)return;
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let i=0;
 setInterval(()=>{if(document.hidden)return;const r=w.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;im[i].classList.remove('on');i=(i+1)%im.length;const n=im[i];if(n.loading==='lazy')n.loading='eager';n.classList.add('on')},5000);
 setTimeout(()=>im.forEach(x=>x.loading='eager'),2500);
})();
/* links to a section on another page: scroll there once the page has built its content */
(function(){const go=()=>{if(!location.hash||location.hash.length<2)return;let el;try{el=document.querySelector(decodeURIComponent(location.hash))}catch(e){return}if(el)el.scrollIntoView({block:'start'})};
 addEventListener('load',()=>{setTimeout(go,60);setTimeout(go,600)})})();

/* HMO logos: optically balanced sizes so no logo looks louder than another */
(function(){const W={"avon-healthcare": 54.8, "axa-mansard": 50.9, "bastion-health": 57.6, "hadiel-health": 55.0, "health-partners": 49.3, "hygeia": 47.3, "lapo": 56.1, "leadway-health": 28.7, "medical-partners": 50.2, "nem-health": 45.1, "philips": 53.1, "total-health-trust": 46.0, "crown-jewel": 56, "healthspring": 56};
 const fit=()=>document.querySelectorAll('img[src*="images/hmo/"]').forEach(im=>{if(im.dataset.bal)return;const k=(im.getAttribute('src').match(/hmo\/([\w-]+)\.png/)||[])[1];if(!k||!W[k])return;im.dataset.bal=1;
  const b=document.createElement('span');b.className='hlbox';im.replaceWith(b);b.appendChild(im);im.style.width=Math.min(96,W[k]*1.3)+'%'});
 fit();document.addEventListener('DOMContentLoaded',fit);setTimeout(fit,400)})();

/* booking dialog: keep focus inside, expose state to assistive tech */
(function(){
 const bk=document.querySelector('.bk');if(!bk)return;
 const sel='a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
 const others=()=>[...document.body.children].filter(el=>el!==bk&&el.tagName!=='SCRIPT');
 const sync=()=>{const open=bk.classList.contains('open');others().forEach(el=>{if(open)el.setAttribute('inert','');else el.removeAttribute('inert')});
  bk.querySelectorAll('[role=tab]').forEach(t=>t.setAttribute('aria-selected',t.classList.contains('on')));
  bk.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('on')))};
 new MutationObserver(sync).observe(bk,{attributes:true,subtree:true,attributeFilter:['class']});sync();
 bk.addEventListener('keydown',e=>{if(e.key!=='Tab'||!bk.classList.contains('open'))return;
  const f=[...bk.querySelectorAll(sel)].filter(el=>el.offsetParent!==null);if(!f.length)return;
  const a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
})();

/* contact: subject dropdown drives the hidden topic radios; booking opens the booking window */
(function(){const sel=document.getElementById('ct-topic');if(!sel)return;const f=sel.closest('form');
 const radio=v=>f.querySelector('input[name=topic][value="'+v+'"]');
 const cur=f.querySelector('input[name=topic]:checked');if(cur)sel.value=cur.value;let last=sel.value;
 sel.addEventListener('change',()=>{if(sel.value==='book'){sel.value=last;const a=document.createElement('a');a.href='#';a.dataset.wa='book';a.hidden=true;document.body.appendChild(a);a.click();a.remove();return}
  last=sel.value;const r=radio(sel.value);if(r){r.checked=true;r.dispatchEvent(new Event('change',{bubbles:true}));r.dispatchEvent(new Event('input',{bubbles:true}))}});
})();

/* booking window: return focus to whatever opened it */
(function(){const bk=document.querySelector('.bk');if(!bk)return;let back=null,was=false;
 document.addEventListener('focusin',e=>{if(!bk.classList.contains('open')&&!bk.contains(e.target))back=e.target},true);
 new MutationObserver(()=>{const open=bk.classList.contains('open');if(was&&!open){setTimeout(()=>{if(back&&document.contains(back)&&(document.activeElement===document.body||!document.activeElement))back.focus()},30)}was=open}).observe(bk,{attributes:true,attributeFilter:['class']});
})();

/* contact form: clear the summary error once nothing is flagged */
(function(){const f=document.querySelector('[data-ct-form]');if(!f)return;const err=f.querySelector('[data-ct-err]');
 const chk=()=>{if(err&&!err.hidden&&!f.querySelector('.err'))err.hidden=true};f.addEventListener('input',()=>setTimeout(chk,0));f.addEventListener('change',()=>setTimeout(chk,0));})();
;(()=>{const r=document.querySelector('.h-tips');if(!r)return;const sec=r.closest('section');const dots=[...sec.querySelectorAll('.tp-dots i')];const cards=[...r.children];
const idx=()=>{let b=0,d=1e9;cards.forEach((c,i)=>{const x=Math.abs(c.getBoundingClientRect().left-r.getBoundingClientRect().left-20);if(x<d){d=x;b=i}});return b};
const upd=()=>{const i=idx();dots.forEach((d,j)=>d.classList.toggle('on',i===j))};
const go=n=>{const i=Math.max(0,Math.min(cards.length-1,idx()+n));r.scrollTo({left:cards[i].offsetLeft-20,behavior:'smooth'})};
const p=sec.querySelector('[data-tp-prev]'),n=sec.querySelector('[data-tp-next]');p&&p.addEventListener('click',()=>go(-1));n&&n.addEventListener('click',()=>go(1));
r.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});upd();})();

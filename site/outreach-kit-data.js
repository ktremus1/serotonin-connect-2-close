// Serotonin Connect2Close · Community Outreach Kit — seed data
// Sources: Serotonin Location List.xlsx · Serotonin_WhatConverts_Tracking_Numbers.xlsx (Print Ads column) · build prompt §3b/§6
window.OUTREACH = (function () {
  const CENTERS = [
    { id:'del-mar', name:'Del Mar, CA', loc:'Del Mar', address:'2670 Via De La Valle, Suite A210', city:'Del Mar', state:'CA', zip:'92014', phone:'(858) 330-5211', printPhone:'(858) 771-2293', socialPhone:'(858) 544-1520', email:'delmarca@serotonincenters.com', instagram:'serotonincentersdelmar', facebook:'facebook.com/profile.php?id=61586534999704', hbot:true, emsculpt:true, coolsculpt:false, iv:true },
    { id:'lake-nona', name:'Lake Nona, FL', loc:'Lake Nona', address:'6424 Alexandra Louise Dr, Suite 100', city:'Orlando', state:'FL', zip:'32827', phone:'(407) 426-4602', printPhone:'(407) 588-8252', socialPhone:'(407) 564-3553', email:'lakenonafl@serotonincenters.com', instagram:'serotoninlakenonafl', facebook:'facebook.com/profile.php?id=61586851036480', hbot:true, emsculpt:true, coolsculpt:true, iv:true },
    { id:'fort-worth', name:'Fort Worth, TX', loc:'Fort Worth', address:'4621 St Amand Cir, Suite 105', city:'Fort Worth', state:'TX', zip:'76126', phone:'(817) 813-9393', printPhone:'(817) 646-3560', socialPhone:'', email:'ftworthtx@serotonincenters.com', instagram:'serotoninfortworthtx', facebook:'facebook.com/profile.php?id=61587412654220', hbot:true, emsculpt:true, coolsculpt:false, iv:true },
    { id:'joplin', name:'Joplin, MO', loc:'Joplin', address:'1804 S. Rangeline Rd, Suites A & B', city:'Joplin', state:'MO', zip:'64804', phone:'(417) 807-3500', printPhone:'(417) 524-3478', socialPhone:'(417) 620-3833', email:'joplinmo@serotonincenters.com', instagram:'serotonin_joplinmo', facebook:'facebook.com/profile.php?id=61573010785010', hbot:false, emsculpt:true, coolsculpt:false, iv:true },
    { id:'mansfield', name:'Mansfield, TX', loc:'Mansfield', address:'971 Matlock Rd, Ste 101', city:'Mansfield', state:'TX', zip:'76063', phone:'(817) 409-7989', printPhone:'(817) 402-7729', socialPhone:'(817) 678-1047', email:'mansfieldtx@serotonincenters.com', instagram:'serotonin_mansfieldtx', facebook:'facebook.com/profile.php?id=61572781911119', hbot:true, emsculpt:true, coolsculpt:false, iv:true },
    { id:'stamford', name:'Stamford, CT', loc:'Stamford', address:'1121 High Ridge Center, Unit #6', city:'Stamford', state:'CT', zip:'06905', phone:'(475) 335-1444', printPhone:'(203) 244-8477', socialPhone:'(475) 325-2907', email:'stamfordct@serotonincenters.com', instagram:'serotonin_stamford', facebook:'facebook.com/SerotoninCentersStamfordCT', hbot:false, emsculpt:true, coolsculpt:false, iv:false },
    { id:'charleston', name:'Charleston, SC', loc:'Charleston', address:'1145 Savannah Hwy, Suite 220', city:'Charleston', state:'SC', zip:'29407', phone:'(843) 430-6060', printPhone:'(843) 491-0814', socialPhone:'(843) 890-0300', email:'charlestonsc@serotonincenters.com', instagram:'serotonin_charlestonsc', facebook:'facebook.com/SerotoninCentersCharlestonSC', hbot:false, emsculpt:true, coolsculpt:false, iv:true },
    { id:'naperville', name:'Naperville, IL', loc:'Naperville', address:'460 S Rte 59, Suite 100', city:'Naperville', state:'IL', zip:'60540', phone:'(630) 528-1285', printPhone:'(630) 716-9666', socialPhone:'(630) 534-2616', email:'napervilleil@serotonincenters.com', instagram:'serotonin_naperville', facebook:'facebook.com/profile.php?id=61584937902234', hbot:true, emsculpt:true, coolsculpt:false, iv:true },
    { id:'springfield', name:'Springfield, MO', loc:'Springfield', address:'1344 E Battlefield Rd', city:'Springfield', state:'MO', zip:'65804', phone:'(417) 221-6111', printPhone:'(417) 744-9581', socialPhone:'(417) 695-5961', email:'springfieldMO@serotonincenters.com', instagram:'serotonin_springfieldmo', facebook:'facebook.com/SerotoninCentersSpringfieldMO', hbot:true, emsculpt:true, coolsculpt:false, iv:true },
    { id:'dr-phillips', name:'Dr. Phillips, FL', loc:'Dr. Phillips', address:'11012 Daryl Carter Pkwy, Suite 110', city:'Orlando', state:'FL', zip:'32836', phone:'(407) 502-0522', printPhone:'(689) 232-5808', socialPhone:'(689) 273-2762', email:'DPFL@SerotoninCenters.com', instagram:'serotonin_drphillipsfl', facebook:'facebook.com/SerotoninCentersDrPhillips', hbot:false, emsculpt:true, coolsculpt:false, iv:true },
    { id:'green-hills', name:'Green Hills, TN', loc:'Green Hills', address:'3900 Hillsboro Pike, Suite 20', city:'Nashville', state:'TN', zip:'37215', phone:'(615) 712-8462', printPhone:'(615) 639-0193', socialPhone:'(615) 639-0625', email:'GreenhillsTN@SerotoninCenters.com', instagram:'serotonin_greenhillstn', facebook:'facebook.com/SerotoninCentersNashville', hbot:false, emsculpt:false, coolsculpt:true, iv:true },
    { id:'winter-park', name:'Winter Park, FL', loc:'Winter Park', address:'1090 N Orlando Ave, Suite 102', city:'Winter Park', state:'FL', zip:'32789', phone:'(321) 966-1117', printPhone:'(321) 296-5430', socialPhone:'(321) 380-3781', email:'WPFL@SerotoninCenters.com', instagram:'serotoninwinterparkfl', facebook:'facebook.com/SerotoninCentersWinterPark', hbot:true, emsculpt:false, coolsculpt:true, iv:true },
    { id:'colts-neck', name:'Colts Neck, NJ', loc:'Colts Neck', address:'178 County Rd 537', city:'Colts Neck', state:'NJ', zip:'07722', phone:'(732) 431-8000', printPhone:'(732) 344-0488', socialPhone:'(732) 353-1331', email:'coltsnecknj@SerotoninCenters.com', instagram:'serotonin_coltsnecknj', facebook:'facebook.com/SerotoninCentersColtsNeckNJ', hbot:false, emsculpt:false, coolsculpt:true, iv:true },
    { id:'windermere', name:'Windermere, FL', loc:'Windermere', address:'7790 Wintergarden Vineland Rd, Suite 100', city:'Windermere', state:'FL', zip:'34786', phone:'(407) 347-0101', printPhone:'(689) 210-7174', socialPhone:'(689) 273-2690', email:'windermereFL@SerotoninCenters.com', instagram:'serotonin_windermere', facebook:'facebook.com/SerotoninCentersWindermereFL', hbot:true, emsculpt:false, coolsculpt:true, iv:true },
    { id:'paramus', name:'Paramus, NJ', loc:'Paramus', address:'231 Rte 4', city:'Paramus', state:'NJ', zip:'07652', phone:'(201) 298-8861', printPhone:'(201) 801-5571', socialPhone:'(201) 817-4711', email:'paramusnj@serotonincenters.com', instagram:'serotoninparamusnj', facebook:'facebook.com/profile.php?id=61590540055398', hbot:true, emsculpt:true, coolsculpt:false, iv:true }
  ].map(c => Object.assign(c, { web:'serotonincenters.com/' + c.id + '/', cityStateZip: c.city + ', ' + c.state + ' ' + c.zip })).sort((a,b)=>a.name.localeCompare(b.name));

  // {device} → center's body-sculpting device · {hbot+} → "HBOT + " or "" · IV suppression handled in app
  const TEMPLATES = [
    { id:'gyms', n:1, name:'Gyms & Boutique Fitness Studios', mode:'ACTIVE', get:'A monthly table setup after the highest-attendance class', audience:'Members exiting the highest-attendance class; monthly table setup.', hero:'Athletic, post-workout, InBody scan', social:true,
      a:{ head:'Enter to win', detail:'A SeroVitals360 — blood draw, body scan and a custom plan.', value:'$500+ value' },
      b:{ head:'$500 off', detail:'Body Sculpting with {device} for every member who scans today.', value:'' },
      urgency:{ kind:'today', n:20 }, hook:'Better body results, better sleep, faster recovery — without adding more workouts.',
      script:['"Is anyone here interested in better body results, better sleep, or faster recovery — without adding more workouts? Come here for two minutes."','"Quick wellness optimization giveaway — no workouts, no pressure, just real data. Scan the QR; enter name, email, phone."'],
      questions:['Is there anywhere you\u2019d like more muscle definition — without adding more workouts?','Who here feels sore longer than they should or just isn\u2019t recovering the way they used to?','If you could change one thing about your energy or body composition, what would it be?'],
      extras:['Play A — pull the group first. Never start one-on-one.','Play B — studio table kit: tablecloth, banner, iPad on loop, QR stand, sign-in backup.','Monthly table setup → schedule the next one before you leave.'] },
    { id:'women', n:2, name:'Women\u2019s Networking Groups', mode:'ACTIVE', get:'A 20–30 minute speaking slot or a sponsored mixer date', audience:'Members at a meeting or mixer; speaking slot or sponsored mixer.', hero:'Confident professional women, energy and clarity', social:true,
      a:{ head:'Enter to win', detail:'A SeroVitals360 — full panel, body scan, custom plan.', value:'$500+ value' },
      b:{ head:'$500 off', detail:'Body Sculpting + a complimentary Red Light session for first-time visitors.', value:'' },
      urgency:{ kind:'expires', days:30 }, hook:'Energy, focus and body composition — assessed together, then treated together.',
      script:['"I\u2019m here as a guest tonight — I\u2019d love to hear what this group is working on."','Second visit: "We help women who are doing everything right and still not seeing it. Would a 20-minute talk on that be useful here?"'],
      questions:['Raise your hand if you\u2019ve ever felt your energy crash mid-day even when you\u2019re doing everything right.','Has anyone noticed changes in sleep, mood, or body composition that working out alone isn\u2019t fixing?','What would you do with a real read on your hormones and body composition?'],
      extras:['Attend first as a guest — do not pitch on the first visit.','Fundraising: 2 Body Sculpting sessions ($2,000 value) available as a sponsorship prize.'] },
    { id:'apartments', n:3, name:'Luxury Apartments & Residential Communities', mode:'ACTIVE', get:'A wellness kit in every new-resident welcome package', audience:'Residents at the pool party or clubhouse night, and the move-in welcome kit.', hero:'Pool/patio lifestyle, clubhouse', social:'toggle',
      a:{ head:'Enter to win', detail:'A SeroVitals360 at the pool party or wellness night.', value:'$500+ value' },
      b:{ head:'Resident kit', detail:'$500 off Body Sculpting + $50 off your first visit.', value:'' },
      urgency:{ kind:'expires', eom:true, prefix:'Resident exclusive' }, hook:'Your building\u2019s wellness partner — right down the road.',
      script:['"We\u2019re the wellness partner for a few communities nearby — we\u2019d love to add a wellness kit to your welcome packages."','"Where would you like to look, feel, or function better?" — ask them personally first.'],
      questions:['Where would you like to look, feel, or function better?','How do your residents typically invest in their wellness — gym, spa, aesthetics?','What resident events get the best turnout here?'],
      extras:['Property-staff perk: $500 Body Sculpting credit for staff.','On-site mini facials (10 min) per portal protocol.','Quarter-page 4-up is the default move-in insert.'] },
    { id:'realestate', n:4, name:'Real Estate Offices', mode:'ACTIVE', get:'A committed After Caravan date at our center', audience:'Agents (After Caravan at our center) and buyers at closing (move-in gift).', hero:'Keys, new-home lifestyle, agent-team energy', social:false,
      a:{ head:'Enter to win', detail:'A SeroVitals360 at the client appreciation party.', value:'$500+ value' },
      b:{ head:'Closing kit', detail:'Complimentary lip flip + $500 off Body Sculpting for agents; buyers get the Closing Wellness Kit.', value:'' },
      urgency:{ kind:'reserve', days:14 }, hook:'A wellness move-in gift for every buyer — and an After Caravan for the team.',
      script:['"When is your Caravan day? We host an After Caravan at our center — food, demos, and a $500 voucher for every agent."'],
      questions:['If you had to choose one — look, feel, or function — where would you want the biggest improvement?','How do you typically show appreciation for your top clients after closing?','Would your buyers love a wellness gift at the closing table?'],
      extras:['After Caravan is an in-center event → build the invitation, emails and SMS in the In-Center Event Kit.','Agent referral: 20% off for actively referring agents.'] },
    { id:'ortho', n:5, name:'Orthopedic, Sports Medicine & Plastic Surgeons', mode:'ACTIVE', get:'A two-way referral agreement and the prescription pads at every desk', audience:'Physicians, PAs and office managers (referral partner) and their patients (waiting-room piece).', hero:'Recovery — Red Light, HBOT chamber (HBOT centers), clinical-clean', social:false,
      a:{ head:'Enter to win', detail:'A Recovery Bundle — Red Light + {hbot+}IV Therapy.', value:'' },
      b:{ head:'Partner pricing', detail:'The Recovery Bundle at partner pricing + $500 off Body Sculpting to rebuild strength after recovery.', value:'' },
      urgency:{ kind:'limited', n:10, unit:'patients per month' }, hook:'Recover faster between appointments. 70+ markers standard labs skip.',
      script:['"We\u2019d like to be your recovery referral — Red Light, {hbot+}IV — and we refer back for ortho needs. Can we leave the pads with every prescriber?"'],
      questions:['Where would your patients like to feel stronger — recovery, energy, or mobility — beyond the injury itself?','Do your patients ever ask what they can do between appointments to heal faster?','Who on your team decides referral partners?'],
      extras:['Leave the prescription pads with every prescriber — this is the #1 tool.','Order the HBOT Referral Pad in the Serotonin store (10 / 25 / 50 / 100 / 200 qty) — HBOT centers only.','SeroVitals360 line for this audience: "70+ markers standard labs skip."'] },
    { id:'corporate', n:6, name:'Corporate Employers & Coworking Spaces', mode:'ACTIVE', get:'A booked Lunch & Learn or Wellness Day date', audience:'HR / Wellness Director; employees at a Lunch & Learn or Wellness Day.', hero:'Office / coworking, InBody scan on site', social:'toggle',
      a:{ head:'Enter to win', detail:'A SeroVitals360 — corporate partner pricing for everyone else.', value:'$500+ value' },
      b:{ head:'Free InBody scan', detail:'A complimentary InBody scan + $500 off Body Sculpting for every employee.', value:'' },
      urgency:{ kind:'rsvp', days:10 }, hook:'Energy at 3 pm. Real data, not another wellness webinar.',
      script:['"We run a 30-minute Lunch & Learn on energy and body composition — with a free InBody scan for everyone. Who owns wellness programming here?"'],
      questions:['What is the biggest health or energy challenge your employees are dealing with right now?','Do you have a wellness budget or employee benefit program we could plug into?','When do you usually run wellness days?'],
      extras:['Lunch & Learn scripts live in the portal — search "Lunch and Learn".','Corporate membership rate available.'] },
    { id:'bridal', n:7, name:'Bridal Ecosystem', mode:'ACTIVE', get:'A standing agreement to leave fresh $500 certificates every visit', audience:'Brides and bridesmaids; shop owners; expo attendees.', hero:'Bridal, radiant skin, dress fitting', social:true,
      a:{ head:'Enter to win', detail:'A Bridal SeroVitals360 package — full panel, body scan, custom plan.', value:'$500+ value' },
      b:{ head:'$500 off', detail:'Body Sculpting + 20% off all aesthetics — Hydrafacial, Microneedling, skin services — for every bride.', value:'' },
      urgency:{ kind:'expires', days:45, prefix:'Book before your big day' }, hook:'Ready for the aisle — skin, body and energy, on your timeline.',
      script:['"Every bride who walks in here has a date on the calendar. We\u2019d like to leave a $500 Body Sculpting certificate for each of them — fresh batch every visit."'],
      questions:['Where would you like to look, feel, or function better before your big day?','If you could eliminate one stubborn area before the wedding — where would it be?','Have you planned your skin timeline for the photos?'],
      extras:['Bridesmaids group pricing → an in-center event; build it in the In-Center Event Kit.','Fresh batch of certificates every visit.'] },
    { id:'golf', n:8, name:'Golf, Country & Tennis Clubs', mode:'ACTIVE', get:'A confirmed station at the next tournament', audience:'Members at a tournament station or clubhouse Wellness Night.', hero:'Golf / tennis performance, hydration station', social:'toggle',
      a:{ head:'Enter to win', detail:'2 Body Sculpting sessions — the tournament raffle.', value:'$2,000 value' },
      b:{ head:'50% off IV', detail:'50% off IV Therapy at the tournament + the VIP Member Bundle at partner pricing.', value:'', ivAlt:{ head:'Free Red Light', detail:'A complimentary Red Light session + the VIP Member Bundle at partner pricing.' } },
      urgency:{ kind:'today', label:'Tournament day only' }, hook:'Peak performance — energy, recovery and clarity between rounds.',
      script:['"We run an IV & IM recovery station at tournaments — members love it. When is your next major?"'],
      questions:['Where would you like to feel more peak performance — energy, recovery, or mental clarity?','Do your members talk about recovery and injury prevention as much as game improvement?','Would your pro shop carry a counter card?'],
      extras:['Seasonal cadence: spring tune-up · midsummer heat recovery · fall championship prep.','Pro shop counter card = the quarter-page 4-up.'] },
    { id:'nonprofit', n:9, name:'Nonprofits & Cause Marketing', mode:'ACTIVE', get:'A silent auction or raffle slot at the next gala', audience:'Donors at a gala or auction; staff and volunteers at a Wellness Day.', hero:'Community, giving — Serotonin Gives', social:true,
      a:{ head:'Silent auction', detail:'2 Body Sculpting sessions or a SeroVitals360 package — our donation.', value:'$2,000 value' },
      b:{ head:'$500 off', detail:'Body Sculpting + a complimentary Red Light session for everyone who visits our table.', value:'' },
      urgency:{ kind:'redeem', days:30 }, hook:'Serotonin Gives — wellness that gives back.',
      script:['"We\u2019d like to donate to your auction — a $2,000 Body Sculpting package — and host a wellness table for your donors."'],
      questions:['What\u2019s your next big fundraising event, and how do you usually engage your donors?','What would make your auction feel different this year?','How can we support your mission in a way that also serves your people?'],
      extras:['Neutral-partner reminder: avoid political and religious organizations.','Joint post / press release checklist item.'] },
    { id:'salons', n:10, name:'Hair Salons & Barber Shops', mode:'PASSIVE', get:'Stylist and barber buy-in — a counter card at every station', audience:'Stylists and barbers (the real influencers) and their clients via counter cards.', hero:'Salon / barber chair, hair restoration', social:false,
      a:{ head:'Enter to win', detail:'A Hair Restoration treatment — PRP + microneedling.', value:'' },
      b:{ head:'$400 off', detail:'PRP & Microneedling Hair Restoration for men · $50 off Facial Balancing & Hydrafacial.', value:'' },
      urgency:{ kind:'limited', n:10, unit:'per month' }, hook:'Hair restoration lives in your world. Start there.',
      script:['"Do your clients ever ask about thinning hair? We do PRP + microneedling — we\u2019d like to leave a card at every station and take care of your stylists first."'],
      questions:['Is there anywhere you\u2019d like to look or feel better — beyond what happens in the chair?','Have your clients ever asked about hair restoration or whether hormones are affecting their hair health?','Which stylists here have the most loyal book?'],
      extras:['Order the Serotonin mirror clings from the store — $400 OFF Hair Restoration for Men (SRC-SVCLING-V2) · $50 OFF Facial Balancing & Hydrafacial. Note: clings still carry the old Anti-Aging lock-up.','Counter card = quarter-page 4-up at every station.','Salons flip to ACTIVE only when the stylists and barbers themselves refer their clients.'] },
    { id:'mealprep', n:11, name:'Meal Prep & Meal Delivery Services', mode:'PASSIVE', get:'Our offer in every delivery bag or pickup order', audience:'Their customers, via an insert in every bag or order.', hero:'Clean food, body composition results', social:'toggle',
      a:{ head:'Enter to win', detail:'A SeroVitals360 — see if your nutrition is actually working.', value:'$500+ value' },
      b:{ head:'$500 off', detail:'Body Sculpting with {device} + SeroVitals360 at partner price.', value:'' },
      urgency:{ kind:'expires', days:30, prefix:'New offer every month' }, hook:'Is your nutrition actually working? Find out in 60 seconds.',
      script:['"Every bag you send out could carry our offer. We\u2019ll supply the inserts monthly — fresh offer every time."'],
      questions:['Where would you like to look, feel, or function better — beyond what the meal plan alone is doing?','Have you ever had your blood work and body composition checked to see if your nutrition is working?','How many orders go out a week?'],
      extras:['The quarter-page 4-up is the primary output — the bag insert.','Meal prep does not flip to active — it is an insert program.'] },
    { id:'custom', n:12, name:'Custom — build your own', mode:'CUSTOM', get:'A preset, not a new design — brand, layouts and legal are inherited', audience:'', hero:'', social:'toggle',
      a:{ head:'Enter to win', detail:'', value:'' }, b:{ head:'Everyone gets', detail:'', value:'' }, urgency:{ kind:'expires', days:30 }, hook:'', script:[], questions:[], extras:[] }
  ];

  const SERVICE_GROUPS = [
    { name:'Weight Control', items:['90-Day Transformation','Weight Loss','Muscle Development','Weight Loss Medication','Weight Control Nutraceuticals'] },
    { name:'Hormones', items:['Testosterone Therapy','Female HRT','Bioidentical HRT','Hormone Nutraceuticals'] },
    { name:'Aesthetics', items:['Botox®','Dermal Fillers','Body Sculpting','Hydrafacial','Hair Restoration','Microneedling','Sculptra'] },
    { name:'Wellness', items:['IV Therapy','Red Light Therapy','Hyperbaric Oxygen Therapy','NAD+ Therapy','Peptide Therapy','Immunity Nutraceuticals'] }
  ];

  const COMP_CARDS = [
    { id:'b12', service:'B-12 Injection', sub:'Energy, metabolism, and mental clarity.', badge:'B-12' },
    { id:'hbot', service:'HBOT Session', sub:'Hyperbaric oxygen for recovery and repair.', badge:'HBOT', hbot:true },
    { id:'inbody', service:'Complete Body Scan', sub:'30+ Markers — in 60 seconds.', badge:'INBODY' },
    { id:'facial', service:'Mini Facial', sub:'Twelve minutes — cleanse, treat, glow.', badge:'FACIAL' },
    { id:'redlight', service:'Red Light Session', sub:'Recovery, skin, and cellular energy.', badge:'RED LIGHT' }
  ];

  const LEGAL = 'Some restrictions apply. See center for details. Limited available. Not redeemable for cash. First time visitors.';
  const CARD_LEGAL = 'Some restrictions may apply. See center for details. Must be 18 years of age or older. Limited one per person.';
  const POSITIONING = 'We are experts in Hormone Optimization, Medical Weight Loss, Peptide Therapy, Body Sculpting, Aesthetics, Restore, Recovery, and Immunity.';
  const TAGLINE = 'LOOK BETTER \u00b7 FEEL BETTER \u00b7 FUNCTION BETTER';

  const SAVED_TEMPLATES = [
    { id:'t1', name:'Pickleball Clubs', type:'Pickleball Clubs', mode:'ACTIVE', by:'Winter Park', created:'Aug 21, 2026', revised:'Sep 2, 2026', history:['revised by Windermere'] },
    { id:'t2', name:'Pilates Studio Table', type:'Boutique Fitness', mode:'ACTIVE', by:'Del Mar', created:'Aug 28, 2026', revised:'Aug 28, 2026', history:[] },
    { id:'t3', name:'Dental Office Waiting Room', type:'Dental Offices', mode:'PASSIVE', by:'Naperville', created:'Sep 4, 2026', revised:'Sep 6, 2026', history:['revised by Naperville'] }
  ];

  return { CENTERS, TEMPLATES, SERVICE_GROUPS, COMP_CARDS, LEGAL, CARD_LEGAL, POSITIONING, TAGLINE, SAVED_TEMPLATES };
})();

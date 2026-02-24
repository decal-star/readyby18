import { useState, useEffect, useRef } from "react";

const CATS = [
  { id:"practical",name:"Practical",icon:"🔧",color:"#E67E22",cap:"Environmental Independence"},
  { id:"financial",name:"Financial",icon:"💰",color:"#27AE60",cap:"Economic Independence"},
  { id:"life",name:"Life",icon:"🧭",color:"#3498DB",cap:"Personal Independence"},
  { id:"philosophical",name:"Philosophical",icon:"💭",color:"#9B59B6",cap:"Moral Independence"},
  { id:"cooking",name:"Cooking",icon:"🍳",color:"#E74C3C",cap:"Domestic Independence"},
  { id:"selforg",name:"Self-Organisation",icon:"📋",color:"#1ABC9C",cap:"Executive Independence"},
  { id:"health",name:"Health",icon:"💪",color:"#F39C12",cap:"Biological Independence"},
  { id:"empathy",name:"Empathy",icon:"❤️",color:"#E91E63",cap:"Relational Independence"},
];

const DB = {};
const addCh = (cat,age,items) => { if(!DB[cat])DB[cat]={}; DB[cat][age]=items.map(([t,d])=>({t,d})); };

addCh("practical",5,[["Tie your own shoelaces","Learn to tie a proper bow knot. Practice until you can do it without help every morning."],["Pack your own school bag","Each night, pack everything you need: lunch, water, hat, books."],["Make your own bed","Sheets, duvet, pillow in place every morning before breakfast."]]);
addCh("practical",6,[["Get dressed independently","Pick weather-appropriate clothes and dress yourself each morning."],["Set the dinner table","Learn where plates, cutlery, glasses go. Set the table before dinner."],["Water the garden","Responsible for watering specific plants twice a week."]]);
addCh("practical",7,[["Tidy your room for a week","Room clean for a full week: clothes in hamper, toys away, desk clear. No reminders."],["Sort the recycling","Learn recycling vs compost vs waste. Sort household recycling for a month."],["Unpack groceries","Carry groceries in and put items in correct pantry and fridge spots."]]);
addCh("practical",8,[["Sweep and mop a room","Proper technique. Clean kitchen or bathroom floor weekly for a month."],["Load the dishwasher","Load, detergent, cycle, unload. Every night for a week."],["Basic tool use","Safely use hammer, screwdriver, tape measure. Hang a picture frame."]]);
addCh("practical",9,[["Wash the car","Start to finish: rinse, soap, scrub wheels, rinse, dry."],["Iron a shirt","Set up iron safely, iron a shirt with no creases, pack away."],["Change a lightbulb","Which bulbs go where, change safely (power off), dispose of old ones."]]);
addCh("practical",10,[["Mow the lawn","Operate mower safely: check fuel, mow in lines, edge borders, clean clippings."],["Basic sewing repair","Thread needle, sew button, repair tear. Fix something from your wardrobe."],["Polish shoes","Clean and polish leather shoes properly."]]);
addCh("practical",11,[["Walk to school alone","Start by leading the way tailed by an adult. Then do it solo."],["Do a full load of laundry","Sort, wash, dry, fold, put away. Complete start to finish."],["Clean the bathroom","Entire bathroom: toilet, sink, shower, mirror, floor."]]);
addCh("practical",12,[["Catch a bus alone","First with adult, then tailed at distance, finally solo."],["Assemble flat-pack furniture","Follow instructions, organise parts, complete the build."],["Fix a bike puncture","Remove wheel, find puncture, patch/replace tube, reassemble."]]);
addCh("practical",13,[["Washer, dryer & vacuuming","1 week: washer/dryer with correct products, vacuum each night, clean filter."],["Paint a room","Prep, tape, roller/brush, two coats, clean up."],["Basic plumbing","Unblock drain, change tap washer, use plunger."]]);
addCh("practical",14,[["Tie knots & roof rack","Learn square knot, clove knot, roof rack tie-downs."],["Jump-start a car","Correct procedure with cables. Know safety precautions."],["Set up a tent","Groundsheet, poles, pegs, fly. Pack away properly."]]);
addCh("practical",15,[["Plan & host a birthday party","Invitations, RSVPs, venue, food, drinks, activities, cake."],["Navigate with a paper map","Bushwalk with topographic map and compass only. No GPS."],["Home maintenance checklist","Learn schedule: gutters, smoke alarms, water heater, filters."]]);
addCh("practical",16,[["Change a car tyre","Watch, talk through, then do it yourself start to finish."],["Manage a home for a weekend","Meals, cleaning, pet care, bins, security while parents away."],["Basic electrical safety","Read fuse box, reset circuits, test safety switches."]]);
addCh("practical",17,[["Power tools mastery","Drill, power saw. Pre-drill timber, cut/clamp/screw, drill masonry."],["Service a car","Check/top oil, coolant, brake fluid, tyres. Change wipers."],["Fix a running toilet","Replace flapper valve, adjust float, or replace fill valve."]]);
addCh("practical",18,[["Organise a camp trip","Destination, packing list, food, pack car, activities, lead the way."],["Set up your first apartment","Checklist: utilities, furniture, kitchen, cleaning, tools."],["Build something from scratch","Design and build furniture from raw materials."]]);

addCh("financial",5,[["Coin recognition","Identify all coins/notes. Sort a jar of mixed coins and count total."],["Save for something small","Choose a toy. Save coins in jar. Count savings weekly."],["Pay at a shop","Hand over money, wait for change, count it with parent."]]);
addCh("financial",6,[["Earn through chores","Extra chores for pocket money. Track what you earned."],["Needs vs wants","List 10 things. Sort into needs and wants."],["Count change","Buy something with cash, check correct change."]]);
addCh("financial",7,[["Set a savings goal","Choose something to save for. Calculate weeks needed. Track progress."],["Compare prices","Compare 3 versions of same product at supermarket."],["Donate to a cause","Save pocket money portion for charity. Explain why."]]);
addCh("financial",8,[["Run a lemonade stand","Calculate costs, set price, sell, count profit."],["Create a weekly budget","Split pocket money: Save, Spend, Give. Stick to it."],["Understand interest","Jar savings + parent adds 10% weekly. Track compound growth."]]);
addCh("financial",9,[["Grocery shop on $30","Plan and buy dinner ingredients. Stay under budget."],["Start a small business","Create something to sell. Track all income and expenses."],["Understand bills","Go through a household bill with parent."]]);
addCh("financial",10,[["Save $100","Through pocket money, chores, or business. Track in savings diary."],["Comparison shop online","Research best deal for family purchase. Compare 3 retailers."],["Understand tax basics","What tax is, why we pay, where it goes. Calculate GST."]]);
addCh("financial",11,[["Big month earnings","Earn $30 in a month through chores and negotiated jobs."],["Track spending for a month","Every dollar written down. Categorise. Identify savings."],["Understand opportunity cost","Before buying, calculate alternatives for that money."]]);
addCh("financial",12,[["Create a shop, track P&L","Product, advertisement, mini shop. Track sales, expenses, profits."],["Negotiate a purchase","At a market, negotiate a better price respectfully."],["Understand compound interest","Spreadsheet: $1,000 growth over 10, 20, 30 years."]]);
addCh("financial",13,[["Plan a family day on budget","Strict budget, every expense tracked. Under budget? Keep half."],["Research insurance basics","Car, home, health insurance: what, why, consequences without."],["Earn from multiple sources","Two income sources in one month. Compare profit per hour."]]);
addCh("financial",14,[["Buy and sell second-hand","Sell something unused. Buy something second-hand. Record savings."],["Understand credit and debt","Credit cards: interest, minimums, compounding."],["Create a business plan","One-page: target market, pricing, costs, expected profit."]]);
addCh("financial",15,[["Open your own bank account","Separate save, spend, invest sub-accounts."],["Understand superannuation","Super, employer contributions, compound growth, starting early."],["Read a financial statement","Public company annual report: revenue, expenses, profit."]]);
addCh("financial",16,[["Invest in shares","Investment account. Research, write reasoning, discuss, invest."],["Build a personal budget","Monthly budget from job income. Stick to it 3 months."],["Understand renting","Research rental costs. Calculate income needed for independence."]]);
addCh("financial",17,[["Submit your own taxes","Payment summary + bank interest = lodge tax return online."],["Understand mortgages","Principal, interest, LVR, fixed vs variable. Calculate repayments."],["5-year financial plan","Map income, expenses, savings, investments for next 5 years."]]);
addCh("financial",18,[["Save $100 on family bills","Review electricity, water, grocery. Find $100/year savings."],["Understand contracts","Read a real contract. Identify key terms, exit clauses."],["Create a net worth statement","List assets and liabilities. Set 5-year goal."]]);

addCh("life",5,[["Learn full name & address","Memorise full name, parents' names, home address."],["Cross the road safely","Stop, look both ways, listen, cross when safe."],["Ask a safe adult for help","Know who safe adults are. Practice asking politely."]]);
addCh("life",6,[["Tell the time","Read analogue and digital clocks to nearest 5 minutes."],["Order at a restaurant","Read menu, choose, order from waiter yourself."],["Know emergency number","Memorise 000. Practice explaining an emergency calmly."]]);
addCh("life",7,[["Write a letter and post it","Write to grandparent. Address, stamp, walk to post box."],["Use a phone for emergencies","Unlock, dial emergency, state name, location, problem."],["Introduce yourself properly","Handshake, eye contact, 'Hello, my name is...'"]]);
addCh("life",8,[["Pack your own suitcase","Appropriate clothes, toiletries, entertainment. No help."],["Read a map","Navigate a short walk with a street map. No GPS."],["Handle a disagreement","Use words to express feelings and find solutions."]]);
addCh("life",9,[["Stay home alone 1 hour","Know rules: no door opening, no stove, know how to reach parent."],["Plan a weekend activity","Research, plan, organise for the family."],["Write a thank-you note","After a gift, thoughtful note within 48 hours."]]);
addCh("life",10,[["Public transport with a friend","Plan route, tickets, transfers, arrive on time. No adults."],["Manage your own schedule","Planner for activities, homework, commitments for a month."],["Resolve a conflict","Listen, express feelings, find compromise independently."]]);
addCh("life",11,[["Memorise family details","Full name/DOB, parents' names, parents' mobiles, address."],["Navigate your neighbourhood","Draw neighbourhood map from memory with landmarks."],["Make a doctor's appointment","Call surgery, make appointment, attend. Know Medicare details."]]);
addCh("life",12,[["Shop alone","Walk to the shop, buy bread and milk, pay, get change, walk home."],["Create a homework plan","Weekly schedule. Prioritise by due date. Complete on time."],["Teach a younger child","Teach a sibling a skill. Practice patience and clarity."]]);
addCh("life",13,[["Learn to stitch and sew","Lesson in stitching/sewing. Then fix something yourself."],["Handle emergencies","Role-play: fire, choking, accident. Know what to do."],["Manage your own laundry","Full responsibility for a month. No reminders."]]);
addCh("life",14,[["Long distance transport","Long journey, multiple transfers. Navigate yourself."],["Write a formal email","Formal email to a business. Proper greeting, sign-off."],["Manage a personal project","4-week project with milestones and deadlines."]]);
addCh("life",15,[["Get a job","CV, cover letter, apply, attend interview."],["Learn basic first aid","First aid course. CPR, wound care, defibrillator."],["Travel somewhere unfamiliar","Navigate to new place by public transport."]]);
addCh("life",16,[["Plan a family holiday","Plan and book: transport, accommodation, activities."],["Register for government services","MyGov, Medicare, Tax. Understand access to services."],["Understand a lease","Read a rental lease. Identify rights and obligations."]]);
addCh("life",17,[["Give a speech to the family","Write and deliver 'My Life So Far'. Public speaking."],["Handle a bureaucratic process","Passport, licence renewal, or similar — independently."],["Mentor someone younger","Regularly help a younger person for a month."]]);
addCh("life",18,[["Complete a mini triathlon","Enrol and complete. Build perseverance and resilience."],["Live independently for a week","Meals, cleaning, transport, budget. Parents hands-off."],["Create a life plan","5-year plan: career, education, finances, health, goals."]]);

addCh("philosophical",5,[["Say something kind each day","Every day for a week, something kind to a different person."],["Draw what you're grateful for","5 things. Talk about each with a parent."],["Share something you love","Share a favourite thing with a friend or sibling."]]);
addCh("philosophical",6,[["Apologise and mean it","Say sorry without being asked. Explain what you did wrong."],["Gratitude journal (1 week)","Each night, write/draw 3 things you're grateful for."],["Help without being asked","One helpful thing each day for a week."]]);
addCh("philosophical",7,[["Thank a teacher","Write a letter thanking them for something specific."],["Learn about another culture","Research: food, celebrations, values. Share what you learned."],["Discuss fairness","With a parent: what makes something fair or unfair?"]]);
addCh("philosophical",8,[["Volunteer your time","Help elderly neighbour, community event, or charity."],["Letter to your future self","Write to yourself at 18. Seal to open later."],["Practice patience","Stay calm and wait without complaining for a week."]]);
addCh("philosophical",9,[["Random kindness week","One act of kindness each day for a week. Different each time."],["Debate both sides","Strong opinion topic. Research and argue the opposite."],["Forgiveness letter","Write (unsent) forgiving someone who upset you."]]);
addCh("philosophical",10,[["Donate 4 hours to a cause","Choose a cause, give time, reflect on what you learned."],["Understand privilege","Research children in developing countries. Write about differences."],["Courage challenge","Do something scary. Reflect on how it felt."]]);
addCh("philosophical",11,[["Thank you letter to mum","Reflect on what she does. Write a heartfelt letter."],["Explore a moral dilemma","Discuss: If you found $100, what would you do?"],["30-day gratitude practice","3 grateful things every night for 30 days."]]);
addCh("philosophical",12,[["Clean Up Australia Day","Organise family to participate. Pick area to clean."],["Interview a grandparent","Ask about life, hardships, lessons. Write it down."],["Practice radical honesty","One week completely honest. Reflect on what was hard."]]);
addCh("philosophical",13,[["Read philosophy & present","Philosophy book for young people. Write and present learnings."],["Write about someone you admire","Not a celebrity. What makes them admirable?"],["Explore different beliefs","Research a different religion/belief system."]]);
addCh("philosophical",14,[["Write about grit & integrity","Philosophical piece on mastering yourself."],["Study a historical injustice","Research deeply. What happened, why wrong, what to learn."],["Create a values list","Top 10 values in order. Why each matters."]]);
addCh("philosophical",15,[["Meditation & poverty reflection","30-min meditation. Write story from a mother's perspective."],["Lead a family discussion","Meaningful dinner topic. Active listening."],["Examine your biases","Write about a bias. Research other side. How thinking changed."]]);
addCh("philosophical",16,[["Read Dale Carnegie & present","'How to Win Friends'. Present top 3 lessons."],["Write a personal philosophy","'What I believe and why' — 1 page."],["Visit a place of worship","Different tradition. Observe and reflect."]]);
addCh("philosophical",17,[["Community giving with friends","Volunteer together — shelter, charity, community."],["Read a challenging book","Book that challenges worldview. Review it."],["Have a hard conversation","Honest conversation with compassion in a key relationship."]]);
addCh("philosophical",18,[["Find and give to a cause","Find a cause, give substantially. Your idea entirely."],["Write your life philosophy","Comprehensive: values, beliefs, goals, how to live."],["Teach a life lesson","Most important thing learned. Teach it to someone younger."]]);

addCh("cooking",5,[["Make a sandwich","Choose fillings, spread butter, assemble, cut in half. Clean up."],["Wash fruit & vegetables","Properly wash produce. Help prepare a fruit salad."],["Pour cereal and milk","Make breakfast, eat at table, bowl in sink."]]);
addCh("cooking",6,[["Make a smoothie","Choose fruits, measure yoghurt, blend (supervised), pour, clean."],["Crack eggs","Crack eggs cleanly without shell. Practice with 6."],["Make toast with toppings","Toaster safely, butter, toppings. Serve to family."]]);
addCh("cooking",7,[["Make scrambled eggs","Crack, whisk, cook on low, serve on toast. Clean kitchen."],["Prepare a salad","Wash, chop (safe knife), 5+ ingredients, simple dressing."],["Measure ingredients","Cups, spoons, kitchen scale. Practice with a recipe."]]);
addCh("cooking",8,[["Cook pasta","Boil water safely, cook al dente, simple sauce, drain, serve."],["Use the oven safely","Preheat, use mitts, place/remove trays. Know safety rules."],["Make pancakes","Batter from scratch, cook on pan, serve with toppings."]]);
addCh("cooking",9,[["Cook a stir-fry","Prep veg, heat wok, cook protein/veg with sauce, serve with rice."],["Bake cookies from scratch","Measure, mix dough, shape, bake, time correctly."],["Pack a week of lunches","Plan, prepare, pack own lunches for a full week."]]);
addCh("cooking",10,[["Cook a full breakfast","Eggs, toast, bacon/sausages, hot drink. Serve and clean."],["Follow a new recipe","Find unfamiliar recipe, buy ingredients, follow exactly."],["Knife skills","Safely dice onion, julienne carrot, mince garlic."]]);
addCh("cooking",11,[["Cook dinner for the family","Steak, broccoli, beans. Formal dinner setting."],["Make soup from scratch","Choose recipe, prep, cook start to finish, serve with bread."],["Meal prep for 3 days","Plan and prepare in advance. Store and reheat properly."]]);
addCh("cooking",12,[["Bake a cake from scratch","No pre-packaged mixes. Buy, measure, mix, bake, clean."],["Cook another culture's dish","Choose a foreign cuisine. Research, source, cook."],["Master eggs 3 ways","Poached, fried, soft-boiled — all perfectly."]]);
addCh("cooking",13,[["Cook for family & grandparents","Lamb shoulder, roast potatoes. Host: set table, drinks, serve."],["Make fresh pasta","Flour, eggs, knead, rest, roll, cut. Homemade sauce."],["Master a signature dish","One dish, 5 times, until perfect without a recipe."]]);
addCh("cooking",14,[["Cook on a fire pit","Build fire, coals, hot plate, cook, clean, pack away."],["Bake bread from scratch","Dough, knead, prove, shape, bake, serve warm with butter."],["Three-course dinner for 6","Shop, prep, cook, plate, serve. Manage timing."]]);
addCh("cooking",15,[["Two incredible salads","Low-cost, healthy, delicious. Make twice for family dinner."],["Meal plan on $100/week","Full week of family meals on budget."],["Preserve food","Pickling, jam-making, or drying. Make a batch."]]);
addCh("cooking",16,[["3 meals on $30 budget","Low-cost, healthy meals + host dinner parties."],["Master a cultural cuisine","Choose a cuisine. Learn 3 dishes over a month."],["Cater a family event","All food for 10+ people. Quantities, timing, presentation."]]);
addCh("cooking",17,[["Host a family feast","Focus on hosting: drinks, conversation, clearing table, hospitality."],["Cook a 5-course meal","Appetiser, soup, main, dessert, cheese. Present properly."],["Cook with what's available","Fridge/pantry only. Delicious meal. No shopping."]]);
addCh("cooking",18,[["Coal-fired spit roast","Wet brine, baste, coal bed, spit, thermometer, rest, serve."],["Create your own recipe","Invent, test, refine, write down, cook for others."],["Cook all meals for a week","Breakfast, lunch, dinner — entirely yourself."]]);

addCh("selforg",5,[["Morning routine chart","Picture chart of routine. Follow for a week without help."],["Put toys away after playing","Everything back before starting something new. 2 weeks."],["Choose clothes night before","Pick tomorrow's outfit and lay out. Every school night."]]);
addCh("selforg",6,[["Follow a 3-step task","3 steps without reminders: clear plate, rinse, dishwasher."],["Manage your school bag","Check every morning and afternoon. Everything needed."],["Use a timer","Set timer, race to tidy room before it goes off."]]);
addCh("selforg",7,[["Keep a weekly planner","Simple planner for activities/homework. Check morning and afternoon."],["Finish what you start","One month: finish every task before starting another."],["Create a study space","Dedicated homework space. Keep tidy and stocked."]]);
addCh("selforg",8,[["Homework independently","All homework for a week without reminders. Check it yourself."],["Manage screen time","Track for a week. Set limit with parents. Stick to it."],["Weekly goal","Monday: set goal. Track daily. Achieve by Sunday."]]);
addCh("selforg",9,[["Create a chore schedule","Design weekly schedule. Complete everything on time for a month."],["Wake up with an alarm","Set alarm, ready for school, no parent help. 2 weeks."],["Organise a drawer","Reorganise wardrobe/desk. Create system. Maintain 1 month."]]);
addCh("selforg",10,[["Manage a calendar","Track all commitments for a term. Manage it yourself."],["Break down a big project","School project: daily tasks, timeline, deliver on time."],["Digital cleanup","Organise files, photos, apps. Delete unneeded. Create folders."]]);
addCh("selforg",11,[["Morning routine no prompts","Alarm to leaving — zero parent prompts for 2 weeks."],["Track a habit for 30 days","Choose positive habit. Track daily. Reflect on consistency."],["Manage appointments","Doctor, dentist, activities. Know when and prepare."]]);
addCh("selforg",12,[["Exam study schedule","Own timetable. Allocate per subject. Stick and adjust."],["Declutter and donate","Sort belongings: keep, donate, discard. Deliver donations."],["Weekly budget tracking","Every dollar of pocket money tracked for a month."]]);
addCh("selforg",13,[["Run your schedule for a month","All commitments, zero reminders, full month."],["Set quarterly goals","3 goals, 3 months. Monthly milestones. Weekly review."],["Digital organisation","Proper system for school files/notes. Maintain for a term."]]);
addCh("selforg",14,[["Multi-week project","4+ week personal project with milestones and deadlines."],["Build a morning routine","Exercise, learning, or growth. Daily for 30 days."],["Learn to prioritise","Daily to-do list. Urgent/important matrix. 2 weeks."]]);
addCh("selforg",15,[["Manage school + job + life","Juggle all for a month. No missed deadlines or shifts."],["Create a personal system","Your own productivity system. Use it for a term."],["Teach organisation","Help younger sibling set up their own system."]]);
addCh("selforg",16,[["Plan and execute an event","Fundraiser, party, gathering. All logistics independently."],["Track and improve a habit","Identify bad habit. Track triggers. Replace for 30 days."],["Manage digital footprint","Audit accounts, clean up, secure passwords, privacy settings."]]);
addCh("selforg",17,[["Year planner","Academic, career, financial, personal goals. Review monthly."],["Handle a setback","When things go wrong, create and execute a recovery plan."],["Build a portfolio","Best work, achievements, experiences for applications."]]);
addCh("selforg",18,[["Transition plan","Detailed plan for moving out: budget, accommodation, job, routines."],["Run a household for a month","Bills, groceries, cleaning, maintenance. Parent oversight only."],["Annual reflect and reset","What went well, didn't, learned. Goals for year ahead."]]);

addCh("health",5,[["Brush teeth twice daily","Properly, morning and night, 30 days. Timer for 2 minutes."],["Wash hands properly","20 seconds, between fingers, under nails. Before every meal."],["Try 5 new fruits/veggies","One new per week for 5 weeks. Rate and pick favourite."]]);
addCh("health",6,[["Drink enough water","Water bottle everywhere. 4+ glasses daily. Track on chart."],["Play outside 1 hour daily","Active outdoor play for at least 1 hour, 2 weeks."],["Shower independently","Wash hair, body, rinse, dry, dress. Month independently."]]);
addCh("health",7,[["Handle your own cold","Blow nose, dispose tissue, wash hands. Manage for a week."],["Understand food groups","Learn 5 groups. Create poster. Plan 1 day balanced meals."],["Rest when sick","Practice resting without complaining. Understand why rest heals."]]);
addCh("health",8,[["Exercise 3x per week","Choose exercise. 3 times weekly for a month. Track."],["Read nutrition labels","Compare 5 products at supermarket. Identify sugar, salt, servings."],["Learn wound care","Clean a cut, apply antiseptic, bandage properly."]]);
addCh("health",9,[["Cook 3 healthy meals","Protein, vegetables, whole grains. Understand why each matters."],["Fitness challenge","Set goal (1km run, 10 push-ups, 1min plank). Train and achieve."],["Sleep hygiene","Research why sleep matters. Bedtime routine for 2 weeks."]]);
addCh("health",10,[["Understand your body","Digestion, muscles, immune system basics. Write summary."],["Run 2km without stopping","Train 4 weeks with walk-run intervals."],["Manage own hygiene","Shower, teeth, deodorant, clean clothes. No reminders, 1 month."]]);
addCh("health",11,[["Learn about puberty","Open conversation with parent about body changes and what to expect."],["Weekly exercise habit","4+ times per week for a month. Vary activities."],["Mental health basics","Learn about anxiety, stress, depression. Asking for help is strength."]]);
addCh("health",12,[["Balanced meal plan","3 days meeting guidelines. Cook each. Understand macros."],["Manage stress","3 techniques: breathing, journaling, exercise. Practice 1 month."],["First aid basics","Treat burns, cuts, sprains, nosebleeds. Know when to see doctor."]]);
addCh("health",13,[["Run 5km","Train 6-8 weeks. Follow a plan. Record your time."],["Nutrition for performance","How food affects energy/focus. Adjust eating, track for a week."],["Digital wellbeing audit","Track screen time. Identify draining apps. Set boundaries."]]);
addCh("health",14,[["Develop fitness routine","Balanced weekly: cardio, strength, flexibility. 6 weeks."],["Understand consent & boundaries","Age-appropriate conversation about boundaries and relationships."],["Manage pain","Difference between pain needing attention and normal discomfort."]]);
addCh("health",15,[["Complete a fitness event","Fun run, obstacle course, charity walk. Train and complete."],["Understand drugs & alcohol","Honest conversation. Risks, values, handling social situations."],["Morning movement routine","15 minutes daily for 30 days. Track energy levels."]]);
addCh("health",16,[["Manage health appointments","Book and attend doctor, dentist, specialist yourself."],["Healthy relationships","Respect, communication, boundaries, trust."],["Meal prep for a week","Plan, shop, prepare healthy meals for a school week."]]);
addCh("health",17,[["Significant fitness goal","Half marathon, 50 push-ups, swim 1km. Document journey."],["Mental health toolkit","Triggers, coping strategies, support people, resources."],["Understand health insurance","Medicare, private cover, gap payments."]]);
addCh("health",18,[["Annual health check","Comprehensive check. Understand results. Own your health."],["Sustainable fitness lifestyle","Routine you can maintain long-term. Enjoyable, varied."],["Create a health file","Vaccinations, allergies, meds, family history, Medicare, insurance."]]);

addCh("empathy",5,[["Name your feelings","Learn 5+ emotions. Each day tell a parent which you feel."],["Comfort a friend","When friend is sad, ask what's wrong, offer comfort."],["Listen without interrupting","Listen to a story. Count to 3 before speaking."]]);
addCh("empathy",6,[["Notice how others feel","Each day for a week, observe someone's feelings. Tell parent."],["Include someone left out","Notice exclusion at school. Invite them in."],["Care for a pet or plant","Full responsibility for 2 weeks. Notice what it needs."]]);
addCh("empathy",7,[["Write 3 kind notes","To friend, family member, teacher. Deliver and notice reactions."],["See someone's perspective","After disagreement, explain the other person's view."],["Help without being asked","Look for moments each day for a week."]]);
addCh("empathy",8,[["Understand different abilities","Learn about a disability. Research daily life. Be more inclusive."],["Active listening practice","3 conversations: eye contact, follow-up questions, no interrupting."],["Resolve conflict with empathy","Say 'I understand you feel...' before your own position."]]);
addCh("empathy",9,[["Interview someone different","Talk to someone with a very different life. Ask genuine questions."],["Empathy journal","2 weeks: write daily about noticing someone's feelings."],["Stand up for someone","Speak up when someone is treated unfairly."]]);
addCh("empathy",10,[["Volunteer with people in need","Food bank, community centre, aged care visit."],["Walk in someone's shoes","Spend a day seeing everything from their perspective. Write."],["Apologise meaningfully","Acknowledge what you did, how it affected them."]]);
addCh("empathy",11,[["Befriend someone different","Get to know someone you wouldn't normally. 3+ conversations."],["Family appreciation week","Something thoughtful for a different member each day."],["Understand loneliness","Research elderly loneliness. Visit/call regularly for a month."]]);
addCh("empathy",12,[["Peer support","Consistent support for a friend in tough times."],["Cross-cultural understanding","Learn about a culture in your community. Attend event."],["Gratitude letter","Letter to someone who impacted your life. Deliver it."]]);
addCh("empathy",13,[["Conflict mediation","Mediate between two friends. Listen both sides, find ground."],["Understand privilege & disadvantage","Research how starting points affect outcomes."],["Compassion under pressure","Respond with patience when someone is rude."]]);
addCh("empathy",14,[["Mentor a younger student","Weekly for a term. Help with school, confidence, or skills."],["Understand friends' mental health","Learn signs of struggling. Know how to ask 'Are you okay?'"],["Practice radical listening","5 conversations: listen to understand, not respond."]]);
addCh("empathy",15,[["Lead with empathy","Leadership decisions considering everyone's feelings."],["Difficult empathy conversation","Talk to someone you've struggled to understand."],["Random kindness project","Design and execute kindness for strangers."]]);
addCh("empathy",16,[["Support a friend through crisis","Be reliable. Show up, listen, find professional support."],["Understand systemic disadvantage","Deep research: homelessness, indigenous, refugees."],["Practice forgiveness","Identify grudge. Work through it. Let it go."]]);
addCh("empathy",17,[["Community project with impact","Tangible difference. Involve others. Measure impact."],["Emotional intelligence assessment","Take EQ assessment. Work on one area for a month."],["Be the person others trust","Reflect on trustworthiness and supportiveness."]]);
addCh("empathy",18,[["Relationship across difference","Genuine friendship with someone very different."],["Write your empathy philosophy","How you want to treat people throughout life."],["Pay it forward","Design a meaningful chain. Start, participate, inspire."]]);

// ============================================================
// APP
// ============================================================
const W=0,DOB=1,AGE=2,CAT=3,INSTR=4,CHAL=5,REW=6,DASH=7,YRSEL=8,YRDET=9,YRREW=10;

export default function App(){
  const [s,setS]=useState(W);
  const [name,setName]=useState("");
  const [dob,setDob]=useState("");
  const [startAge,setSA]=useState(null);
  const [selCats,setSelCats]=useState(["practical","financial","life","philosophical","cooking"]);
  const [chs,setChs]=useState({});
  const [mainIdx,setMainIdx]=useState({});
  const [yrIdx,setYrIdx]=useState({});
  const [done,setDone]=useState({});
  const [reward,setRew]=useState("$100 shopping day — anything you want, no questions asked");
  const [email,setEmail]=useState("");
  const [acct,setAcct]=useState(false);
  const [viewYr,setViewYr]=useState(null);
  const [yrChs,setYrChs]=useState({});
  const [showPro,setShowPro]=useState(false);
  const [anim,setAnim]=useState(false);
  const [yearRewards,setYearRewards]=useState({});
  const [lastYr,setLastYr]=useState(null);
  const [showYrRewardEdit,setShowYrRewardEdit]=useState(false);
  const [yrRewardDraft,setYrRewardDraft]=useState("");
  const [proWaitlist,setProWaitlist]=useState(false);
  const [proEmail,setProEmail]=useState("");
  const initDone=useRef(false);

  const calcAge=(dobStr)=>{
    if(!dobStr) return null;
    const t=new Date(),d=new Date(dobStr);
    let a=t.getFullYear()-d.getFullYear();
    const m=t.getMonth()-d.getMonth();
    if(m<0||(m===0&&t.getDate()<d.getDate()))a--;
    return a;
  };
  const curAge = calcAge(dob);
  const clampAge = (a) => Math.max(5, Math.min(18, a));
  const effAge = startAge || (curAge !== null ? clampAge(curAge) : 10);

  // Init main challenges only once on first load or when categories/startAge change
  useEffect(()=>{
    if(viewYr !== null) return; // don't touch main when viewing a year
    const init={},idx={};
    selCats.forEach(c=>{
      // preserve existing custom/selected challenges
      if(chs[c] && initDone.current) { init[c]=chs[c]; idx[c]=mainIdx[c]||0; return; }
      const o=DB[c]?.[effAge]||[];
      idx[c]=0;
      if(o.length>0) init[c]={...o[0],custom:false};
    });
    setChs(init);
    setMainIdx(idx);
    initDone.current=true;
  },[selCats,effAge]);

  const go=(n)=>{setAnim(true);setTimeout(()=>{setS(n);setAnim(false);window.scrollTo(0,0);},120);};
  const togCat=(id)=>setSelCats(p=>p.includes(id)?(p.length<=3?p:p.filter(c=>c!==id)):[...p,id]);

  const cycle=(catId,dir)=>{
    const age=viewYr||effAge;const o=DB[catId]?.[age]||[];if(o.length<=1)return;
    const idxState=viewYr?yrIdx:mainIdx;
    const setIdx=viewYr?setYrIdx:setMainIdx;
    const setter=viewYr?setYrChs:setChs;
    const c=idxState[catId]||0;
    const n=dir==='next'?(c+1)%o.length:(c-1+o.length)%o.length;
    setter(ch=>({...ch,[catId]:{...o[n],custom:false}}));
    setIdx(p=>({...p,[catId]:n}));
  };
  const custom=(catId,t,d)=>{(viewYr?setYrChs:setChs)(p=>({...p,[catId]:{t,d,custom:true}}));};
  const togDone=(c)=>setDone(p=>({...p,[c]:!p[c]}));
  const doneCount=Object.values(done).filter(Boolean).length;
  const pct=selCats.length>0?(doneCount/selCats.length)*100:0;
  const bday=()=>{if(!dob)return null;const t=new Date(),d=new Date(dob),b=new Date(t.getFullYear(),d.getMonth(),d.getDate());if(b<t)b.setFullYear(t.getFullYear()+1);return Math.ceil((b-t)/(864e5));};

  const initYr=(age)=>{
    const init={},idx={};
    selCats.forEach(c=>{const o=DB[c]?.[age]||[];idx[c]=0;if(o.length>0)init[c]={...o[0],custom:false};});
    setYrChs(init);setYrIdx(idx);setViewYr(age);go(YRDET);
  };

  const S=css;

  // DOB validation: if child is outside 5-18 range, show helpful message
  const dobValid = curAge !== null && curAge >= 1 && curAge <= 25;
  const ageOutOfRange = curAge !== null && (curAge < 5 || curAge > 18);

  return(
    <div style={S.app}><div style={{...S.cont,opacity:anim?0:1,transform:anim?'translateY(6px)':'none',transition:'all 0.12s'}}>

    {s===W&&<div style={S.center}>
      <div style={{textAlign:'center',marginBottom:32}}>
        <div style={{fontSize:48,marginBottom:8}}>🎯</div>
        <h1 style={{fontSize:32,fontWeight:800,color:'#1A1A1A',letterSpacing:'-1px',margin:'0 0 6px'}}>ReadyBy18</h1>
        <p style={{fontSize:15,color:'#888',margin:0}}>Life skills. One birthday at a time.</p>
      </div>
      <div style={{width:'100%',marginBottom:28}}>
        {["8 skill categories — practical to empathy","Age-appropriate challenges, ages 5 to 18","Customise everything to your family","Track progress & celebrate milestones"].map((f,i)=><div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'8px 0'}}><span style={{color:'#27AE60',fontWeight:700,fontSize:16}}>✓</span><span style={{fontSize:14,color:'#444'}}>{f}</span></div>)}
      </div>
      <button style={S.btn} onClick={()=>go(DOB)}>Get Started — It's Free</button>
      <p style={{fontSize:12,color:'#AAA',marginTop:10,textAlign:'center'}}>Free to start. Takes 2 minutes.</p>
    </div>}

    {s===DOB&&<div style={S.pg}>
      <Bar n={1} tot={5} back={()=>go(W)}/>
      <h2 style={S.h2}>Tell us about your child</h2>
      <p style={S.sub}>We'll build age-appropriate challenges just for them.</p>
      <div style={S.fld}><label style={S.lbl}>Child's first name</label><input style={S.inp} placeholder="e.g. Rose" value={name} onChange={e=>setName(e.target.value)}/></div>
      <div style={S.fld}><label style={S.lbl}>Date of birth</label><input style={S.inp} type="date" value={dob} onChange={e=>setDob(e.target.value)}/>
        {curAge!==null&&curAge>=0&&<p style={{fontSize:14,color:'#E67E22',margin:'8px 0 0'}}>{name||'They'}{name?' is':'\u2019re'} currently <strong>{curAge} years old</strong></p>}
        {ageOutOfRange&&curAge<5&&<p style={{fontSize:12,color:'#888',margin:'4px 0 0'}}>ReadyBy18 starts at age 5. You can set it up now and challenges will be ready!</p>}
        {ageOutOfRange&&curAge>18&&<p style={{fontSize:12,color:'#888',margin:'4px 0 0'}}>Designed for ages 5–18, but you can still build a challenge plan to catch up on skills.</p>}
      </div>
      <button style={{...S.btn,opacity:name.trim()&&dob&&dobValid?1:0.4}} disabled={!name.trim()||!dob||!dobValid} onClick={()=>{setSA(clampAge(curAge));go(AGE);}}>Next</button>
    </div>}

    {s===AGE&&<div style={S.pg}>
      <Bar n={2} tot={5} back={()=>go(DOB)}/>
      <h2 style={S.h2}>What age should challenges begin?</h2>
      <p style={S.sub}>{name} is {curAge}. Start at any age — there's no wrong answer.</p>
      <div style={{textAlign:'center',padding:'12px 0',marginBottom:16}}>
        <span style={{fontSize:52,fontWeight:800,color:'#E67E22',display:'block',marginBottom:8}}>{effAge}</span>
        <input type="range" min={5} max={18} value={effAge} onChange={e=>setSA(+e.target.value)} style={{width:'100%',accentColor:'#E67E22',height:32}}/>
        <div style={{display:'flex',justifyContent:'space-between',marginTop:2}}><span style={{fontSize:12,color:'#999'}}>5</span><span style={{fontSize:12,color:'#999'}}>18</span></div>
        {effAge<curAge&&<p style={{fontSize:13,color:'#888',marginTop:10,fontStyle:'italic'}}>Starting earlier? {name} can catch up on earlier years at their own pace.</p>}
      </div>
      <button style={S.btn} onClick={()=>go(CAT)}>Next: Choose Skill Areas</button>
    </div>}

    {s===CAT&&<div style={S.pg}>
      <Bar n={3} tot={5} back={()=>go(AGE)}/>
      <h2 style={S.h2}>Pick {name}'s skill areas</h2>
      <p style={S.sub}>Choose at least 3. Each adds one challenge per birthday year.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:10,marginBottom:14}}>
        {CATS.map(c=>{const on=selCats.includes(c.id);return(
          <button key={c.id} style={{...S.catCard,borderColor:on?c.color:'#E5E5E5',background:on?c.color+'10':'#FAFAFA'}} onClick={()=>togCat(c.id)}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:5}}>
              <span style={{fontSize:24}}>{c.icon}</span>
              <div style={{width:20,height:20,borderRadius:5,border:`2px solid ${on?c.color:'#CCC'}`,background:on?c.color:'transparent',display:'flex',alignItems:'center',justifyContent:'center'}}>
                {on&&<span style={{color:'#FFF',fontSize:12,fontWeight:700}}>✓</span>}
              </div>
            </div>
            <span style={{fontSize:13,fontWeight:700,color:on?c.color:'#555'}}>{c.name}</span>
            <span style={{fontSize:10,color:'#999',marginTop:1}}>{c.cap}</span>
          </button>
        );})}
      </div>
      <p style={{textAlign:'center',fontSize:12,color:'#999',marginBottom:14}}>{selCats.length}/8 selected (min 3)</p>
      <button style={S.btn} onClick={()=>go(INSTR)}>Next</button>
    </div>}

    {s===INSTR&&<div style={S.pg}>
      <Bar n={4} tot={5} back={()=>go(CAT)}/>
      <div style={{background:'#FAFAFA',borderRadius:16,padding:'24px 20px',marginBottom:20,border:'1px solid #EEE'}}>
        <h2 style={{...S.h2,textAlign:'center',marginBottom:6}}>How it works</h2>
        <p style={{...S.sub,textAlign:'center',marginBottom:20}}>You're about to review {name}'s Year {effAge} challenges.</p>
        {[["👀","Review each challenge — we've picked age-appropriate defaults"],["🔄","Tap Prev/Next for alternatives, or write your own"],["🏆","Set a birthday reward — the prize for completing all challenges"],["✅","Tick them off through the year as your child completes each one"]].map(([icon,txt],i)=>(
          <div key={i} style={{display:'flex',gap:12,alignItems:'flex-start',marginBottom:14}}>
            <span style={{fontSize:20,minWidth:28,textAlign:'center'}}>{icon}</span>
            <p style={{fontSize:13,color:'#555',lineHeight:1.5,margin:0}}>{txt}</p>
          </div>
        ))}
        <p style={{fontSize:12,color:'#AAA',textAlign:'center',margin:'12px 0 0'}}>Nothing is locked in — change everything later.</p>
      </div>
      <button style={S.btn} onClick={()=>go(CHAL)}>Review Year {effAge} Challenges</button>
    </div>}

    {s===CHAL&&<div style={S.pg}>
      <Bar n={5} tot={5} back={()=>go(INSTR)}/>
      <h2 style={S.h2}>{name}'s Year {effAge} Challenges</h2>
      <p style={S.sub}>Swap alternatives or write your own for each category.</p>
      <div style={{display:'flex',flexDirection:'column',gap:14,marginBottom:20}}>
        {selCats.map(catId=>{const cat=CATS.find(c=>c.id===catId);const ch=chs[catId];const opts=DB[catId]?.[effAge]||[];const idx=mainIdx[catId]||0;
        if(!ch)return null;return <ChCard key={catId} cat={cat} ch={ch} opts={opts} idx={idx} onCycle={d=>cycle(catId,d)} onCustom={(t,d)=>custom(catId,t,d)}/>;
        })}
      </div>
      <button style={S.btn} onClick={()=>go(REW)}>Next: Set the Birthday Reward</button>
    </div>}

    {s===REW&&<div style={S.pg}>
      <Bar n={5} tot={5} back={()=>go(CHAL)}/>
      <h2 style={S.h2}>Set the reward 🎉</h2>
      <p style={S.sub}>What does {name} earn for completing all challenges before their birthday?</p>
      <div style={{background:'#FFF9F0',border:'2px solid #E67E22',borderRadius:14,padding:18,marginBottom:18}}>
        <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:12}}><span style={{fontSize:26}}>🏆</span><span style={{fontSize:16,fontWeight:700,color:'#E67E22'}}>Birthday Reward</span></div>
        <textarea style={{...S.inp,resize:'none',lineHeight:1.5}} value={reward} onChange={e=>setRew(e.target.value)} rows={2}/>
        <p style={{fontSize:11,color:'#999',margin:'4px 0 0'}}>Shown prominently to {name} as motivation</p>
      </div>
      <div style={{marginBottom:20}}>
        <p style={{fontSize:11,fontWeight:600,color:'#888',marginBottom:6}}>Ideas:</p>
        <div style={{display:'flex',flexWrap:'wrap',gap:5}}>
          {["$100 shopping day — no questions asked","A special experience day","Choose the holiday destination","Extra screen time for a month","Redecorate your room"].map((r,i)=><button key={i} style={S.chip} onClick={()=>setRew(r)}>{r}</button>)}
        </div>
      </div>
      <button style={S.btn} onClick={()=>go(DASH)}>Done — See Dashboard</button>
      <p style={{fontSize:11,color:'#AAA',marginTop:8,textAlign:'center'}}>You can change the reward later</p>
    </div>}

    {s===DASH&&<div style={{padding:'16px 0 40px'}}>
      <div style={{padding:'0 20px',marginBottom:14}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
          <div>
            <h2 style={{fontSize:22,fontWeight:800,color:'#1A1A1A',margin:0}}>{name}'s Challenges</h2>
            <p style={{fontSize:12,color:'#888',margin:'3px 0 0'}}>Year {effAge} {bday()!==null?`• ${bday()} days until birthday`:''}</p>
          </div>
          <button style={{background:'none',border:'none',fontSize:18,cursor:'pointer',padding:8}} onClick={()=>go(DOB)}>⚙️</button>
        </div>
      </div>
      <div style={{padding:'0 20px',marginBottom:14}}>
        <div style={{width:'100%',height:8,background:'#EEE',borderRadius:4,overflow:'hidden'}}>
          <div style={{height:'100%',borderRadius:4,transition:'width 0.5s',width:`${pct}%`,background:pct===100?'#27AE60':'#E67E22'}}/>
        </div>
        <p style={{fontSize:11,color:'#999',textAlign:'center',marginTop:3}}>{doneCount} of {selCats.length} complete</p>
      </div>
      <div style={{margin:'0 20px 14px',padding:'12px 14px',background:'#FFF9F0',border:'2px solid #F0D9B5',borderRadius:11,display:'flex',alignItems:'center',gap:10}}>
        <span style={{fontSize:24}}>🏆</span>
        <div style={{flex:1}}>
          <span style={{fontSize:9,fontWeight:700,color:'#C08B3F',textTransform:'uppercase',letterSpacing:'0.5px',display:'block'}}>Complete all to unlock:</span>
          <span style={{fontSize:13,fontWeight:700,color:'#8B6914',lineHeight:1.3}}>{reward}</span>
        </div>
      </div>
      <div style={{padding:'0 20px',display:'flex',flexDirection:'column',gap:8,marginBottom:18}}>
        {selCats.map(catId=>{const cat=CATS.find(c=>c.id===catId);const ch=chs[catId];const d=done[catId];if(!ch)return null;return(
          <div key={catId} style={{display:'flex',gap:10,padding:12,background:'#FAFAFA',borderRadius:10,borderLeft:`3px solid ${cat.color}`,opacity:d?0.6:1,alignItems:'flex-start'}}>
            <button onClick={()=>togDone(catId)} style={{width:28,height:28,minWidth:28,borderRadius:7,border:`2px solid ${d?cat.color:'#CCC'}`,background:d?cat.color:'transparent',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',marginTop:1,padding:0}}>
              {d&&<span style={{color:'#FFF',fontSize:14,fontWeight:700}}>✓</span>}
            </button>
            <div style={{flex:1}}>
              <span style={{fontSize:9,fontWeight:700,color:cat.color,background:cat.color+'15',padding:'2px 7px',borderRadius:8,display:'inline-block',marginBottom:3}}>{cat.icon} {cat.name}</span>
              <span style={{display:'block',fontSize:13,fontWeight:700,color:'#1A1A1A',textDecoration:d?'line-through':'none',lineHeight:1.3}}>{ch.t}</span>
              <span style={{display:'block',fontSize:11,color:'#888',lineHeight:1.4,marginTop:1}}>{ch.d}</span>
            </div>
          </div>
        );})}
      </div>
      {pct===100&&<div style={{margin:'0 20px 16px',padding:16,background:'#F0FFF0',border:'2px solid #27AE60',borderRadius:12,textAlign:'center'}}>
        <div style={{fontSize:24,marginBottom:4}}>🎉🏆🎉</div>
        <h3 style={{fontSize:16,fontWeight:800,color:'#27AE60',margin:'0 0 2px'}}>All challenges complete!</h3>
        <p style={{fontSize:13,color:'#444',margin:0}}>{name} earned their reward!</p>
      </div>}
      <div style={{padding:'0 20px',marginBottom:16}}>
        <button style={{...S.btn,background:'#1A1A1A'}} onClick={()=>go(YRSEL)}>📚 Build All {name}'s Challenges ({effAge}–18)</button>
        <p style={{fontSize:11,color:'#AAA',marginTop:4,textAlign:'center'}}>Set challenges for every birthday year in one go</p>
      </div>
      {!acct?<div style={{margin:'0 20px 16px',padding:16,background:'#F8F8F8',borderRadius:12,border:'1px solid #E5E5E5'}}>
        <h3 style={{fontSize:15,fontWeight:700,color:'#1A1A1A',margin:'0 0 4px'}}>Get notified when accounts launch</h3>
        <p style={{fontSize:12,color:'#777',margin:'0 0 10px',lineHeight:1.4}}>Be first to unlock cloud sync, multi-device access, and the Challenge Journal.</p>
        <input style={S.inp} type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)}/>
        <button style={{...S.btn,marginTop:8,opacity:email.trim()?1:0.4}} disabled={!email.trim()} onClick={()=>{if(email.trim()){fetch('https://formspree.io/f/xgolpjap',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:email,child_name:name,child_age:curAge,start_age:effAge,categories:selCats.join(', '),type:'general_waitlist'})}).catch(()=>{});setAcct(true);if(!proEmail)setProEmail(email);}}}>Join the Waitlist</button>
      </div>
      :<div style={{margin:'0 20px 16px',padding:14,background:'#F0FFF0',borderRadius:10,border:'1px solid #C8E6C9'}}>
        <span style={{display:'block',fontSize:13,color:'#27AE60',fontWeight:600,marginBottom:4}}>✓ You're on the waitlist!</span>
        <span style={{display:'block',fontSize:12,color:'#555',lineHeight:1.4}}>We'll notify you when account creation launches. In the meantime, your child's challenges are saved on this device.</span>
      </div>}
      <div style={{margin:'0 20px 16px'}}>
        <div style={{padding:16,background:'#FAFAFA',borderRadius:12,border:'1px solid #E5E5E5'}}>
          <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:14}}>
            <span style={{fontSize:11,fontWeight:800,color:'#E67E22',background:'#FFF3E0',padding:'3px 10px',borderRadius:14}}>⭐ PRO</span>
            <span style={{fontSize:13,fontWeight:600,color:'#555'}}>Premium Features</span>
          </div>
          <div style={S.proR}>
            <div style={{flex:1}}>
              <span style={{display:'block',fontSize:13,fontWeight:600,color:'#555'}}>📸 The Challenge Journal</span>
              <span style={{display:'block',fontSize:11,color:'#E67E22',fontWeight:600,marginTop:1}}>Build a memory book for their 18th!</span>
              <span style={{display:'block',fontSize:10,color:'#999',marginTop:3,lineHeight:1.4}}>Add photos & notes to each challenge. Builds into a printable keepsake.</span>
            </div>
            <span style={{fontSize:16,opacity:0.35}}>🔒</span>
          </div>
          <div style={S.proR}>
            <div style={{flex:1}}>
              <span style={{display:'block',fontSize:13,fontWeight:600,color:'#555'}}>👨‍👩‍👧‍👦 Multiple Children</span>
              <span style={{display:'block',fontSize:11,color:'#E67E22',fontWeight:600,marginTop:1}}>Add unlimited child profiles</span>
            </div>
            <span style={{fontSize:16,opacity:0.35}}>🔒</span>
          </div>
          <div style={S.proR}>
            <div style={{flex:1}}>
              <span style={{display:'block',fontSize:13,fontWeight:600,color:'#555'}}>🔔 Smart Reminders</span>
              <span style={{display:'block',fontSize:11,color:'#E67E22',fontWeight:600,marginTop:1}}>Never miss a milestone!</span>
              <div style={{display:'flex',gap:4,marginTop:5,flexWrap:'wrap'}}>
                {['Custom email reminders','Quarterly progress report','1-month birthday alert','1-week birthday alert'].map((p,i)=><span key={i} style={S.pill}>{p}</span>)}
              </div>
            </div>
            <span style={{fontSize:16,opacity:0.35}}>🔒</span>
          </div>
          <div style={{...S.proR,borderBottom:'none',paddingBottom:0}}>
            <div style={{flex:1}}>
              <span style={{display:'block',fontSize:13,fontWeight:600,color:'#555'}}>📄 Printable Challenge Pages</span>
              <span style={{display:'block',fontSize:11,color:'#E67E22',fontWeight:600,marginTop:1}}>Print & pin to your child's wall</span>
            </div>
            <span style={{fontSize:16,opacity:0.35}}>🔒</span>
          </div>
          <button style={{...S.btn,marginTop:16,background:'linear-gradient(135deg,#E67E22,#D35400)'}} onClick={()=>setShowPro(true)}>See Premium Plans</button>
        </div>
      </div>
      <div style={{padding:'0 20px'}}><button style={{width:'100%',padding:12,fontSize:13,fontWeight:600,background:'transparent',color:'#888',border:'1px solid #DDD',borderRadius:10,cursor:'pointer',fontFamily:'inherit'}} onClick={()=>go(CHAL)}>✏️ Edit Year {effAge} Challenges</button></div>
    </div>}

    {s===YRSEL&&<div style={S.pg}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:20,paddingTop:6}}>
        <button style={S.bk} onClick={()=>go(DASH)}>←</button>
        <h2 style={{...S.h2,margin:0,flex:1}}>All Challenge Years</h2>
      </div>
      <p style={S.sub}>Tap a year to review and customise {name}'s challenges.</p>
      <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:8,marginBottom:20}}>
        {Array.from({length:19-effAge},(_,i)=>effAge+i).map(age=>(
          <button key={age} style={{padding:'16px 14px',background:age===effAge?'#FFF3E0':'#FAFAFA',border:`2px solid ${age===effAge?'#E67E22':'#E5E5E5'}`,borderRadius:10,cursor:'pointer',fontFamily:'inherit',textAlign:'left'}} onClick={()=>initYr(age)}>
            <span style={{display:'block',fontSize:20,fontWeight:800,color:age===effAge?'#E67E22':'#1A1A1A'}}>Year {age}</span>
            <span style={{fontSize:11,color:age===effAge?'#E67E22':'#999'}}>{age===effAge?'Current year':'Tap to customise'}</span>
          </button>
        ))}
      </div>
    </div>}

    {s===YRDET&&<div style={S.pg}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:20,paddingTop:6}}>
        <button style={S.bk} onClick={()=>{setViewYr(null);go(YRSEL);}}>←</button>
        <h2 style={{...S.h2,margin:0,flex:1}}>Year {viewYr}</h2>
      </div>
      <p style={S.sub}>Customise {name}'s challenges for age {viewYr}.</p>
      <div style={{display:'flex',flexDirection:'column',gap:14,marginBottom:20}}>
        {selCats.map(catId=>{const cat=CATS.find(c=>c.id===catId);const ch=yrChs[catId];const opts=DB[catId]?.[viewYr]||[];const idx=yrIdx[catId]||0;
        if(!ch)return null;return <ChCard key={catId} cat={cat} ch={ch} opts={opts} idx={idx} onCycle={d=>cycle(catId,d)} onCustom={(t,d)=>custom(catId,t,d)}/>;
        })}
      </div>
      <button style={S.btn} onClick={()=>{setLastYr(viewYr);setShowYrRewardEdit(false);setYrRewardDraft(yearRewards[viewYr]||reward);setViewYr(null);go(YRREW);}}>Next: Set Year {viewYr} Reward</button>
    </div>}

    {s===YRREW&&<div style={S.pg}>
      <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:20,paddingTop:6}}>
        <button style={S.bk} onClick={()=>go(YRSEL)}>←</button>
        <h2 style={{...S.h2,margin:0,flex:1}}>Year {lastYr} Reward</h2>
      </div>
      <div style={{background:'#FFF9F0',border:'2px solid #F0D9B5',borderRadius:14,padding:18,marginBottom:20}}>
        <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:10}}><span style={{fontSize:24}}>🏆</span><span style={{fontSize:15,fontWeight:700,color:'#E67E22'}}>Current reward</span></div>
        <p style={{fontSize:14,fontWeight:600,color:'#8B6914',margin:0,lineHeight:1.4}}>{yearRewards[lastYr]||reward}</p>
      </div>
      <button style={{...S.btn,background:'#27AE60',marginBottom:10}} onClick={()=>{setYearRewards(p=>({...p,[lastYr]:yearRewards[lastYr]||reward}));go(YRSEL);}}>
        ✓ Same Reward — Keep It
      </button>
      <button style={{...S.btn,background:'#FFF',color:'#1A1A1A',border:'2px solid #E5E5E5',marginBottom:16}} onClick={()=>setShowYrRewardEdit(true)}>
        ✏️ Set a Different Reward
      </button>
      {showYrRewardEdit&&<div style={{marginBottom:16}}>
        <textarea style={{...S.inp,resize:'none',lineHeight:1.5,marginBottom:8}} value={yrRewardDraft} onChange={e=>setYrRewardDraft(e.target.value)} rows={2} placeholder="e.g. A special day out — your choice"/>
        <div style={{display:'flex',flexWrap:'wrap',gap:4,marginBottom:10}}>
          {["$100 shopping day","A special experience day","Choose the holiday destination","Extra screen time for a month","Redecorate your room"].map((r,i)=><button key={i} style={S.chip} onClick={()=>setYrRewardDraft(r)}>{r}</button>)}
        </div>
        <button style={S.btn} onClick={()=>{if(yrRewardDraft.trim()){setYearRewards(p=>({...p,[lastYr]:yrRewardDraft}));setShowYrRewardEdit(false);go(YRSEL);}}}>Save Reward</button>
      </div>}
      <p style={{fontSize:11,color:'#AAA',textAlign:'center'}}>You can change rewards anytime</p>
    </div>}

    {showPro&&<div style={S.ov} onClick={()=>setShowPro(false)}><div style={S.mod} onClick={e=>e.stopPropagation()}>
      <span style={{fontSize:12,fontWeight:800,color:'#E67E22',background:'#FFF3E0',padding:'3px 12px',borderRadius:16,display:'inline-block',marginBottom:12}}>⭐ PRO</span>
      <h3 style={{fontSize:18,fontWeight:800,color:'#1A1A1A',margin:'0 0 4px'}}>ReadyBy18 Pro</h3>
      <p style={{fontSize:13,color:'#777',margin:'0 0 16px',lineHeight:1.4}}>Everything to raise capable, confident kids.</p>
      {[["📸","Challenge Journal — photos & notes that build into a printable memory book for their 18th birthday"],["👨‍👩‍👧‍👦","Unlimited child profiles"],["📊","Quarterly progress report emailed to you"],["🔔","Custom email reminders for parent & child"],["🎂","1-month & 1-week birthday deadline alerts"],["📄","Printable challenge pages for each year"]].map(([i,t],n)=><div key={n} style={{display:'flex',gap:10,padding:'6px 0',alignItems:'flex-start'}}><span style={{fontSize:16,minWidth:22}}>{i}</span><span style={{fontSize:13,color:'#444',lineHeight:1.4}}>{t}</span></div>)}
      <div style={{display:'flex',flexDirection:'column',gap:8,margin:'16px 0'}}>
        <div style={S.pc}><span style={{fontSize:20,fontWeight:800,color:'#1A1A1A'}}>$9.99</span><span style={{fontSize:12,color:'#888'}}>/year</span></div>
        <span style={{textAlign:'center',fontSize:11,color:'#CCC'}}>or</span>
        <div style={{...S.pc,borderColor:'#E67E22'}}><span style={{fontSize:20,fontWeight:800,color:'#1A1A1A'}}>$29.99</span><span style={{fontSize:12,color:'#888'}}>lifetime</span><span style={{position:'absolute',top:-7,right:8,background:'#E67E22',color:'#FFF',fontSize:9,fontWeight:700,padding:'2px 7px',borderRadius:6}}>Best Value</span></div>
      </div>
      {!proWaitlist?<>
        <div style={{marginBottom:10}}><input style={S.inp} type="email" placeholder="your@email.com" value={proEmail} onChange={e=>setProEmail(e.target.value)}/></div>
        <button style={{...S.btn,opacity:proEmail.trim()?1:0.4}} disabled={!proEmail.trim()} onClick={()=>{if(proEmail.trim()){fetch('https://formspree.io/f/xpqjogpk',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email:proEmail,child_name:name,child_age:curAge,type:'pro_waitlist'})}).catch(()=>{});setProWaitlist(true);}}}>Join the Pro Waitlist</button>
        <p style={{fontSize:11,color:'#AAA',textAlign:'center',margin:'6px 0 0'}}>Be first to access when Pro launches</p>
      </>:<div style={{padding:14,background:'#F0FFF0',borderRadius:10,border:'1px solid #C8E6C9',marginTop:4}}>
        <span style={{display:'block',fontSize:13,color:'#27AE60',fontWeight:600,marginBottom:3}}>✓ You're on the Pro waitlist!</span>
        <span style={{display:'block',fontSize:12,color:'#555',lineHeight:1.4}}>We'll email {proEmail} when Premium features go live.</span>
      </div>}
      <button style={{background:'none',border:'none',fontSize:12,color:'#999',cursor:'pointer',fontFamily:'inherit',padding:10,width:'100%',textAlign:'center',marginTop:4}} onClick={()=>setShowPro(false)}>Close</button>
    </div></div>}

    </div></div>
  );
}

function Bar({n,tot,back}){return(
  <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:20,paddingTop:6}}>
    <button style={css.bk} onClick={back}>←</button>
    <div style={{display:'flex',gap:4}}>{Array.from({length:tot},(_,i)=><div key={i} style={{width:i<n?18:7,height:6,borderRadius:3,background:i<n?'#E67E22':'#DDD',transition:'all 0.3s'}}/>)}</div>
    <div style={{width:36}}/>
  </div>
);}

function ChCard({cat,ch,opts,idx,onCycle,onCustom}){
  const [ed,setEd]=useState(false);
  const [t,sT]=useState("");
  const [d,sD]=useState("");
  if(ed)return(
    <div style={{...css.cc,borderLeftColor:cat.color}}>
      <span style={{fontSize:10,fontWeight:700,color:cat.color,background:cat.color+'15',padding:'2px 8px',borderRadius:12,display:'inline-block',marginBottom:8}}>{cat.icon} {cat.name}</span>
      <input style={{...css.inp,borderColor:'#E67E22',fontWeight:600,marginBottom:4}} placeholder="Title" value={t} onChange={e=>sT(e.target.value)}/>
      <textarea style={{...css.inp,resize:'vertical',lineHeight:1.4,marginBottom:6}} placeholder="Description..." value={d} onChange={e=>sD(e.target.value)} rows={2}/>
      <div style={{display:'flex',gap:6}}>
        <button style={{background:'#E67E22',color:'#FFF',border:'none',borderRadius:8,padding:'8px 18px',fontSize:13,fontWeight:600,cursor:'pointer',fontFamily:'inherit'}} onClick={()=>{if(t.trim()){onCustom(t,d);setEd(false);}}}>Save</button>
        <button style={{background:'#EEE',color:'#555',border:'none',borderRadius:8,padding:'8px 18px',fontSize:13,fontWeight:600,cursor:'pointer',fontFamily:'inherit'}} onClick={()=>setEd(false)}>Cancel</button>
      </div>
    </div>
  );
  return(
    <div style={{...css.cc,borderLeftColor:cat.color}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:6}}>
        <span style={{fontSize:10,fontWeight:700,color:cat.color,background:cat.color+'15',padding:'2px 8px',borderRadius:12}}>{cat.icon} {cat.name}</span>
        <span style={{fontSize:10,color:'#AAA'}}>{idx+1}/{opts.length}</span>
      </div>
      <h3 style={{fontSize:15,fontWeight:700,color:'#1A1A1A',margin:'0 0 3px'}}>{ch.t}</h3>
      <p style={{fontSize:12,color:'#666',lineHeight:1.45,margin:'0 0 10px'}}>{ch.d}</p>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div style={{display:'flex',gap:5}}>
          <button style={css.nb} onClick={()=>onCycle('prev')} disabled={opts.length<=1}>← Prev</button>
          <button style={css.nb} onClick={()=>onCycle('next')} disabled={opts.length<=1}>Next →</button>
        </div>
        <button style={{background:'none',border:'none',fontSize:11,cursor:'pointer',color:'#E67E22',fontWeight:600,fontFamily:'inherit',padding:'4px 0'}} onClick={()=>{sT(ch.t);sD(ch.d);setEd(true);}}>✏️ Write your own</button>
      </div>
    </div>
  );
}

const css={
  app:{minHeight:'100vh',background:'#F5F3EE',fontFamily:"'Source Sans 3','Segoe UI',system-ui,sans-serif",display:'flex',justifyContent:'center'},
  cont:{width:'100%',maxWidth:460,minHeight:'100vh',background:'#FFF',boxShadow:'0 0 30px rgba(0,0,0,0.06)'},
  center:{display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',minHeight:'100vh',padding:'36px 24px'},
  pg:{padding:'16px 20px 36px'},
  h2:{fontSize:22,fontWeight:800,color:'#1A1A1A',margin:'0 0 4px',letterSpacing:'-0.3px',lineHeight:1.2},
  sub:{fontSize:13,color:'#888',margin:'0 0 20px',lineHeight:1.4},
  fld:{marginBottom:16},
  lbl:{display:'block',fontSize:12,fontWeight:600,color:'#555',marginBottom:5},
  // 16px font minimum prevents iOS auto-zoom on focus
  inp:{width:'100%',padding:'11px 12px',fontSize:16,border:'2px solid #E5E5E5',borderRadius:9,outline:'none',fontFamily:'inherit',boxSizing:'border-box',background:'#FAFAFA'},
  btn:{width:'100%',padding:'14px',fontSize:15,fontWeight:700,background:'#E67E22',color:'#FFF',border:'none',borderRadius:11,cursor:'pointer',fontFamily:'inherit'},
  bk:{background:'none',border:'none',fontSize:20,cursor:'pointer',padding:'6px 10px',color:'#333',width:40,minHeight:44},
  catCard:{border:'2px solid',borderRadius:10,padding:'14px 12px 12px',cursor:'pointer',textAlign:'left',transition:'all 0.15s',display:'flex',flexDirection:'column',fontFamily:'inherit',background:'none',minHeight:44},
  cc:{background:'#FAFAFA',borderRadius:11,padding:'14px',borderLeft:'4px solid'},
  nb:{background:'#FFF',border:'1px solid #DDD',borderRadius:7,padding:'6px 14px',fontSize:12,cursor:'pointer',fontFamily:'inherit',color:'#555',fontWeight:600,minHeight:36},
  chip:{display:'inline-block',background:'#F5F5F5',border:'1px solid #E5E5E5',borderRadius:16,padding:'6px 14px',fontSize:12,cursor:'pointer',fontFamily:'inherit',color:'#555'},
  proR:{display:'flex',alignItems:'flex-start',gap:10,padding:'12px 0',borderBottom:'1px solid #EEE'},
  pill:{fontSize:10,color:'#AAA',background:'#F0F0F0',padding:'3px 9px',borderRadius:10,border:'1px solid #E5E5E5'},
  ov:{position:'fixed',top:0,left:0,right:0,bottom:0,background:'rgba(0,0,0,0.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:100,padding:16},
  mod:{background:'#FFF',borderRadius:16,padding:'24px 20px',maxWidth:380,width:'100%',maxHeight:'90vh',overflowY:'auto'},
  pc:{display:'flex',alignItems:'baseline',gap:4,padding:'12px 18px',border:'2px solid #E5E5E5',borderRadius:9,justifyContent:'center',position:'relative',boxSizing:'border-box'},
};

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

addCh("practical",5,[["Tie your own shoelaces","Learn to tie a proper bow knot. Practice until you can do it without help every morning."],["Make your own bed","Sheets, duvet, pillow in place every morning before breakfast. One full week."],["Get dressed for the weather","Check the weather, pick appropriate clothes, and dress yourself each morning for a week."]]);
addCh("practical",6,[["Pack your own school bag","Each night before school, pack everything you need: lunch, water bottle, hat, books. Two weeks."],["Set and clear the dinner table","Learn where plates, cutlery, glasses go. Set before dinner and clear after. One week."],["Water the garden","Take responsibility for watering specific plants twice a week for a month. Notice what they need."]]);
addCh("practical",7,[["Keep your room tidy for a week","Clothes in hamper, toys away, desk clear — every day for a full week. No reminders."],["Sort the recycling","Learn what goes in recycling, compost, and waste. Sort the household recycling for a month."],["Unpack and put away groceries","Help carry groceries in and put each item in the correct pantry or fridge spot."]]);
addCh("practical",8,[["Load and unload the dishwasher","Load correctly, add detergent, choose cycle, unload when done. Every night for a week."],["Use basic hand tools","Safely use a hammer, screwdriver, and tape measure. Hang a picture frame on the wall."],["Sweep and mop a floor","Proper technique: sweep first, then mop. Clean the kitchen floor weekly for a month."]]);
addCh("practical",9,[["Do a full load of laundry","Sort darks and lights, choose cycle, wash, hang or tumble dry, fold, put away."],["Change a lightbulb","Learn which bulbs go where. Change one safely (power off first) and dispose of the old one."],["Iron a school shirt","Set up the iron safely, press a shirt with no creases, and pack the iron away."]]);
addCh("practical",10,[["Clean the bathroom properly","Scrub toilet, sink, shower, and mirror. Mop the floor. Full clean once a week for a month."],["Basic sewing repair","Thread a needle, sew a button back on, and repair a small tear. Fix something from your wardrobe."],["Wash the car","Start to finish: rinse, soap, scrub wheels, rinse again, dry. No missed spots."]]);
addCh("practical",11,[["Mow the lawn","Operate mower safely: check fuel/charge, mow in rows, edge borders, clean up clippings."],["Walk to school alone","First lead the way with an adult trailing. Then do it completely solo for a week."],["Assemble flat-pack furniture","Follow written instructions, organise all parts first, complete the full build."]]);
addCh("practical",12,[["Catch public transport alone","Plan a route, buy ticket, ride solo. First shadowed by parent, then fully independent."],["Fix a bike puncture","Remove the wheel, find the puncture, patch or replace the tube, reassemble."],["Polish and care for shoes","Clean, condition, and polish leather shoes properly. Maintain school shoes for a term."]]);
addCh("practical",13,[["Paint a room","Prep surfaces, tape edges, roller and brush technique, two coats, full clean up."],["Basic plumbing repair","Unblock a drain with a plunger, learn how to turn off water mains, change a tap washer."],["Set up a tent","Lay groundsheet, assemble poles, peg out, attach fly. Pack everything away properly."]]);
addCh("practical",14,[["Tie practical knots","Learn bowline, clove hitch, and trucker\\'s hitch. Secure a load to a roof rack."],["Jump-start a car","Know the correct cable order, safety precautions, and procedure. Talk through then do it."],["Home maintenance basics","Learn the schedule: check smoke alarms, clean gutters, replace filters, test safety switch."]]);
addCh("practical",15,[["Navigate with a paper map","Complete a bushwalk using only a topographic map and compass. No phone GPS."],["Change a car tyre","Jack, loosen, remove, replace, tighten in star pattern, lower. Start to finish."],["Plan and host an event","Invitations, RSVPs, venue, food, drinks, activities. Manage the full event yourself."]]);
addCh("practical",16,[["Manage a home for a weekend","All meals, cleaning, pet care, bins, locking up. Parents completely away."],["Basic electrical safety","Read the fuse box labels, reset a tripped circuit, test safety switches. Know when to call a sparkie."],["Service a car","Check and top up oil, coolant, brake fluid, tyre pressure. Replace wiper blades."]]);
addCh("practical",17,[["Power tools mastery","Safely use a drill and circular saw. Pre-drill timber, cut to length, clamp, screw, drill masonry."],["Fix a running toilet","Diagnose the issue. Replace flapper valve, adjust float, or replace fill valve."],["Build a piece of furniture","Design something simple, source timber, measure, cut, assemble from raw materials."]]);
addCh("practical",18,[["Organise a multi-day camp trip","Choose destination, build packing list, plan meals, pack the car, lead the group."],["Set up your first apartment","Create a full checklist: connect utilities, source furniture, stock kitchen, buy cleaning supplies and tools."],["Complete a home repair project","Identify something that needs fixing in the house. Research, source materials, and repair it yourself."]]);
addCh("financial",5,[["Recognise coins and notes","Identify every Australian coin and note. Sort a jar of mixed coins and count the total."],["Save for something small","Choose a small toy. Save coins in a jar each week. Count your savings every Sunday."],["Pay at a shop","Hand over the money at the register, wait for change, and count it with a parent."]]);
addCh("financial",6,[["Earn pocket money","Do extra chores to earn pocket money. Keep a chart tracking what you earned each week."],["Needs vs wants","List 10 things you\\'d like. Sort them into needs and wants. Discuss the difference with a parent."],["Check your change","Buy something small with cash. Before leaving the shop, check you got the right change."]]);
addCh("financial",7,[["Set a savings goal","Choose something to save for. Calculate how many weeks it will take. Track your progress on a chart."],["Compare prices at the shops","Find 3 versions of the same product at the supermarket. Work out which is best value."],["Give to a cause","Set aside part of your pocket money for charity each week. Choose where it goes and explain why."]]);
addCh("financial",8,[["Run a mini business","Make something to sell (lemonade, crafts, baked goods). Calculate costs, set a price, and count your profit."],["Create a weekly budget","Split your pocket money into Save, Spend, and Give jars. Stick to the plan for a month."],["Understand interest","Put savings in a jar. Parent adds 10% each week. Track how it grows and see compounding in action."]]);
addCh("financial",9,[["Shop for dinner on a budget","Get $30 and a dinner recipe. Buy all ingredients and stay under budget."],["Understand a household bill","Sit with a parent and go through a real electricity or water bill. Understand every line."],["Start a small business","Create a product or service to sell. Track every dollar of income and expense for a month."]]);
addCh("financial",10,[["Save $100","Through pocket money, chores, or business earnings. Track every deposit in a savings diary."],["Comparison shop online","Research the best deal for a family purchase. Compare at least 3 retailers. Present your findings."],["Understand tax basics","Learn what tax is, why we pay it, and where it goes. Calculate GST on 5 household items."]]);
addCh("financial",11,[["Earn $50 in a month","Through chores, odd jobs, or a small venture. Negotiate fair rates. Track all earnings."],["Understand opportunity cost","Before your next purchase, write down 3 other things you could do with that money. Choose wisely."],["Calculate the real cost of wants","Pick 3 things you want to buy. Work out how many hours of chores or work each one costs you."]]);
addCh("financial",12,[["Run a shop and track profit","Create a product, advertise, sell. Track all sales, costs, and profit in a simple spreadsheet."],["Negotiate a purchase","At a market or garage sale, respectfully negotiate a better price. Reflect on what worked."],["Understand compound interest","Use a spreadsheet to model $1,000 growing at 7% over 10, 20, and 30 years. Discuss the results."]]);
addCh("financial",13,[["Plan a family day on a budget","Given a strict budget, plan a full day out. Track every expense. Come in under budget and keep half the savings."],["Research insurance basics","Learn what car, home, and health insurance are. Why people need them. What happens without them."],["Earn from two sources","Have two different income sources in one month. Compare which pays more per hour of effort."]]);
addCh("financial",14,[["Buy and sell second-hand","Sell something you no longer use online or at a market. Buy something second-hand. Record the savings vs new."],["Understand credit and debt","Learn how credit cards work: interest rates, minimum payments, and how debt compounds. Calculate an example."],["Write a one-page business plan","Choose a business idea. Define your market, pricing, costs, and expected profit on one page."]]);
addCh("financial",15,[["Open your own bank account","Set up an account with separate save and spend sub-accounts. Understand fees and interest rates."],["Understand superannuation","Learn what super is, how employer contributions work, compound growth, and why starting early matters."],["Read a company\\'s financials","Find a public company\\'s annual report. Identify revenue, expenses, and profit. Present a summary."]]);
addCh("financial",16,[["Invest in shares","Research a company, write down your reasoning, discuss with a parent, and make a small investment."],["Build a monthly budget","Create a real monthly budget from job income. Track against it for 3 months. Adjust as needed."],["Track all expenses in a spreadsheet","Record every dollar you spend for a full month in a spreadsheet. Categorise each expense. Identify where you could have saved and set a target for next month."]]);
addCh("financial",17,[["Lodge your own tax return","Gather your payment summary and bank interest. Lodge your tax return online via myTax."],["Understand mortgages","Learn principal, interest, LVR, fixed vs variable rates. Use a calculator to model repayments."],["Create a 5-year financial plan","Map out expected income, expenses, savings, and investments for the next 5 years."]]);
addCh("financial",18,[["Audit the family bills","Review electricity, water, phone, and grocery spending. Find at least $100/year in savings."],["Read and understand a contract","Read a real contract (phone plan, lease, or employment). Identify key terms, obligations, and exit clauses."],["Create a net worth statement","List all your assets and liabilities. Calculate your net worth. Set a 5-year target."]]);
addCh("life",5,[["Learn your full name and address","Memorise your full name, your parents\\' names, and your home address. Recite them from memory."],["Cross the road safely","Stop at the kerb, look both ways, listen for traffic, and cross only when it\\'s safe. Practice for a week."],["Ask a safe adult for help","Know who safe adults are (teacher, police officer, shop worker). Practice asking for help politely."]]);
addCh("life",6,[["Tell the time","Read both analogue and digital clocks to the nearest 5 minutes. Tell the time 5 times a day for a week."],["Order food at a restaurant","Read the menu, choose what you want, and order from the waiter yourself."],["Know the emergency number","Memorise 000. Practice calmly explaining an emergency: your name, where you are, what happened."]]);
addCh("life",7,[["Write and post a letter","Write a letter to a grandparent or relative. Address the envelope, add a stamp, and walk to the post box."],["Introduce yourself properly","Shake hands, make eye contact, say \\'Hello, my name is...\\' Practice with 3 new adults."],["Use a phone for emergencies","Unlock a phone, dial 000, and calmly state your name, location, and the problem. Role-play 3 times."]]);
addCh("life",8,[["Pack your own suitcase","For a trip away, choose appropriate clothes, toiletries, and entertainment. Pack it all yourself."],["Read a street map","Navigate a short walk using only a paper street map. No phone allowed."],["Resolve a disagreement with words","When you disagree with someone, use words to explain your feelings and find a solution together."]]);
addCh("life",9,[["Stay home alone for 1 hour","Know the rules: don\\'t open the door to strangers, no stove, know how to reach a parent. Stay calm."],["Plan a family weekend activity","Research options, plan the details, organise what\\'s needed, and present the plan to the family."],["Write a thank-you note","After receiving a gift, write a thoughtful thank-you note within 48 hours and deliver it."]]);
addCh("life",10,[["Catch public transport with a friend","Plan the route, buy tickets, manage transfers, and arrive on time. No adults."],["Manage your own schedule","Use a planner to track all activities, homework, and commitments for a full month."],["Resolve a conflict independently","When a conflict arises, listen to the other person, express your feelings, and find a compromise without adult help."]]);
addCh("life",11,[["Memorise key family details","Know by heart: your full name and DOB, both parents\\' full names and mobile numbers, and home address."],["Navigate your neighbourhood","Draw a map of your neighbourhood from memory, including streets, landmarks, and key locations."],["Make a doctor\\'s appointment","Call the surgery, explain what you need, book an appointment, and attend it. Know your Medicare details."]]);
addCh("life",12,[["Go shopping alone","Walk to a nearby shop, buy what\\'s needed, pay, check your change, and walk home independently."],["Create a homework system","Design a weekly homework schedule. Prioritise by due date. Complete everything on time for a month."],["Return or exchange a purchase","Take an item back to a shop yourself. Explain the issue to the staff, handle the process, and get the refund or exchange."]]);
addCh("life",13,[["Handle an emergency scenario","Role-play 3 emergencies: house fire, someone choking, a minor accident. Know exactly what to do in each."],["Write a formal email","Write a properly structured email to a business or teacher. Include greeting, clear request, and polite sign-off."],["Manage your own laundry for a month","Full responsibility: sort, wash, dry, fold, put away. No reminders from anyone."]]);
addCh("life",14,[["Navigate a long journey alone","Plan and complete a long trip with multiple transfers. Manage timetables and connections yourself."],["Manage a personal project","Choose a 4-week project. Set milestones and deadlines. Complete it on schedule."],["Order and pay at a café independently","Go to a café alone. Order, wait, pay, and manage the social interaction confidently."]]);
addCh("life",15,[["Apply for a job","Write a CV and cover letter. Apply for a real position. Attend the interview."],["Complete a first aid course","Take a certified course covering CPR, wound care, and defibrillator use."],["Travel to an unfamiliar place","Navigate to somewhere you\\'ve never been using public transport. No help from anyone."]]);
addCh("life",16,[["Plan and book a family holiday","Research, compare, and book transport, accommodation, and activities for the whole family."],["Register for government services","Set up your MyGov account. Link Medicare and Tax. Understand how to access government services."],["Understand a rental lease","Read a real rental lease agreement. Identify your rights, obligations, bond terms, and notice periods."]]);
addCh("life",17,[["Give a speech to the family","Write and deliver a 5-minute speech on \\'My Life So Far\\' to the whole family. Practice public speaking."],["Handle a bureaucratic process","Complete a real process independently: apply for a passport, renew a licence, or similar."],["Mentor someone younger","Regularly help a younger person with school, confidence, or skills for at least a month."]]);
addCh("life",18,[["Live independently for a week","Handle all your own meals, cleaning, transport, and budget for a full week. Parents completely hands-off."],["Create a 5-year life plan","Map out the next 5 years: career direction, education, finances, health goals, and personal priorities."],["Complete a physical endurance challenge","Train for and complete something hard: a fun run, triathlon, long hike, or swim event."]]);
addCh("philosophical",5,[["Say something kind each day","Every day for a week, say something kind to a different person. Notice how they react."],["Draw what you\\'re grateful for","Draw 5 things you\\'re grateful for. Talk about each one with a parent."],["Share something you love","Pick a favourite toy or book and share it with a friend or sibling for a whole day."]]);
addCh("philosophical",6,[["Apologise and mean it","Next time you do something wrong, say sorry without being asked. Explain what you did and why it was wrong."],["Gratitude journal for a week","Each night for 7 nights, write or draw 3 things you\\'re grateful for."],["Help without being asked","Do one helpful thing each day for a week — without anyone asking you to."]]);
addCh("philosophical",7,[["Thank someone who helps you","Write a letter to a teacher, coach, or family friend thanking them for something specific they did."],["Learn about another culture","Research a culture different from yours: their food, celebrations, and values. Share what you learned."],["Discuss what fairness means","With a parent, talk about what makes something fair or unfair. Think of real examples from your life."]]);
addCh("philosophical",8,[["Write a letter to your future self","Write to yourself at age 18. What do you hope for? What do you love now? Seal it to open later."],["Practice patience for a week","Notice when you feel impatient. Stay calm and wait without complaining. Track how you go each day."],["Volunteer your time","Help an elderly neighbour, join a community event, or support a local charity for a few hours."]]);
addCh("philosophical",9,[["Argue the other side","Pick a topic you have a strong opinion on. Research the opposite view and argue it as well as you can."],["Write a forgiveness letter","Write a letter (you don\\'t have to send it) forgiving someone who upset you. Reflect on how it feels."],["Do a random kindness each day","One act of kindness every day for a week. Each one must be different."]]);
addCh("philosophical",10,[["Donate your time to a cause","Choose a cause you care about. Give 4 hours of your time. Write about what you learned."],["Do something that scares you","Choose something that frightens you (public speaking, heights, a new activity). Do it. Reflect on how it felt."],["Research how other children live","Learn about the daily life of a child in a developing country. Write about the differences and what surprised you."]]);
addCh("philosophical",11,[["Write a heartfelt thank-you letter","Think about what someone special does for you. Write them a genuine, detailed letter of thanks."],["Explore a moral dilemma","Discuss a real dilemma with a parent: \\'If you found $100 on the ground, what should you do?\\' No easy answers."],["Practice daily gratitude for 30 days","Write 3 things you\\'re grateful for every night for 30 days. Notice if your thinking changes."]]);
addCh("philosophical",12,[["Interview a grandparent about their life","Ask about their childhood, hardships, and biggest lessons. Write down what they tell you."],["Participate in a community clean-up","Organise your family to join a local clean-up day. Choose an area and make it better."],["Try radical honesty for a week","Be completely honest for 7 days — no white lies. Reflect each night on what was hard and what you learned."]]);
addCh("philosophical",13,[["Read a philosophy book and present it","Read a philosophy book for young people. Write a summary and present your 3 biggest takeaways."],["Write about someone you admire","Choose someone you know personally (not a celebrity). Write about what makes them admirable and why."],["Explore a different belief system","Research a religion or belief system different from your own. Learn their core values and practices."]]);
addCh("philosophical",14,[["Create your personal values list","Write your top 10 values in order of importance. Explain why each one matters to you."],["Study a historical injustice","Research a historical wrong deeply. What happened, why was it wrong, and what should we learn from it?"],["Write about grit and integrity","Write a reflective piece on what it means to master yourself — persistence, honesty, and self-discipline."]]);
addCh("philosophical",15,[["Lead a meaningful family discussion","Choose a meaningful topic for family dinner. Facilitate the conversation. Practice active listening."],["Examine one of your biases","Identify a bias you hold. Research the other side thoroughly. Write about how your thinking changed."],["Try meditation and reflective writing","Meditate for 15 minutes. Then write a reflective piece on a topic that matters to you."]]);
addCh("philosophical",16,[["Read a life-changing book and present it","Read a book that challenges your thinking (e.g. Dale Carnegie, Frankl, or similar). Present your top 3 lessons."],["Write your personal philosophy","In one page, write \\'What I believe and why.\\' Cover values, purpose, and how you want to live."],["Visit a different place of worship","Attend a service or visit a place of worship from a different tradition. Observe, reflect, and write about it."]]);
addCh("philosophical",17,[["Volunteer with friends for a cause","Organise a group of friends to volunteer together at a shelter, charity, or community project."],["Read a book that challenges your worldview","Choose a book you\\'d normally avoid. Read it fully. Write an honest review of how it affected your thinking."],["Have a hard but important conversation","Identify a difficult conversation you\\'ve been avoiding. Have it with honesty and compassion."]]);
addCh("philosophical",18,[["Find a cause and give to it","Identify a cause you believe in. Contribute meaningfully — your own idea, your own effort, your own money."],["Write your life philosophy","Write a comprehensive personal philosophy: your values, beliefs, goals, and how you intend to live."],["Teach a life lesson to someone younger","Identify the most important thing you\\'ve learned in life so far. Teach it to someone younger."]]);
addCh("cooking",5,[["Make a sandwich","Choose your fillings, spread the butter, assemble, and cut in half. Clean up after yourself."],["Wash and prepare fruit","Properly wash fruit under running water. Help prepare a fruit salad with a parent."],["Pour your own cereal and milk","Make your own breakfast. Eat at the table. Put your bowl in the sink when done."]]);
addCh("cooking",6,[["Make toast with toppings","Use the toaster safely. Butter your toast, add toppings, and serve to the family."],["Crack eggs cleanly","Practice cracking eggs into a bowl without getting shell in. Do 6 in a row."],["Make a smoothie","Choose fruits, measure yoghurt, blend with supervision, pour, and clean the blender."]]);
addCh("cooking",7,[["Make scrambled eggs","Crack, whisk, cook on low heat, serve on toast. Clean the kitchen when done."],["Prepare a simple salad","Wash and chop ingredients using a safe knife. At least 5 ingredients plus a simple dressing."],["Measure ingredients accurately","Practice using cups, tablespoons, and a kitchen scale. Follow a recipe measuring everything yourself."]]);
addCh("cooking",8,[["Cook pasta with sauce","Boil water safely, cook pasta al dente, make a simple sauce, drain, and serve."],["Make pancakes from scratch","Mix the batter from a recipe, cook on a pan, flip properly, and serve with toppings."],["Use the oven safely","Learn to preheat, use oven mitts, place and remove trays. Know all the safety rules."]]);
addCh("cooking",9,[["Cook a stir-fry","Prep all vegetables, heat the wok, cook protein and veg with sauce, and serve with rice."],["Bake cookies from scratch","Measure ingredients, mix dough, shape cookies, bake at the right temperature, and time them correctly."],["Pack your own lunches for a week","Plan what you\\'ll eat, prepare it each night, and pack a balanced lunch every day for a week."]]);
addCh("cooking",10,[["Cook a full breakfast","Eggs, toast, bacon or sausages, and a hot drink. Serve to the family and clean up."],["Follow a brand new recipe","Find an unfamiliar recipe, shop for ingredients, and follow it exactly. No shortcuts."],["Learn safe knife skills","Learn to safely dice an onion, julienne a carrot, and mince garlic with proper technique."]]);
addCh("cooking",11,[["Cook dinner for the family","Plan a proper dinner: protein, two vegetables, a carb. Cook, plate, and serve at a set table."],["Make soup from scratch","Choose a soup recipe, prep all ingredients, cook from start to finish, and serve with bread."],["Meal prep for 3 days","Plan and cook meals for 3 days in advance. Store them properly. Reheat and serve each day."]]);
addCh("cooking",12,[["Bake a cake from scratch","No pre-packaged mixes. Buy ingredients, measure, mix, bake, decorate, and clean up."],["Cook a dish from another culture","Choose a cuisine you\\'ve never cooked. Research a traditional recipe, source ingredients, and cook it."],["Master eggs three ways","Learn to cook eggs perfectly poached, fried, and soft-boiled. Serve each to the family."]]);
addCh("cooking",13,[["Cook a roast dinner for guests","Roast meat, roast vegetables, gravy. Set the table, serve drinks, and host properly."],["Make fresh pasta from scratch","Flour, eggs, knead, rest, roll, and cut. Make a homemade sauce to go with it."],["Master a signature dish","Choose one dish. Cook it 5 times over a month until you can make it perfectly without a recipe."]]);
addCh("cooking",14,[["Cook on a fire or barbecue","Build a safe fire or light the BBQ. Cook a full meal on coals or a hot plate. Clean and pack away."],["Bake bread from scratch","Make dough, knead, prove, shape, bake, and serve warm with butter."],["Cook a three-course dinner for guests","Plan, shop, prep, cook, plate, and serve three courses. Manage the timing across all dishes."]]);
addCh("cooking",15,[["Meal plan for a week on $100","Plan a full week of family meals within a $100 grocery budget. Shop and cook them all."],["Preserve food","Learn pickling, jam-making, or food drying. Make a full batch and store it properly."],["Create two impressive salads","Invent two substantial, delicious salads. Make them for family dinner twice each."]]);
addCh("cooking",16,[["Cook three meals on a $30 budget","Plan and cook 3 healthy, tasty meals for the family spending no more than $30 total."],["Master a cultural cuisine","Choose one cuisine. Learn and cook 3 authentic dishes from it over a month."],["Cater a family event","Prepare all the food for a gathering of 10+ people. Handle quantities, timing, and presentation."]]);
addCh("cooking",17,[["Host a full dinner party","Plan the menu, cook, and focus on hosting: drinks, conversation, clearing plates, and hospitality."],["Cook a five-course meal","Appetiser, soup, main, dessert, and cheese. Prepare and present each course properly."],["Cook a great meal from whatever\\'s available","No shopping. Use only what\\'s in the fridge and pantry to make a delicious meal."]]);
addCh("cooking",18,[["Cook over coals — slow roast or spit","Brine or marinate meat, build a coal bed, slow cook on a spit or in coals, use a thermometer, rest, and serve."],["Create your own original recipe","Invent a dish from scratch. Test it, refine it, write it down, and cook it for others."],["Cook every meal for a week","Breakfast, lunch, and dinner — entirely yourself for 7 days straight."]]);
addCh("selforg",5,[["Follow a morning routine chart","Make a picture chart of your morning routine. Follow it for a week without help."],["Put toys away after playing","Every time you finish playing, put everything back before starting something new. Two weeks."],["Choose tomorrow\\'s clothes tonight","Each school night, pick what you\\'ll wear tomorrow and lay it out ready."]]);
addCh("selforg",6,[["Follow a 3-step task without reminders","Complete 3 steps in order with no prompts: e.g. clear plate, rinse it, put it in the dishwasher."],["Manage your own school bag","Check it every morning and afternoon. Make sure everything you need is packed. Two weeks."],["Use a timer to finish tasks","Set a timer and race to complete a task (tidy room, pack bag) before it goes off."]]);
addCh("selforg",7,[["Keep a simple weekly planner","Write activities and homework in a planner. Check it every morning and afternoon for a month."],["Finish what you start","For one month, finish every task you begin before starting a new one."],["Create and maintain a study space","Set up a dedicated homework space. Keep it tidy and stocked with what you need."]]);
addCh("selforg",8,[["Do homework independently","Complete all homework for a week without any reminders. Check it yourself before handing it in."],["Track and manage screen time","Track your screen time for a week. Set a daily limit with your parents. Stick to it for a month."],["Set and achieve a weekly goal","Each Monday, set one clear goal. Work on it daily. Achieve it by Sunday."]]);
addCh("selforg",9,[["Wake up with an alarm independently","Set your own alarm. Get up, get ready, and be ready for school with zero parent help. Two weeks."],["Create and follow a chore schedule","Design a weekly chore schedule. Complete everything on time for a full month."],["Organise a messy space","Reorganise a drawer, shelf, or cupboard. Create a system. Keep it maintained for a month."]]);
addCh("selforg",10,[["Manage a personal calendar","Track all your commitments — school, sport, social — in a planner or calendar for a full term."],["Break down a big project","Take a school project and split it into daily tasks with a timeline. Deliver it on time."],["Do a digital clean-up","Organise files, photos, and apps on your devices. Delete what you don\\'t need. Create proper folders."]]);
addCh("selforg",11,[["Complete your morning routine with zero prompts","From alarm to leaving the house — absolutely no parent prompts for 2 full weeks."],["Track a habit for 30 days","Choose a positive daily habit. Track it with a checklist for 30 days. Reflect on your consistency."],["Know and prepare for your own appointments","Keep track of all your appointments (doctor, dentist, sport). Know when they are and prepare yourself."]]);
addCh("selforg",12,[["Create your own exam study schedule","Write a study timetable. Allocate time per subject. Follow it and adjust as needed."],["Declutter and donate","Sort through your belongings: keep, donate, discard. Deliver donations yourself."],["Prepare for the week every Sunday","Each Sunday, review the week ahead: pack what you need, note deadlines, plan meals or outfits. Do it for a month."]]);
addCh("selforg",13,[["Run your own schedule for a month","All commitments, all deadlines — managed entirely by you for a full month. Zero reminders."],["Set 3 quarterly goals","Choose 3 goals for the next 3 months. Set monthly milestones. Review progress each week."],["Organise your digital schoolwork","Create a proper filing system for all school notes and assignments. Maintain it for a term."]]);
addCh("selforg",14,[["Complete a multi-week personal project","Choose a project that takes 4+ weeks. Set milestones and deadlines. Deliver it."],["Build a productive morning routine","Design a morning routine that includes exercise, learning, or growth. Do it daily for 30 days."],["Learn to prioritise tasks","Use a to-do list every day. Sort tasks by urgency and importance. Do this for 2 weeks."]]);
addCh("selforg",15,[["Juggle school, a job, and life","Balance all three for a month. No missed deadlines, no missed shifts, no dropped commitments."],["Create your own productivity system","Design a personal system for managing tasks, goals, and time. Use it for a full term."],["Build a revision system for exams","Create your own method for revising across all subjects — flashcards, summaries, practice tests. Use it for a full exam period."]]);
addCh("selforg",16,[["Plan and execute a real event","Organise a fundraiser, party, or community gathering. Handle all logistics independently."],["Break a bad habit in 30 days","Identify a habit you want to change. Track triggers and patterns. Replace it over 30 days."],["Audit and secure your digital footprint","Review all online accounts. Clean up old posts, update passwords, and check privacy settings."]]);
addCh("selforg",17,[["Create an annual planner","Set academic, career, financial, and personal goals for the year. Review progress monthly."],["Handle a real setback","When something goes genuinely wrong, create a recovery plan and execute it."],["Build a portfolio of your best work","Collect your best achievements, work samples, and experiences into a portfolio for applications."]]);
addCh("selforg",18,[["Create a transition plan","Write a detailed plan for moving out: budget, accommodation, job, daily routines, and contingencies."],["Run a household for a month","Handle all bills, groceries, cleaning, and maintenance yourself. Parent oversight only."],["Do an annual review and reset","Reflect on the year: what went well, what didn\\'t, what you learned. Set goals for the year ahead."]]);
addCh("health",5,[["Brush teeth properly for 30 days","Morning and night, 2 minutes each time with a timer. Build the habit for a full month."],["Wash hands properly every time","20 seconds, between fingers, under nails. Before every meal and after the toilet. One month."],["Try 5 new fruits or vegetables","One new fruit or veg each week for 5 weeks. Rate each one and pick your favourite."]]);
addCh("health",6,[["Drink enough water every day","Carry your water bottle everywhere. Drink at least 4 glasses daily. Track on a chart for 2 weeks."],["Play outside for 1 hour daily","Active outdoor play — running, climbing, riding — for at least 1 hour every day for 2 weeks."],["Shower independently","Wash hair, body, rinse, dry, and dress yourself. Do it completely independently for a month."]]);
addCh("health",7,[["Understand the 5 food groups","Learn all 5 food groups. Create a poster. Plan one day of balanced meals using all groups."],["Manage being sick","When you have a cold, blow your nose properly, dispose of tissues, wash hands, and rest without complaining."],["Learn why sleep matters","Research how sleep helps your body and brain. Create a bedtime routine and follow it for 2 weeks."]]);
addCh("health",8,[["Exercise 3 times a week for a month","Choose an exercise you enjoy. Do it 3 times every week for a month. Track on a chart."],["Read nutrition labels","Compare 5 products at the supermarket. Identify sugar, salt, and serving sizes. Pick the healthier option."],["Learn basic wound care","Know how to clean a cut, apply antiseptic, and put on a bandage properly."]]);
addCh("health",9,[["Set and achieve a fitness goal","Choose a goal (1km run, 10 push-ups, 1-minute plank). Train for it and achieve it."],["Understand sleep hygiene","Research why sleep matters for growing bodies. Create a bedtime routine and follow it for 2 weeks."],["Prepare 3 healthy meals","Cook 3 meals that include protein, vegetables, and whole grains. Understand why each group matters."]]);
addCh("health",10,[["Understand how your body works","Learn the basics of digestion, muscles, and the immune system. Write a one-page summary."],["Run 2km without stopping","Follow a 4-week walk-run training plan. Build up until you can run 2km continuously."],["Manage your own hygiene independently","Shower, teeth, deodorant, clean clothes — all without reminders for a full month."]]);
addCh("health",11,[["Learn about puberty","Have an open conversation with a parent about body changes and what to expect. Ask your questions."],["Build a weekly exercise habit","Exercise 4+ times per week for a month. Mix up the activities to keep it interesting."],["Learn about mental health","Understand what anxiety, stress, and sadness are. Learn that asking for help is a sign of strength."]]);
addCh("health",12,[["Plan and cook 3 balanced meals","Design 3 days of meals meeting nutrition guidelines. Cook each one. Understand macronutrients."],["Learn 3 stress management techniques","Try deep breathing, journaling, and exercise for managing stress. Practice all three for a month."],["Learn first aid basics","Know how to treat burns, cuts, sprains, and nosebleeds. Know when something needs a doctor."]]);
addCh("health",13,[["Train for and run 5km","Follow a 6-8 week training plan. Build up your distance. Record your finishing time."],["Understand nutrition for energy","Learn how food affects your energy and focus. Adjust your eating for a week and track the difference."],["Audit your digital wellbeing","Track your screen time for a week. Identify which apps drain you. Set boundaries and stick to them."]]);
addCh("health",14,[["Build a balanced fitness routine","Design a weekly routine with cardio, strength, and flexibility. Follow it for 6 weeks."],["Understand consent and personal boundaries","Have an age-appropriate conversation about boundaries, consent, and respectful relationships."],["Understand when pain needs attention","Learn the difference between normal discomfort (sore muscles) and pain that needs medical attention."]]);
addCh("health",15,[["Train for and complete a fitness event","Enter a fun run, obstacle course, or charity walk. Train properly and complete it."],["Have an honest conversation about drugs and alcohol","Discuss risks, your values, and how to handle social pressure. Open and honest."],["Build a daily movement habit","15 minutes of intentional movement every morning for 30 days. Track your energy levels."]]);
addCh("health",16,[["Manage your own health appointments","Book and attend your own doctor, dentist, and any specialist appointments."],["Understand healthy relationships","Learn about respect, communication, boundaries, and trust in all types of relationships."],["Meal prep healthy lunches for a week","Plan, shop for, and prepare healthy lunches for an entire school week."]]);
addCh("health",17,[["Achieve a significant fitness goal","Set a big goal — half marathon, 50 push-ups, 1km swim. Document the training journey."],["Build a mental health toolkit","Identify your stress triggers, coping strategies, support people, and professional resources."],["Understand health insurance","Learn how Medicare works, what private cover does, and what gap payments are."]]);
addCh("health",18,[["Book and attend an annual health check","Schedule a comprehensive check-up. Understand your results. Start owning your health."],["Build a sustainable fitness lifestyle","Create a routine you genuinely enjoy and can maintain long-term. Varied and realistic."],["Create your own health file","Compile your vaccination records, allergies, medications, family history, Medicare, and insurance details."]]);
addCh("empathy",5,[["Name your feelings","Learn 5 or more emotions (happy, sad, angry, scared, excited). Each day, tell a parent which one you feel."],["Comfort a friend who is sad","When a friend is upset, ask what\\'s wrong and offer comfort. Practice being gentle."],["Listen without interrupting","When someone tells you a story, listen all the way to the end. Count to 3 before you speak."]]);
addCh("empathy",6,[["Notice how others feel","Each day for a week, observe how someone around you is feeling. Tell a parent what you noticed."],["Include someone who is left out","Notice when someone at school is alone or left out. Invite them to play or sit with you."],["Care for a pet or plant","Take full responsibility for feeding, watering, or caring for a pet or plant for 2 weeks."]]);
addCh("empathy",7,[["Write 3 kind notes","Write a kind note to a friend, a family member, and a teacher. Deliver each one and notice their reaction."],["See someone else\\'s point of view","After a disagreement, try to explain the other person\\'s side. What were they feeling and thinking?"],["Help someone without being asked","Look for moments to help each day for a week. Don\\'t wait to be told."]]);
addCh("empathy",8,[["Learn about different abilities","Research what daily life is like for someone with a disability. Think about how to be more inclusive."],["Practice active listening","In 3 conversations, focus on making eye contact, asking follow-up questions, and not interrupting."],["Use empathy in a conflict","Next time you disagree with someone, start by saying \\'I understand you feel...\\' before sharing your side."]]);
addCh("empathy",9,[["Interview someone with a different life","Talk to someone whose life is very different from yours. Ask genuine questions and listen deeply."],["Keep an empathy journal","For 2 weeks, write daily about a moment you noticed someone else\\'s feelings."],["Stand up for someone","When you see someone being treated unfairly, speak up. Even when it\\'s uncomfortable."]]);
addCh("empathy",10,[["Volunteer with people in need","Spend time at a food bank, community centre, or aged care facility. Help and listen."],["Walk in someone else\\'s shoes","Choose someone in your life. Spend a full day trying to see everything from their perspective. Write about it."],["Apologise meaningfully","Think of something you did wrong. Acknowledge specifically what you did and how it affected the other person."]]);
addCh("empathy",11,[["Befriend someone different from you","Make an effort to get to know someone you wouldn\\'t normally talk to. Have at least 3 real conversations."],["Family appreciation week","Do something thoughtful for a different family member each day for a week."],["Understand loneliness in the elderly","Research how loneliness affects older people. Visit or regularly call an elderly person for a month."]]);
addCh("empathy",12,[["Support a friend through a tough time","When a friend is struggling, show up consistently. Listen, check in, and be reliable."],["Learn about a culture in your community","Research a cultural group in your community. Attend one of their events or celebrations."],["Write a gratitude letter and deliver it","Write a heartfelt letter to someone who has made a real difference in your life. Give it to them in person."]]);
addCh("empathy",13,[["Mediate a conflict between friends","When two friends disagree, listen to both sides fairly and help them find common ground."],["Understand how starting points differ","Research how different backgrounds and circumstances affect people\\'s opportunities and outcomes."],["Respond with patience when someone is rude","When someone is rude or difficult, respond with calm and kindness instead of reacting. Practice for a week."]]);
addCh("empathy",14,[["Mentor a younger student","Help a younger student weekly for a full term — with schoolwork, confidence, or skills."],["Recognise when friends are struggling","Learn the signs that someone might not be okay. Practice asking \\'Are you okay?\\' and truly listening."],["Practice listening to understand","In 5 important conversations, focus entirely on understanding the other person — not on what you\\'ll say next."]]);
addCh("empathy",15,[["Make a leadership decision considering everyone","When leading a group decision, actively consider how it affects every person involved."],["Have a conversation with someone you find difficult","Talk to someone you\\'ve struggled to understand. Approach with curiosity, not judgment."],["Design a kindness project for strangers","Create and carry out a plan to do something kind for people you don\\'t know."]]);
addCh("empathy",16,[["Support a friend through a real crisis","Be reliable when it matters most. Show up, listen, and help them find professional support if needed."],["Research systemic disadvantage deeply","Do serious research on one issue: homelessness, indigenous disadvantage, or the refugee experience. Write about it."],["Practice genuine forgiveness","Identify a grudge you\\'re holding. Work through why you\\'re holding it. Find a way to genuinely let it go."]]);
addCh("empathy",17,[["Lead a community project that makes a real difference","Organise a project that creates tangible impact. Involve others. Measure the results."],["Take an emotional intelligence assessment","Complete a proper EQ assessment. Identify your weakest area and deliberately work on it for a month."],["Become the person others trust","Reflect honestly on whether you\\'re someone people can confide in. Work on trustworthiness and reliability."]]);
addCh("empathy",18,[["Build a genuine friendship across difference","Develop a real friendship with someone whose background, beliefs, or experience are very different from yours."],["Write your empathy philosophy","Write about how you want to treat people throughout your life. What principles will guide your relationships?"],["Design and start a pay-it-forward chain","Create a meaningful chain of kindness. Start it, participate in it, and inspire others to continue it."]]);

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

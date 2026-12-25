const G='https://github.com/SanthiyaRamanan/';
const p=(title,desc,tech,repo,highlights='',status='')=>({title,desc,tech,highlights,status,github:repo?G+repo:'',demo:'',image:''});
const t=(title,org,date,desc,link='')=>({title,org,date,desc,link,image:''});
export default {
profile:[{name:'Santhiya Ramanan',role:'Aspiring Software Developer | AI & ML',bio:'I build intelligent software, from RAG chatbots to medical imaging and IoT systems. Final-year AI & Data Science student with a 9.81 CGPA.',about:'I am a final-year AI and Data Science student at CARE College of Engineering. I turn real problems into working software, from web apps and REST APIs to machine learning models. I have interned in web design and app development, led IIC as Student President, and My projects cover RAG chatbots, blood donation, farming assistants and medical imaging. I am looking for a software developer role.',cgpa:'9.81',email:'santhiya.r.2413@gmail.com',linkedin:'https://www.linkedin.com/in/santhiya-ramanan-5b6733379',github:'https://github.com/SanthiyaRamanan',hackerrank:'https://www.hackerrank.com/profile/santhiya_r2',instagram:'https://www.instagram.com/_santhiya_24._'}],
projects:[
p('RAG Aquatic Chatbot','AI chatbot that gives context-aware aquatic information.','Python, RAG, LLM, Prompt Engineering','aqua-ocean-rag'),
p('BleedVision','Detects gastrointestinal bleeding in medical images and estimates severity.','Python, YOLO, CNN, Image Processing','','','Ongoing'),
p('LifeConnect','Blood donation platform that manages donor registrations and recipient requests.','Python, Flask, HTML, CSS, JavaScript','LifeConnect_V2'),
p('CARE','Campus achievement platform with an interactive dashboard.','Flask, Python, MySQL, JavaScript','care-app'),
p('AgroNexus','Agricultural trading platform with AI-based recommendations.','Python, Flask, Scikit-learn, MySQL','Agronexus','Commodity price tracking\nMarket analytics\nTrade recommendations'),
p('FarmSight','AI farming assistant.','Python, TensorFlow, Scikit-learn, Pandas','farmsight','Crop recommendations\nWeather insights\nYield prediction'),
p('Overon AI','IoT system that monitors bridge health using sensor data such as vibration.','IoT, Sensors','','','Ongoing')],
experience:[
t('Web Designing Intern','ProPlus Logics Solutions, Coimbatore','Jun 2026 – Jul 2026','Responsive website development, UI/UX improvements and website customization.','https://drive.google.com/file/d/13ia06jKcWRq63J-Y0GZ0zgznbPquKYbe/view'),
t('App Development Intern','Astro Web Solutions, Madurai','Jun 2025 – Jul 2025','Cross-platform mobile development and UI with Flutter and Dart.','https://drive.google.com/file/d/1e_ggSVp7ZwSKDYptwFMT54VNxcg2mzRz/view')],
skills:[
{title:'Programming & Core',items:'Python, Java, JavaScript, OOP, Data Structures, Algorithms, DBMS'},
{title:'Web & Backend',items:'HTML5, CSS3, WordPress, Flask, Spring Boot, REST APIs, JSON'},
{title:'AI & ML',items:'Machine Learning, Deep Learning, LLM, Generative AI, RAG, NLP, Computer Vision'},
{title:'Database & Tools',items:'MySQL, MongoDB, Firebase, SQL, Power BI, Tableau, Git, GitHub, VS Code, Jupyter'}],
domains:'AI & ML,Software Development,IoT,Frontend,APIs,Databases,Algorithms'.split(',').map(title=>({title})),
achievements:[
t('IIC Student President','CARE College of Engineering','2025–2026',''),
t('Organized a 24-hour National AI Hackathon','CARE-IIC','Mar 2026',''),
t('Secretary, ADSA Student Association','CARE College of Engineering','2026–2027',''),
t('Perfect 10.00 GPA','Three semesters','',''),
t('International Conference','','',''),
t('Hackathon participant','','',''),
t('Amazon Winter Hacks','Participant','','')],
certifications:[['Artificial Intelligence','IBM'],['RAG Lab','IBM'],['Machine Learning for NLP (20 hours)','AWS Academy'],['Generative AI Foundations (12 hours)','AWS Academy'],['Python and Problem Solving','HackerRank'],['MongoDB Basics for Students','MongoDB']].map(([a,b])=>t(a,b,'','','https://drive.google.com/drive/folders/1JG2ZvXVyzwe2OIy3foRiHyc3yaHyznoL')),
education:[
t('B.Tech, Artificial Intelligence and Data Science','CARE College of Engineering','2023–2027','CGPA 9.81 (through 6th semester)'),
t('Higher Secondary, 89.5% (537/600)','Little Flower Girls Higher Secondary School','2023',''),
t('SSLC, passed','Little Flower Girls Higher Secondary School','2021','')]
};

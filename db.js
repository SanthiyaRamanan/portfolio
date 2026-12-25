import {firebaseConfig as c} from './config.js';
import seed from './data.js';
const V='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
export async function connect(){
 const [a,f]=await Promise.all([import(V+'app.js'),import(V+'firestore.js')]);
 const app=a.initializeApp(c);
 return {app,f,ref:f.doc(f.getFirestore(app),'site','data')};
}
export async function load(){
 if(!c.apiKey)return seed;
 try{const {f,ref}=await connect();const s=await f.getDoc(ref);return s.exists()?s.data():seed}catch(e){console.error(e);return seed}
}
export const esc=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');

(() => {
"use strict";
const C=window.WV31_CONFIG||{};
const configured=()=>/^https:\/\/[^/]+\.supabase\.co$/i.test(C.supabaseUrl||"") && C.supabasePublishableKey && !String(C.supabasePublishableKey).includes("PASTE_");
let client=null;
if(configured() && window.supabase) client=window.supabase.createClient(C.supabaseUrl,C.supabasePublishableKey);
window.WV31={client,configured};
const $=(s,r=document)=>r.querySelector(s);
function toast(t){let x=document.createElement("div");x.className="toast";x.textContent=t;document.body.appendChild(x);setTimeout(()=>x.remove(),3000)}
window.wvToast=toast;
window.wvEsc=s=>String(s??"").replace(/[&<>\"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'\"':"&quot;","'":"&#039;"}[m]));
window.wvFmtDate=v=>{if(!v)return"—";try{return new Intl.DateTimeFormat("en-GB",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(v+"T12:00:00"))}catch{return v}};
async function profile(){if(!client)return null;const {data:{user}}=await client.auth.getUser();if(!user)return null;const {data}=await client.from("mis_users").select("role,display_name,student_id,is_active").eq("user_id",user.id).maybeSingle();return data?{...data,email:user.email,user}:null}
window.wvProfile=profile;
async function guard(){const page=(location.pathname.split("/").pop()||"index.html").toLowerCase();if(["index.html","signin.html","signup.html","setup-needed.html"].includes(page))return;
  if(!configured()){location.href="setup-needed.html";return}
  const {data}=await client.auth.getSession();if(!data.session){location.href="signin.html";return}
  const p=await profile();if(!p||p.is_active===false){await client.auth.signOut();location.href="signin.html";return}
  const n=$("#wvUserName"),r=$("#wvUserRole"),a=$("#wvUserAvatar"),ta=$("#wvTopAvatar");if(n)n.textContent=p.display_name||p.email;if(r)r.textContent=(p.role||"").toUpperCase();let ch=(p.display_name||p.email||"W").trim()[0].toUpperCase();if(a)a.textContent=ch;if(ta)ta.textContent=ch;
}
async function signout(){if(client)await client.auth.signOut();location.href="signin.html"}
document.addEventListener("DOMContentLoaded",()=>{guard();const b=$("#wvSignOut");if(b)b.onclick=signout;});
})();
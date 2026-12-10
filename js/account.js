// Account menu and profile: Supabase Auth is the source of identity.
let currentAccount = null;
const guestActions = document.querySelector('.actions').innerHTML;
function updateAccount(session){
 currentAccount=session?.user||null;
 const actions=document.querySelector('.actions');
 if(!currentAccount){actions.innerHTML=guestActions;return;}
 const name=currentAccount.user_metadata?.full_name||currentAccount.email||'Account';
 actions.innerHTML=`<a href="#support">Help</a><details class="account-menu"><summary><span class="avatar">${esc(name.slice(0,1).toUpperCase())}</span> ${esc(name)} ▾</summary><div class="account-dropdown"><small>${esc(currentAccount.email)}</small><a href="#profile">My profile</a><a href="#mycourses">My Courses</a><a href="#subscriptions">Subscriptions</a><a href="#billing">Billing &amp; Payments</a><button id="logout" class="textbutton">Logout</button></div></details>`;
 document.querySelector('#logout').onclick=async()=>{try{await API.result(API.require().auth.signOut());location.hash='home';}catch(e){alert(e.message)}};
 if(location.hash==='#profile')render();
}
function profileView(){if(!currentAccount)return '<h2>My profile</h2><p>Please sign in to view your account.</p><a href="#login">Sign In</a>';const m=currentAccount.user_metadata||{};return `<h2>My profile</h2><div class="panel"><form id="profile-form"><label>Full name<input name="name" required value="${esc(m.full_name)}"></label><label>Email<input type="email" readonly value="${esc(currentAccount.email)}"></label><label>Mobile number<input name="mobile" type="tel" value="${esc(m.mobile)}"></label><button>Save profile</button><div class="status" role="status"></div></form></div>`;}

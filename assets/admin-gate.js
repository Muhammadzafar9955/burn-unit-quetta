(function(){
  var KEY='bu_super',USER='burn.unit.admin',PASS='Za@12345far*';
  function $(s,r){return (r||document).querySelector(s)}
  function isSuper(){try{return localStorage.getItem(KEY)==='1'}catch(e){return false}}
  function css(){
    var st=document.createElement('style');
    st.textContent='body:not(.super-on) #pgAdminBtn,body:not(.super-on) #slidesAdminBtn,body:not(.super-on) #superBtn,#superBtn,body:not(.super-on) #heroPicTools,body:not(.super-on) .pg-edit,body:not(.super-on) #addBtn,body:not(.super-on) #editBtn,body:not(.super-on) #saveBtn,body:not(.super-on) #bpEditBtn,body:not(.super-on) #hrEditBtn,body:not(.super-on) #nbBell,body:not(.super-on) #superCard,body:not(.super-on) [data-act="edit"],body:not(.super-on) [data-act="del"],body:not(.super-on) .admin-badge{display:none!important}'+
      '.admin-badge{display:inline-flex;align-items:center;gap:7px;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;color:#0d2b45}.admin-badge b{display:block;font-size:11px}.admin-badge small{display:block;font-size:9px;color:#5f7a90}.admin-badge button{border:0;border-radius:6px;background:#dc2626;color:#fff;font-size:10px;padding:4px 7px;cursor:pointer;margin-left:5px}'+
      '.admin-foot{position:fixed;right:8px;bottom:4px;z-index:90;font-size:9px;color:#5a6e82;text-decoration:none;opacity:.35}.admin-foot:hover{opacity:.8}'+
      '.ag-modal{position:fixed;inset:0;z-index:900;background:rgba(8,20,36,.75);display:none;align-items:center;justify-content:center;padding:16px}.ag-modal.on{display:flex}.ag-box{width:min(360px,100%);background:#fff;border-radius:14px;padding:20px}.ag-box h3{margin:0 0 10px;color:#063D2A;font-size:18px}.ag-box label{display:block;font-size:11px;font-weight:bold;margin:10px 0 4px}.ag-box input{width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:7px;box-sizing:border-box}.ag-box button{width:100%;margin-top:12px;padding:10px;border:0;border-radius:8px;background:#063D2A;color:#fff;font-weight:bold;cursor:pointer}.ag-err{min-height:18px;color:#dc2626;font-size:12px;font-weight:bold;margin-top:8px}';
    document.head.appendChild(st);
  }
  function modal(){
    if($('#agModal'))return;
    var d=document.createElement('div');d.className='ag-modal';d.id='agModal';
    d.innerHTML='<div class="ag-box"><h3>Super Admin Login</h3><label>Username</label><input id="agUser" type="text"><label>Password</label><input id="agPass" type="password"><div class="ag-err" id="agErr"></div><button id="agGo" type="button">Login</button><button id="agCancel" type="button" style="background:#64748b">Cancel</button></div>';
    document.body.appendChild(d);
    $('#agGo').onclick=function(){
      if($('#agUser').value.trim()===USER&&$('#agPass').value.trim()===PASS){
        try{localStorage.setItem(KEY,'1')}catch(e){}
        location.href='index.html';
      }else $('#agErr').textContent='Password galat hai';
    };
    $('#agCancel').onclick=function(){d.classList.remove('on');if(location.hash.indexOf('admin')>=0)history.replaceState(null,'',location.pathname)};
  }
  function open(){modal();$('#agModal').classList.add('on');setTimeout(function(){var u=$('#agUser');if(u)u.focus()},50)}
  function badge(){
    if(!isSuper())return;
    var h=document.querySelector('header')||document.body;
    if($('.admin-badge',h))return;
    var b=document.createElement('div');b.className='admin-badge';
    b.innerHTML='<span class="av">A</span><span><b>Super Admin</b><small>burn.unit.admin</small></span><button id="agLogout" type="button">Logout</button>';
    h.appendChild(b);
    $('#agLogout').onclick=function(){try{localStorage.removeItem(KEY);localStorage.removeItem('bu_user')}catch(e){}location.href='index.html'};
  }
  function foot(){
    if($('.admin-foot'))return;
    var a=document.createElement('a');a.className='admin-foot';a.href='#admin';a.textContent='Admin';
    (document.querySelector('footer')||document.body).appendChild(a);
  }
  function logoClicks(){
    var l=document.querySelector('.brand img')||document.querySelector('.brand');
    if(!l)return;var n=0,t=0;
    l.addEventListener('click',function(){
      var now=Date.now();if(now-t>2000)n=0;t=now;n++;
      if(n>=5){n=0;open()}
    });
  }
  function init(){
    css();modal();foot();logoClicks();
    if(isSuper()){document.body.classList.add('super-on');badge()}
    if(location.hash==='#admin')open();
    window.addEventListener('hashchange',function(){if(location.hash==='#admin')open()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
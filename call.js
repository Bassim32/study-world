/* © Um Al-bnaeen Basim — Design and programming. All rights reserved. حقوق التصميم والبرمجة محفوظة للمبرمج؛ يمنع النسخ أو التعديل أو إعادة النشر أو استعمال المحتوى في تدريب أو تغذية أي نظام ذكاء اصطناعي دون إذن خطي. */(function(){
const MAX=0x6,DEFAULT_ICE=[{
  'urls':["stun:stun.l.google.com:19302","stun:stun1.l.google.com:19302","stun:stun.cloudflare.com:3478"]
}],esc=_0x88e5fa=>String(_0x88e5fa==null?'':_0x88e5fa).replace(/[&<>"']/g,_0x35bae1=>({
  '&':"&amp;",'<':"&lt;",'>':"&gt;",'\x22':"&quot;",'\x27':"&#39;"
}[_0x35bae1])),MUTE_SVG='<svg\x20viewBox=\x220\x200\x2024\x2024\x22\x20width=\x2215\x22\x20height=\x2215\x22\x20fill=\x22none\x22\x20stroke=\x22#ff6b6b\x22\x20stroke-width=\x222\x22\x20stroke-linecap=\x22round\x22\x20stroke-linejoin=\x22round\x22><path\x20d=\x22M12\x202a3\x203\x200\x200\x200-3\x203v7a3\x203\x200\x200\x200\x206\x200V5a3\x203\x200\x200\x200-3-3z\x22/><path\x20d=\x22M19\x2010v2a7\x207\x200\x200\x201-14\x200v-2M12\x2019v3M3\x203l18\x2018\x22/></svg>',okPhoto=_0x11f6ec=>typeof _0x11f6ec==="string"&&/^data:image\/(png|jpe?g|webp|gif);base64,/.test(_0x11f6ec)&&_0x11f6ec.length<0x30d40;
function create(env){
  const Net=env.Net,toast=env.toast||(()=>{}),st={
    'room':env.roomId(),'on':![],'mic':!![],'cam':![],'screen':![],'stream':null,'vtrack':null,'lstream':null,'strack':null,'peers':new Map(),'early':new Map(),'unsub':null,'q':Promise.resolve(),'joinAt':0x0,'mount':null,'busy':![],'meterT':0x0,'failed':new Map(),'warned':![],'noAuto':false,'blocked':false
  },myUid=()=>env.uid(),rtcConfig=()=>({
    'iceServers':env.iceServers&&env.iceServers()||DEFAULT_ICE,'iceCandidatePoolSize':0x2
  }),presence=()=>env.presence()||[],presOf=_0x2d668d=>presence().find(_0x31a6b5=>_0x31a6b5.uid===_0x2d668d)||{},fresh=_0x29daad=>Date.now()-(_0x29daad.lt||_0x29daad.at||0x0)<0xafc8,callers=()=>presence().filter(_0x5085ae=>_0x5085ae.call&&fresh(_0x5085ae)),vtrackNow=()=>st.screen?st.strack:st.vtrack,sigErr=_0x59bf3e=>{
    if(st.warned)return;
    st.warned=!![],toast(_0x59bf3e&&_0x59bf3e.code==='permission-denied'?"لا يعمل الصوت: انشر قواعد Firebase المحدّثة (ملف firestore.rules) ثم أعد فتح القاعة.":"تعذّر إنشاء الاتصال بين المشاركين. تحقق من الإنترنت.");
    
  },send=(_0x165934,_0x2b046f,_0x47a3ac)=>Net.rtcSend(st.room,{
    'from':myUid(),'to':_0x165934,'kind':_0x2b046f,'data':JSON.stringify(_0x47a3ac)
  }).catch(sigErr);
  let actx=null;
  const meters=new Map();
  function meterSet(_0x383363,_0x83c6e4){
    const _0x5b1f20=_0x83c6e4?_0x83c6e4.getAudioTracks().length:0x0,_0x4314cc=meters.get(_0x383363);
    if(!_0x5b1f20){
      meterDel(_0x383363);
      return;
      
    }
    if(_0x4314cc&&_0x4314cc.stream===_0x83c6e4&&_0x4314cc.n===_0x5b1f20)return;
    meterDel(_0x383363);
    try{
      actx=actx||new(window[("AudioContext")]||window.webkitAudioContext)();
      const _0x264774=actx.createMediaStreamSource(_0x83c6e4),_0x5c92f3=actx.createAnalyser();
      _0x5c92f3.fftSize=0x200,_0x264774.connect(_0x5c92f3),meters.set(_0x383363,{
        'stream':_0x83c6e4,'n':_0x5b1f20,'src':_0x264774,'an':_0x5c92f3,'buf':new Uint8Array(_0x5c92f3.fftSize)
      });
      
    }
    catch(_0x3cf7bb){}
  }
  function meterDel(_0x469e75){
    const _0x48b3b6=meters.get(_0x469e75);
    if(_0x48b3b6){
      try{
        _0x48b3b6.src.disconnect();
        
      }
      catch(_0xb32d04){}
      meters.delete(_0x469e75);
      
    }
  }
  function meterTick(){
    if(!st.mount)return;
    meters.forEach((_0x39789e,_0xc8e894)=>{
      _0x39789e.an.getByteTimeDomainData(_0x39789e.buf);let _0x6c22ca=0x0;for(let _0x541900=0x0;_0x541900<_0x39789e.buf.length;_0x541900++){
        const _0x44594c=(_0x39789e.buf[_0x541900]-0x80)/0x80;_0x6c22ca+=_0x44594c*_0x44594c;
      }
      const _0x3580d4=Math.sqrt(_0x6c22ca/_0x39789e.buf.length)>0.035,_0xb7e975=st.mount.querySelector('.ctile[data-u=\x22'+CSS.escape(String(_0xc8e894))+'\x22]');if(_0xb7e975)_0xb7e975.classList.toggle("speak",_0x3580d4);
    });
    
  }
  function dropPeer(_0x24b5a0){
    const _0xc80807=st.peers.get(_0x24b5a0);
    if(!_0xc80807)return;
    st.peers.delete(_0x24b5a0),st.early.delete(_0x24b5a0),meterDel(_0x24b5a0);
    try{
      _0xc80807.pc.ontrack=_0xc80807.pc.onicecandidate=_0xc80807.pc.onconnectionstatechange=null,_0xc80807.pc.close();
      
    }
    catch(_0xfd3293){}
    paint();
    
  }
  /* ===== v1.90.1: always-receive audio, renegotiation, autoplay unlock ===== */
  const micTrack=()=>st.stream&&st.stream.getAudioTracks()[0]||null;
  async function negotiate(p){
    /* send a new offer on an existing connection (mic added/removed). Initial offers go through callPeer. */
    if(!p.ready||p.making||st.peers.get(p.uid)!==p||p.pc.signalingState!=="stable")return;
    p.making=true;
    try{
      const o=await p.pc.createOffer();
      if(p.pc.signalingState!=="stable")return;
      await p.pc.setLocalDescription(o);
      send(p.uid,"offer",{'type':o.type,'sdp':o.sdp,'re':1});
    }
    catch(e){}
    finally{p.making=false;}
  }
  async function syncAudio(p){
    /* make the peer's audio transceiver match our mic: recvonly without a mic, sendrecv with one */
    const t=p.atx;
    if(!t)return;
    const tr=micTrack();
    try{await t.sender.replaceTrack(tr||null);}catch(e){}
    const want=tr?"sendrecv":"recvonly";
    try{if(t.direction!==want)t.direction=want;}catch(e){}
    negotiate(p);
  }
  async function answerRenegotiation(p,d){
    const pc=p.pc;
    /* glare: the impolite side ignores the other offer, the polite side yields (implicit rollback) */
    if((p.making||pc.signalingState!=="stable")&&!p.polite)return;
    try{
      await pc.setRemoteDescription({'type':d.type,'sdp':d.sdp});
      await flushIce(p);
      const a=await pc.createAnswer();
      await pc.setLocalDescription(a);
      send(p.uid,"answer",{'type':a.type,'sdp':a.sdp});
    }
    catch(e){dropPeer(p.uid);}
  }
  async function acquireMic(){
    if(!st.on||st.busy||micTrack())return;
    st.busy=true;fireChange();
    try{
      const s=await navigator.mediaDevices.getUserMedia({'audio':{'echoCancellation':true,'noiseSuppression':true,'autoGainControl':true}});
      if(!st.stream)st.stream=new MediaStream();
      s.getAudioTracks().forEach(t=>st.stream.addTrack(t));
      st.mic=true;
    }
    catch(e){toast("تعذّر الوصول إلى الميكروفون. اسمح به من إعدادات الجهاز.");}
    st.busy=false;
    for(const p of [...st.peers.values()])await syncAudio(p);
    fireChange(),paint();
  }
  function autoListen(){
    /* anyone in the room hears an ongoing call without opening a mic */
    if(st.on||st.busy||st.noAuto||!st.mount||!st.mount.isConnected)return;
    const others=callers().filter(u=>u.uid!==myUid());
    if(!others.length||others.length>=MAX-1)return;
    join(false,true);
  }
  let audBar=null;
  const unlockEvents=["pointerdown","keydown","touchend","click"];
  function playAll(){
    const vs=st.mount?[...st.mount.querySelectorAll(".ctile video")]:[];
    let bad=false;
    try{if(actx&&actx.state==="suspended")actx.resume().catch(()=>{});}catch(e){}
    /* a play() on a stream with no data yet can stay pending: do not wait for it forever */
    return Promise.race([Promise.all(vs.map(v=>{
      if(!v.srcObject||!v.paused)return null;
      try{const r=v.play();return r&&r.catch?r.catch(()=>{bad=true;}):null;}catch(e){bad=true;return null;}
    })),new Promise(r=>setTimeout(r,600))]).then(()=>{if(!bad)hideAudBar();});
  }
  function onUnlock(){
    unlockEvents.forEach(e=>document.removeEventListener(e,onUnlock,true));
    st.blocked=false;
    playAll().then(()=>{if(st.mount&&[...st.mount.querySelectorAll(".ctile video")].some(v=>v.srcObject&&v.paused&&!v.muted))showAudBar();});
  }
  function showAudBar(){
    if(!st.on)return;
    if(!st.blocked){st.blocked=true;unlockEvents.forEach(e=>document.addEventListener(e,onUnlock,true));}
    if(audBar&&audBar.isConnected)return;
    audBar=document.createElement("button");
    audBar.type="button";audBar.className="fx-audbar";audBar.dir="rtl";
    audBar.textContent="🔊 اضغط لسماع القاعة";
    audBar.style.cssText="position:fixed;left:50%;bottom:84px;transform:translateX(-50%);z-index:2147483000;padding:12px 22px;border:0;border-radius:999px;background:#f59e0b;color:#1f1300;font:700 16px/1.2 inherit;font-family:inherit;box-shadow:0 6px 24px rgba(0,0,0,.35);cursor:pointer";
    document.body.appendChild(audBar);
  }
  function hideAudBar(){
    st.blocked=false;
    unlockEvents.forEach(e=>document.removeEventListener(e,onUnlock,true));
    if(audBar){try{audBar.remove();}catch(e){}audBar=null;}
  }
  function tryPlay(v){
    /* nothing to hear yet: the next paint (after ontrack) tries again */
    if(!v.srcObject||!v.srcObject.getAudioTracks().length)return;
    try{const r=v.play();if(r&&r.catch)r.catch(e=>{if(!e||e.name==="NotAllowedError")showAudBar();});}catch(e){showAudBar();}
  }
  function newPeer(_0x19fdbe,_0xc9a5f3){
    const _0x5d83cb=new RTCPeerConnection(rtcConfig()),_0x6c10e8={
      'pc':_0x5d83cb,'stream':new MediaStream(),'pending':[],'vsender':null,'uid':_0x19fdbe,'atx':null,'ready':false,'making':false,'polite':String(myUid())>String(_0x19fdbe)
    };
    if(!_0xc9a5f3){
      /* v1.90.1: an audio m-line always exists, even with the mic closed (recvonly), so everyone hears everyone */
      const _at=_0x5d83cb.addTransceiver("audio",{
        'direction':micTrack()?"sendrecv":"recvonly"
      });
      _0x6c10e8.atx=_at;
      if(micTrack())_at.sender.replaceTrack(micTrack()).catch(()=>{});
      const _0x4cf7b7=_0x5d83cb.addTransceiver("video",{
        'direction':"sendrecv"
      });
      _0x6c10e8.vsender=_0x4cf7b7.sender;
      if(vtrackNow())_0x4cf7b7.sender.replaceTrack(vtrackNow()).catch(()=>{});
      
    }
    _0x5d83cb.onnegotiationneeded=()=>{negotiate(_0x6c10e8);};
    return _0x5d83cb.ontrack=_0x4e994c=>{
      if(!_0x6c10e8.stream.getTracks().includes(_0x4e994c.track))_0x6c10e8.stream.addTrack(_0x4e994c.track);
      paint();
      
    },_0x5d83cb.onicecandidate=_0x27e140=>{
      if(_0x27e140.candidate)send(_0x19fdbe,"ice",_0x27e140.candidate.toJSON());
      
    },_0x5d83cb.onconnectionstatechange=()=>{
      if(_0x5d83cb.connectionState==='failed'||_0x5d83cb.connectionState==="closed")st.peers.get(_0x19fdbe)===_0x6c10e8&&(st.failed.set(_0x19fdbe,Date.now()),dropPeer(_0x19fdbe),setTimeout(syncPeers,0xfa0));
      else{
        if(_0x5d83cb.connectionState==="connected")st.failed.delete(_0x19fdbe);
        paint();
        
      }
    },setTimeout(()=>{
      st.peers.get(_0x19fdbe)===_0x6c10e8&&_0x5d83cb.connectionState!=="connected"&&(st.failed.set(_0x19fdbe,Date.now()),dropPeer(_0x19fdbe),setTimeout(syncPeers,0x5dc));
    },0x61a8),st.peers.set(_0x19fdbe,_0x6c10e8),_0x6c10e8;
    
  }
  async function flushIce(_0x319fd5){
    const _0xb2a186=_0x319fd5.pending.splice(0x0);
    for(const _0xedc070 of _0xb2a186){
      try{
        await _0x319fd5.pc.addIceCandidate(_0xedc070);
        
      }
      catch(_0x4bc41a){}
    }
  }
  async function callPeer(_0x62c998){
    const _0x2087ca=newPeer(_0x62c998);
    try{
      const _0x151ce0=await _0x2087ca.pc.createOffer();
      await _0x2087ca.pc.setLocalDescription(_0x151ce0),send(_0x62c998,"offer",{
        'type':_0x151ce0.type,'sdp':_0x151ce0.sdp
      });
      
    }
    catch(_0x1259c6){
      dropPeer(_0x62c998);
      
    }
  }
  async function onSignal(_0x133a36){
    const _0x4b4b42=JSON.parse(_0x133a36.data);
    if(_0x133a36.kind==="offer"){
      const _cur=st.peers.get(_0x133a36.from);
      if(_cur&&_0x4b4b42.re){await answerRenegotiation(_cur,_0x4b4b42);return;}
      dropPeer(_0x133a36.from);
      const _0x87ce98=newPeer(_0x133a36.from,!![]);
      try{
        await _0x87ce98.pc.setRemoteDescription(_0x4b4b42);
        const _0x31fb30=_0x87ce98.pc.getTransceivers().find(_0x178e09=>_0x178e09.receiver.track.kind==="video");
        if(_0x31fb30){
          _0x31fb30.direction="sendrecv",_0x87ce98.vsender=_0x31fb30.sender;
          if(vtrackNow())await _0x31fb30.sender.replaceTrack(vtrackNow());
          
        }
        const _atx=_0x87ce98.pc.getTransceivers().find(_t=>_t.receiver.track.kind==="audio");
        if(_atx){
          _0x87ce98.atx=_atx;
          const _mt=micTrack();
          _atx.direction=_mt?"sendrecv":"recvonly";
          if(_mt)await _atx.sender.replaceTrack(_mt);
        }
        _0x87ce98.pending=(st.early.get(_0x133a36.from)||[]).splice(0x0),st.early.delete(_0x133a36.from),await flushIce(_0x87ce98);
        const _0x249e1e=await _0x87ce98.pc.createAnswer();
        _0x87ce98.ready=true;
        await _0x87ce98.pc.setLocalDescription(_0x249e1e),send(_0x133a36.from,"answer",{
          'type':_0x249e1e.type,'sdp':_0x249e1e.sdp
        });
        
      }
      catch(_0x6e288c){
        dropPeer(_0x133a36.from);
        
      }
    }
    else{
      if(_0x133a36.kind==="answer"){
        const _0x524106=st.peers.get(_0x133a36.from);
        if(_0x524106&&_0x524106.pc.signalingState==="have-local-offer")try{
          _0x524106.ready=true;
          await _0x524106.pc.setRemoteDescription(_0x4b4b42),await flushIce(_0x524106);
          
        }
        catch(_0x19a46f){
          dropPeer(_0x133a36.from);
          
        }
      }
      else{
        if(_0x133a36.kind==="ice"){
          const _0x3d61f1=st.peers.get(_0x133a36.from);
          if(_0x3d61f1&&_0x3d61f1.pc.remoteDescription)try{
            await _0x3d61f1.pc.addIceCandidate(_0x4b4b42);
            
          }
          catch(_0x25d880){}
          else{
            if(_0x3d61f1)_0x3d61f1.pending.push(_0x4b4b42);
            else{
              const _0x134a65=st.early.get(_0x133a36.from)||[];
              _0x134a65.push(_0x4b4b42),st.early.set(_0x133a36.from,_0x134a65.slice(-0x28));
              
            }
          }
        }
      }
    }
  }
  function onRtcBatch(_0x2532ae,_0x15e60b){
    if(_0x15e60b){
      sigErr(_0x15e60b);
      return;
      
    }
    _0x2532ae.sort((_0x147b84,_0x2ca4af)=>(_0x147b84.at||0x0)-(_0x2ca4af.at||0x0)).forEach(_0x5c9d72=>{
      Net.rtcDelete(st.room,_0x5c9d72.id).catch(()=>{});if(!st.on||!_0x5c9d72.from||_0x5c9d72.from===myUid())return;st.q=st.q.then(()=>onSignal(_0x5c9d72)).catch(()=>{});
    });
    
  }
  function syncPeers(){
    if(!st.on){autoListen();return;}
    const _0x24e453=callers().filter(_0x41c1ef=>_0x41c1ef.uid!==myUid()).slice(0x0,MAX-0x1),_0x44b3d6=new Set(_0x24e453.map(_0x3638a0=>_0x3638a0.uid));
    for(const _0x4d3972 of[...st.peers.keys()])if(!_0x44b3d6.has(_0x4d3972))dropPeer(_0x4d3972);
    _0x24e453.forEach(_0x136a27=>{
      if(!st.peers.has(_0x136a27.uid)&&String(myUid())<String(_0x136a27.uid))callPeer(_0x136a27.uid);
    }),paint();
    
  }
  const fireChange=()=>{
    try{
      env.onChange&&env.onChange();
      
    }
    catch(_0x561904){}
  };
  async function join(_0x3408e0,_listen){
    if(st.on||st.busy)return;
    if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){
      toast("هذا الجهاز لا يدعم الاتصال");
      return;
      
    }
    if(callers().filter(_0x5a07fd=>_0x5a07fd.uid!==myUid()).length>=MAX-0x1){
      if(!_listen)toast("الاتصال ممتلئ ("+MAX+" أشخاص كحد أقصى)");
      return;
      
    }
    st.busy=!![];
    if(!_listen)st.noAuto=false;
    try{
      if(_listen)throw 0;
      st.stream=await navigator.mediaDevices.getUserMedia({
        'audio':{
          'echoCancellation':!![],'noiseSuppression':!![],'autoGainControl':!![]
        }
      });
      
    }
    catch(_0x3f9851){
      /* no mic (denied, missing, or listen-only): still join so we can hear the room */
      st.stream=new MediaStream();
      if(!_listen)toast('تعذّر الوصول إلى الميكروفون. ستسمع القاعة فقط؛ اسمح به من إعدادات الجهاز لتتكلم.');
    }
    st.on=!![],st.mic=!!micTrack(),st.cam=![],st.screen=![],st.vtrack=null,st.joinAt=Date.now(),st.busy=![];
    try{
      await Net.rtcClear(st.room,myUid());
      
    }
    catch(_0x537572){
      sigErr(_0x537572);
      
    }
    st.unsub=Net.watchRtc(st.room,myUid(),onRtcBatch),st.meterT=setInterval(meterTick,0xfa);
    if(_0x3408e0)await setCam(!![],!![]);
    fireChange(),syncPeers(),paint();
    
  }
  function leave(){
    if(!st.on&&!st.busy)return;
    st.on=![],st.busy=![],st.noAuto=true,hideAudBar(),[...st.peers.keys()].forEach(dropPeer);
    if(st.unsub){
      try{
        st.unsub();
        
      }
      catch(_0x26f21f){}
      st.unsub=null;
      
    }[st.stream&&st.stream.getTracks(),st.vtrack&&[st.vtrack],st.strack&&[st.strack]].forEach(_0x3c95eb=>_0x3c95eb&&_0x3c95eb.forEach(_0x4cad04=>{
      try{
        _0x4cad04.stop();
      }
      catch(_0x3e3c8d){}
    })),st.stream=null,st.vtrack=null,st.lstream=null,st.strack=null,st.cam=![],st.screen=![],st.mic=!![],clearInterval(st.meterT),[...meters.keys()].forEach(meterDel),fireChange(),paint();
    
  }
  async function pushVideo(){
    for(const _0x490dd7 of st.peers.values()){
      try{
        await _0x490dd7.vsender.replaceTrack(vtrackNow()||null);
        
      }
      catch(_0x378106){}
    }
  }
  function setMic(_0x207ebc){
    st.mic=_0x207ebc;
    if(st.stream)st.stream.getAudioTracks().forEach(_0x3bced1=>{
      _0x3bced1.enabled=_0x207ebc;
    });
    fireChange(),paint();
    
  }
  async function setCam(_0x125ebd,_0x5cacd3){
    if(!st.on)return;
    if(_0x125ebd)try{
      const _0x3c1a3d=await navigator.mediaDevices.getUserMedia({
        'video':{
          'width':{
            'ideal':0x280
          },'height':{
            'ideal':0x168
          },'frameRate':{
            'ideal':0x14,'max':0x18
          }
        }
      });
      st.vtrack=_0x3c1a3d.getVideoTracks()[0x0],st.lstream=new MediaStream([st.vtrack]),st.cam=!![];
      
    }
    catch(_0x505d19){
      if(!_0x5cacd3)toast("تعذّر تشغيل الكاميرا");
      st.cam=![],st.vtrack=null,fireChange(),paint();
      return;
      
    }
    else{
      if(st.vtrack)st.vtrack.stop();
      st.vtrack=null,st.lstream=null,st.cam=![];
      
    }
    await pushVideo(),fireChange(),paint();
    
  }
  async function setScreen(_0x1e09d0){
    if(!st.on){
      await join(![]);
      if(!st.on)return;
      
    }
    if(_0x1e09d0)try{
      const _0x5d6970=await navigator.mediaDevices.getDisplayMedia({
        'video':{
          'frameRate':{
            'ideal':0xa,'max':0xf
          },'width':{
            'max':0x640
          },'height':{
            'max':0x384
          }
        },'audio':![]
      });
      st.strack=_0x5d6970.getVideoTracks()[0x0],st.strack.onended=()=>{
        if(st.screen)setScreen(![]);
        
      },st.screen=!![];
      
    }
    catch(_0xa7619b){
      toast('تعذّرت\x20مشاركة\x20الشاشة');
      return;
      
    }
    else st.strack&&(st.strack.onended=null,st.strack.stop()),st.strack=null,st.screen=![];
    await pushVideo(),fireChange(),paint();
    
  }
  function paint(){
    const _0x301a47=st.mount;
    if(!_0x301a47||!_0x301a47.isConnected)return;
    const _0x1ddd8e=[],_0x142188=presOf(myUid());
    _0x1ddd8e.push({
      'uid':myUid(),'me':!![],'name':'أنا','photo':_0x142188.photo,'call':st.on,'mic':st.on&&st.mic,'cam':st.on&&st.cam,'screen':st.on&&st.screen,'hand':!!_0x142188.hand,'stream':st.on?st.screen?null:st.cam?st.lstream:null:null,'audio':st.on?st.stream:null
    }),presence().filter(_0x379ade=>_0x379ade.uid!==myUid()&&fresh(_0x379ade)).forEach(_0x35cc03=>{
      const _0x5611c5=st.peers.get(_0x35cc03.uid);_0x1ddd8e.push({
        'uid':_0x35cc03.uid,'name':_0x35cc03.name||'…','photo':_0x35cc03.photo,'call':!!_0x35cc03.call,'mic':!!_0x35cc03.call&&_0x35cc03.mic!==![],'cam':!!_0x35cc03.cam,'screen':!!_0x35cc03.screen,'hand':!!_0x35cc03.hand,'stream':_0x5611c5?_0x5611c5.stream:null,'audio':_0x5611c5?_0x5611c5.stream:null,'status':st.on&&_0x35cc03.call?_0x5611c5?_0x5611c5.pc.connectionState==="connected"?'':"جارٍ الاتصال…":st.failed.has(_0x35cc03.uid)?"تعذّر الاتصال، أعيد المحاولة…":"جارٍ الاتصال…":''
      });
    }),(env.extras?env.extras():[]).forEach(_0x48c89a=>_0x1ddd8e.push({
      'uid':_0x48c89a.uid,'name':_0x48c89a.name,'ai':!![],'sub':_0x48c89a.sub,'photo':'','call':![],'mic':![],'cam':![],'screen':![],'stream':null
    }));
    const _0x3e3ee0=(_0x1ddd8e.find(_0x633132=>_0x633132.screen)||{}).uid,_0x2a65b3=new Set(_0x1ddd8e.map(_0x10dba5=>String(_0x10dba5.uid)));
    _0x301a47.querySelectorAll(".ctile").forEach(_0xe998b6=>{
      !_0x2a65b3.has(_0xe998b6.dataset.u)&&(meterDel(_0xe998b6.dataset.u),_0xe998b6.remove());
    });
    const _0x2d9613=_0x1ddd8e.length,_0x3b6fbb=_0x2d9613<=0x1?0x1:_0x2d9613<=0x4?0x2:_0x2d9613<=0x9?0x3:0x4;
    _0x301a47.classList.toggle("spotlight",_0x3e3ee0!=null),_0x301a47.style.setProperty("--cols",_0x3b6fbb),_0x301a47.style.setProperty("--rows",Math.ceil(_0x2d9613/_0x3b6fbb)),_0x301a47.style.setProperty('--strip',Math.max(0x4,_0x2d9613-0x1));
    let _0x2d9797=null;
    _0x1ddd8e.forEach(_0x389f86=>{
      let _0x10b45b=_0x301a47.querySelector('.ctile[data-u=\x22'+CSS.escape(String(_0x389f86.uid))+'\x22]');if(!_0x10b45b){
        _0x10b45b=document.createElement("div"),_0x10b45b.className="ctile",_0x10b45b.dataset.u=_0x389f86.uid,_0x10b45b.innerHTML='<video\x20autoplay\x20playsinline></video><div\x20class=\x22cav\x22></div><div\x20class=\x22cshare\x22>أنت\x20تشارك\x20شاشتك</div><div\x20class=\x22cname\x22><span\x20class=\x22cmic\x22></span><span\x20class=\x22ctxt\x22></span></div><span\x20class=\x22chand\x22>✋</span><button\x20type=\x22button\x22\x20class=\x22cclose\x22\x20hidden\x20aria-label=\x22إغلاق\x20التكبير\x22>✕\x20إغلاق</button><div\x20class=\x22czm\x22\x20hidden><button\x20type=\x22button\x22\x20data-z=\x22-\x22\x20aria-label=\x22تصغير\x22>−</button><button\x20type=\x22button\x22\x20data-z=\x220\x22\x20aria-label=\x22الحجم\x20الأصلي\x22>⟲</button><button\x20type=\x22button\x22\x20data-z=\x22+\x22\x20aria-label=\x22تكبير\x22>＋</button><button\x20type=\x22button\x22\x20data-z=\x22f\x22\x20aria-label=\x22ملء\x20الشاشة\x22>⛶</button></div>',_0x10b45b._z=0x1;const _0x211efb=_0x10b45b.querySelector("video"),_0x3c8944=()=>{
          _0x211efb.style.transform='scale('+_0x10b45b._z+')',_0x211efb.style.transformOrigin=(_0x10b45b._ox==null?0x32:_0x10b45b._ox)+'%\x20'+(_0x10b45b._oy==null?0x32:_0x10b45b._oy)+'%',_0x10b45b.classList.toggle("zoomed",_0x10b45b._z>0x1);
        };_0x10b45b.querySelector(".czm").onclick=_0x3fc883=>{
          const _0x1d11a8=_0x3fc883.target.closest("button");if(!_0x1d11a8)return;_0x3fc883.stopPropagation();const _0x39454c=_0x1d11a8.dataset.z;if(_0x39454c==='f'){
            if(document.fullscreenElement)document.exitFullscreen();else{
              if(_0x10b45b.requestFullscreen)_0x10b45b.requestFullscreen().catch(()=>{});
            }
            return;
          }
          _0x10b45b._z=_0x39454c==='+'?Math.min(0x5,_0x10b45b._z+0.5):_0x39454c==='-'?Math.max(0x1,_0x10b45b._z-0.5):0x1,_0x10b45b._z===0x1&&(_0x10b45b._ox=_0x10b45b._oy=0x32),_0x3c8944();
        },_0x10b45b.addEventListener('wheel',_0x196a64=>{
          if(!_0x10b45b.classList.contains("hasscr"))return;_0x196a64.preventDefault(),_0x10b45b._z=Math.max(0x1,Math.min(0x5,_0x10b45b._z+(_0x196a64.deltaY<0x0?0.25:-0.25)));const _0x1e53fe=_0x10b45b.getBoundingClientRect();_0x10b45b._ox=(_0x196a64.clientX-_0x1e53fe.left)/_0x1e53fe.width*0x64,_0x10b45b._oy=(_0x196a64.clientY-_0x1e53fe.top)/_0x1e53fe.height*0x64,_0x3c8944();
        },{
          'passive':![]
        }),_0x10b45b.addEventListener("mousemove",_0x372cf5=>{
          if(_0x10b45b._z>0x1&&_0x10b45b.classList.contains('hasscr')&&_0x372cf5.buttons===0x1){
            const _0x1cd7e0=_0x10b45b.getBoundingClientRect();_0x10b45b._ox=(_0x372cf5.clientX-_0x1cd7e0.left)/_0x1cd7e0.width*0x64,_0x10b45b._oy=(_0x372cf5.clientY-_0x1cd7e0.top)/_0x1cd7e0.height*0x64,_0x3c8944();
          }
        }),_0x10b45b.querySelector('.cclose').onclick=_0x3dbbda=>{
          _0x3dbbda.stopPropagation(),_0x10b45b.classList.remove("big"),_0x10b45b.querySelector('.cclose').hidden=!![];
        },_0x10b45b.addEventListener("click",_0x14f24e=>{
          if(_0x14f24e.target.closest('.czm,.cclose,.cmute')||!_0x10b45b.classList.contains("hasscr")||_0x10b45b.classList.contains("big"))return;_0x10b45b.classList.add('big'),_0x10b45b.querySelector(".cclose").hidden=![];
        }),_0x10b45b.addEventListener("dblclick",()=>{
          _0x10b45b.classList.contains("hasscr")&&(_0x10b45b._z=_0x10b45b._z>0x1?0x1:0x2,_0x3c8944());
        });if(!_0x389f86.me&&!_0x389f86.ai){
          const _0x2fde3e=document.createElement("button");_0x2fde3e.className="cmute",_0x2fde3e.textContent="كتم عندي",_0x2fde3e.onclick=()=>{
            const _0x262fba=_0x10b45b.querySelector("video");_0x262fba.muted=!_0x262fba.muted,_0x2fde3e.textContent=_0x262fba.muted?"إلغاء الكتم":'كتم\x20عندي';
          },_0x10b45b.appendChild(_0x2fde3e);
        }
      }
      if(_0x2d9797?_0x2d9797.nextSibling!==_0x10b45b:_0x301a47.firstChild!==_0x10b45b)_0x301a47.insertBefore(_0x10b45b,_0x2d9797?_0x2d9797.nextSibling:_0x301a47.firstChild);_0x2d9797=_0x10b45b;const _0x478308=_0x10b45b.querySelector("video"),_0x5c9a6f=(_0x389f86.cam||_0x389f86.screen)&&_0x389f86.stream&&_0x389f86.stream.getVideoTracks().length>0x0&&!(_0x389f86.me&&_0x389f86.screen);if(_0x389f86.me)_0x478308.muted=!![];if(_0x389f86.stream)_0x478308.srcObject!==_0x389f86.stream?(_0x478308.srcObject=_0x389f86.stream,tryPlay(_0x478308)):(_0x478308.paused&&!st.blocked&&!_0x389f86.me&&tryPlay(_0x478308));else{
        if(_0x478308.srcObject)_0x478308.srcObject=null;
      }
      _0x478308.style.display=_0x5c9a6f?'block':"none",_0x478308.classList.toggle("mirror",!!_0x389f86.me&&!_0x389f86.screen),_0x478308.classList.toggle('contain',!!_0x389f86.screen),_0x10b45b.classList.toggle("hasscr",!!_0x389f86.screen&&_0x5c9a6f),_0x10b45b.querySelector(".czm").hidden=!(_0x389f86.screen&&_0x5c9a6f);!_0x389f86.screen&&_0x10b45b.classList.contains('big')&&(_0x10b45b.classList.remove('big'),_0x10b45b.querySelector(".cclose").hidden=!![]);!_0x389f86.screen&&_0x10b45b._z>0x1&&(_0x10b45b._z=0x1,_0x478308.style.transform='',_0x10b45b.classList.remove("zoomed"));_0x10b45b.classList.toggle("spot",_0x389f86.uid===_0x3e3ee0),_0x10b45b.classList.toggle("novid",!_0x5c9a6f);const _0x2b44e7=_0x10b45b.querySelector(".cav");okPhoto(_0x389f86.photo)?(_0x2b44e7.style.backgroundImage='url('+_0x389f86.photo+')',_0x2b44e7.textContent=''):(_0x2b44e7.style.backgroundImage='',_0x2b44e7.textContent=String(_0x389f86.name||'?').trim()[0x0]||'?');_0x10b45b.querySelector(".cshare").style.display=_0x389f86.me&&_0x389f86.screen?'grid':"none",_0x10b45b.querySelector(".cmic").innerHTML=_0x389f86.ai?'':_0x389f86.mic?'':MUTE_SVG,_0x10b45b.querySelector(".ctxt").innerHTML=esc(_0x389f86.name)+(_0x389f86.ai?'\x20<small>'+esc(_0x389f86.sub||'ذكاء\x20اصطناعي')+"</small>":'')+(_0x389f86.status?" <small>"+esc(_0x389f86.status)+'</small>':''),_0x10b45b.querySelector(".chand").style.display=_0x389f86.hand?"block":"none";if(st.on)meterSet(_0x389f86.uid,_0x389f86.audio);else meterDel(_0x389f86.uid);
    });
    
  }
  return{
    'room':st.room,'mount'(_0x50f59b){
      st.mount=_0x50f59b,paint(),autoListen();
      
    },'flags'(){
      return{
        'call':st.on,'mic':st.mic,'cam':st.cam,'screen':st.screen
      };
      
    },'busy':()=>st.busy,'isOn'(){
      return st.on;
      
    },'onPresence'(){
      syncPeers(),paint();
      
    },'mute'(){
      if(st.on&&st.mic)setMic(![]);
      
    },'unmute'(){
      if(st.on&&!st.mic){if(micTrack())setMic(!![]);else acquireMic();}
      
    },'toggleMic'(){
      if(!st.on)return join(![]);
      if(!micTrack())return acquireMic();
      setMic(!st.mic);
      
    },'toggleCam'(){
      if(!st.on)return join(!![]);
      return setCam(!st.cam);
      
    },'toggleScreen'(){
      return setScreen(!st.screen);
      
    },'join':join,'listen':()=>join(![],!![]),'leave':leave,'repaint':paint,'destroy'(){
      leave(),st.mount=null;
      if(actx){
        try{
          actx.close();
          
        }
        catch(_0x1b485e){}
        actx=null;
        
      }
    }
  };
  
}
window.RoomCall={
  'create':create
};

}());

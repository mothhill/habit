/* Máy chủ giả cho thử giao diện 4 bạn. Kịch bản: #0 (không bạn), #1, #4 (4 bạn), #lm (có lời mời đến) */
(function(){
const SC = (location.hash || '#4').slice(1), TODAY = '2026-12-12', WK = '2026-12-08', LOG = window.__log = [];
const NAMES = ['Cô Lan','Anh Hùng','Chị Mai','Em Nam'];
const mkBan = i => ({id:'b'+i, name:NAMES[i-1], dept: i % 2 ? 'A' : 'B'});
const nCap = SC === '0' || SC === 'lm' ? 0 : SC === '1' ? 1 : 4;
const st = {caps:[], moiDi:[], moiDen: SC === 'lm' ? [{id:50, tu:{id:'b2',name:'Anh Hùng',dept:'B'}, loi_moi:'Mình cùng giữ nhịp nhé!', tao:'2026-12-10T03:00:00Z'}] : [], toi:{}, nextId:10};
for (let i = 1; i <= nCap; i++) st.caps.push({id:i, tt:'dang', ban:mkBan(i), tu:'me', nhan:'2026-12-0'+i+'T03:00:00Z', dung:null, chuoiCap: i === 1 ? 2 : 0,
  banTuan:{xpWeek:100*i, cur:i+2, p7:0.5+i/10, run:i, read:i+1, ck:i},
  gocBan:{'2026-12-09':[30,0], '2026-12-10':[0,15*(i===4?1:0)], '2026-12-11':[20,0]},
  viec:{[WK]:{ban: i === 2 ? {muc_tieu:{noi_dung:'Chạy 10 km và đọc 2 sách',luc:'2026-12-09T01:00:00Z'}} : {}, nhan: i === 3 ? [{ai:'b3', noi_dung:'Cố lên bạn ơi, tuần này mình cùng nhau nhé', muc:2, luc:'2026-12-11T05:00:00Z'}] : []}}});
const need = c => c.nhan.slice(0,10) < '2026-12-12' && !(c.dung && c.dung.slice(0,10) < '2026-12-10');
function dong(){ const live = st.caps.filter(c => c.viec[WK]), nd = live.filter(need);
  const l2 = nd.length ? (nd.every(c => c.viec[WK].nhan.some(m => m.ai === 'me')) ? 1 : 0) : (live.some(c => c.viec[WK].nhan.some(m => m.ai === 'me')) ? 1 : 3);
  return live.length ? [st.toi.muc_tieu ? 1 : 0, l2, st.toi.checkin ? 1 : 0] : null; }
function get(){ const caps = st.caps.map(c => JSON.parse(JSON.stringify(c))), c0 = caps[0] || null, d = dong(), v = {toi: st.toi, ban: c0 ? c0.viec[WK].ban : {}, nhan: c0 ? c0.viec[WK].nhan : []};
  return {wk:WK, wkTruoc:'', ngayTrongTuan:5, maxBan:4, caps, cap: c0 && {id:c0.id, ban:c0.ban, tu:c0.tu, nhan:c0.nhan, dung:c0.dung}, moiDen:st.moiDen, moiDi:st.moiDi,
    nguoi:[1,2,3,4,5,6].map(i => ({id:'b'+i, name:(NAMES[i-1] || 'Bạn '+i), dept:'A', n:0, tt: st.caps.some(c => c.ban.id === 'b'+i) ? 'la_ban' : i === 6 ? 'co_cap' : ''})),
    viec:{[WK]:v}, dong: d ? {[WK]:d} : {}, banTuan: c0 && c0.banTuan, gocBan: c0 ? c0.gocBan : {}, gocCu:{}, chuoiCap: c0 ? c0.chuoiCap : 0}; }
const H = [{code:'02',name:'Đọc mục tiêu',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'05',name:'Hỏi thăm',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'04',name:'Thể dục 30 phút',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'13',name:'Niềm tin tích cực',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'16',name:'Mục tiêu tốt đẹp',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'07',name:'Hành động mỗi ngày',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'27',name:'Tử tế',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'28',name:'Vun đắp hạnh phúc',phase:'Kết nối & bứt phá',week:1,freq:'Hằng ngày'},{code:'30',name:'Người đồng hành',phase:'Kết nối & bứt phá',week:1,freq:'Hằng tuần'},{code:'06',name:'Sinh hoạt điều độ',phase:'Xây nền',week:1,freq:'Hằng ngày'},{code:'15',name:'Tập trung, không phân tâm',phase:'Xây nền',week:1,freq:'Hằng ngày'}];
const ME = {id:'me', name:'Tuấn Anh', dept:'A', start:'2026-11-20', tier:0, work: SC === 'w' ? 1 : 0, bday:'1990-01-01', role:''};
const FN = {
  getData: () => ({me:ME, today:TODAY, habits:H, rows:{META:{plans:{'04':'Chạy bộ 3 km'+String.fromCharCode(10)+'Ăn nhiều rau mỗi bữa','28':'Viết 3 điều biết ơn mỗi tối\nLàm 1 việc nhỏ khiến mình vui mỗi ngày\nGọi điện hỏi thăm gia đình\nĐi dạo 10 phút cùng người thân'}}, 'D:2026-12-05':{h:{'28':{d:0,c:[1,0,1,0],t:{g:['Mình biết ơn vì có sức khỏe tốt','Cảm ơn bạn đã giúp mình việc ấy','Một ngày nắng thật đẹp ngoài sân'],mood:4,goi:[{ai:'Bố',n:'hỏi sức khỏe'}]}}}}}, settings:{unlockAll:true, unlockFrom:'2026-11-20'}, runNews:[], runY:null, board:{me:'me', today:TODAY, rows:[]}}),
  getBoard: () => ({me:'me', today:TODAY, rows:[]}), saveRow: (t, k) => ({ok:true, dh30: null}),
  dhGet: () => get(),
  dhMoi: (t, id, cau) => { if (st.caps.length + st.moiDi.length >= 4) throw new Error('Bạn đã có hoặc đang mời đủ 4 bạn đồng hành.'); st.moiDi.push({id:st.nextId++, toi:{id, name:id, dept:'A'}, tao:'2026-12-12T01:00:00Z'}); return get(); },
  dhTraLoi: (t, id, ok) => { const m = st.moiDen.find(x => x.id === id); st.moiDen = st.moiDen.filter(x => x.id !== id);
    if (ok && m){ if (st.caps.length >= 4) throw new Error('Bạn đã đủ 4 bạn đồng hành.'); st.caps.push({id:st.nextId++, tt:'dang', ban:m.tu, tu:m.tu.id, nhan:'2026-12-12T03:00:00Z', dung:null, chuoiCap:0, banTuan:{xpWeek:5,cur:1,p7:0.3,run:0,read:0,ck:0}, gocBan:{}, viec:{[WK]:{ban:{}, nhan:[]}}}); } return get(); },
  dhHuyMoi: (t, id) => { st.moiDi = st.moiDi.filter(x => x.id !== id); return get(); },
  dhDung: (t, id) => { const c = st.caps.find(x => x.id === id); if (!c) throw new Error('Không có bạn đồng hành này.'); c.dung = '2026-12-12T16:59:59Z'; c.tt = 'ket_thuc'; return get(); },
  dhGhi: (t, loai, nd, muc, wk, capId) => { if (String(nd).trim().length < 10) throw new Error('Viết ít nhất 10 kí tự nhé.');
    if (loai === 'muc_tieu') st.toi.muc_tieu = {noi_dung:nd, luc:new Date().toISOString()};
    else if (loai === 'checkin') st.toi.checkin = {muc, noi_dung:nd, luc:new Date().toISOString()};
    else { const c = st.caps.find(x => x.id === capId); if (!c) throw new Error('Chọn bạn để nhắn.'); c.viec[WK].nhan.push({ai:'me', noi_dung:nd, muc, luc:new Date().toISOString()}); }
    return get(); },
};
try { localStorage.clear(); localStorage.setItem('rh_token','tok'); localStorage.setItem('rh_last','me'); } catch(e){}
const of = window.fetch;
window.fetch = function(url, o){ if (String(url).indexOf('functions/v1/api') < 0) return of.apply(this, arguments);
  const b = JSON.parse(o.body), a = b.args || []; LOG.push([b.fn].concat(a.slice(1)));
  let r; try { const f = FN[b.fn]; r = {ok:true, v: f ? f.apply(null, a) : null}; } catch(e){ r = {ok:false, error:e.message}; }
  return Promise.resolve(new Response(JSON.stringify(r), {headers:{'Content-Type':'application/json'}})); };
window.__st = st;
})();

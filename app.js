/* Logika aplikasi — biasanya tidak perlu diubah */
const SELECT = {'NAMA DESA':()=>uniq('NAMA DESA'),'AGAMA':()=>AGAMA,'KEPALA KELUARGA':()=>JK};
const STR = k => TEXT[k] || SELECT[k];
// Samakan ejaan lama di data (Khatolik, KHATOLIK, Protestan, dll.)
function normAgama(v){const t=String(v||'').toLowerCase().replace(/h/g,'');
  if(!t)return '';if(t.includes('katolik')||t.includes('katolik'))return 'Katolik';
  if(t.includes('protestan')||t.includes('kristen'))return 'Kristen Protestan';
  if(t.includes('islam'))return 'Islam';if(t.includes('indu'))return 'Hindu';
  if(t.includes('bud'))return 'Buddha';if(t.includes('kongucu')||t.includes('konguc'))return 'Konghucu';return v}
const kk = r => n(r['KEPALA KELUARGA LAKI-LAKI'])?'Laki-laki':n(r['KEPALA KELUARGA PEREMPUAN'])?'Perempuan':'';

let rows=[], desa='', page=1, editId=null;
const $=id=>document.getElementById(id), n=v=>Number(v)||0;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function toast(t){const e=$('toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)}

async function api(body){
  const r = body ? await fetch(API_URL,{method:'POST',body:JSON.stringify(body)}) : await fetch(API_URL);
  const j = await r.json(); if(!j.ok) throw new Error(j.error); return j;
}

async function load(){
  try{ rows=(await api()).rows.map(r=>({...r,AGAMA:normAgama(r.AGAMA)})); fillLists(); render(); }
  catch(e){ $('list').innerHTML=`<div class="empty">Data gagal dimuat: ${esc(e.message)}. Periksa API_URL dan akses Web App.</div>`; }
}

const uniq=k=>[...new Set(rows.map(r=>r[k]).filter(Boolean))].sort();
function fillLists(){
  Object.entries(TEXT).forEach(([k,id])=>$(id).innerHTML=uniq(k).map(v=>`<option value="${esc(v)}">`).join(''));
}

function filtered(){
  const q=$('q').value.toLowerCase();
  return rows.filter(r=>(!desa||r['NAMA DESA']===desa)&&(!q||Object.values(r).join(' ').toLowerCase().includes(q)));
}

function render(){
  const all=['', ...new Set(rows.map(r=>r['NAMA DESA']).filter(Boolean))];
  $('nav').innerHTML=all.map(d=>`<button class="nav ${d===desa?'on':''}" data-d="${esc(d)}">${esc(d||'Semua desa')}<small>${d?rows.filter(r=>r['NAMA DESA']===d).length:rows.length}</small></button>`).join('');
  $('title').textContent=desa||'Semua desa';
  const f=filtered(), sum=k=>f.reduce((a,r)=>a+n(r[k]),0);
  const dis=sum('DISABILITAS FISIK')+sum('DISABILITAS SENSORIK')+sum('DISABILITAS MENTAL');
  const paket=sum('PAKET PERTANIAN')+sum('PAKET PETERNAKAN')+sum('PAKET PRIKANAN');
  $('stats').innerHTML=[['KK',sum('JUMLAH KK')],['Kepala keluarga laki-laki',sum('KEPALA KELUARGA LAKI-LAKI')],['Kepala keluarga perempuan',sum('KEPALA KELUARGA PEREMPUAN')],['Jiwa',sum('JUMLAH JIWA')],['Disabilitas',dis],['Paket diterima',paket],['Belum menerima',sum('YANG BELUM MENERIMA PAKET BANTUAN')]]
    .map(([l,v])=>`<div><b>${v.toLocaleString('id-ID')}</b><span>${l}</span></div>`).join('');
  if(!f.length){$('list').innerHTML='<div class="empty">Tidak ada data yang cocok. Ubah pencarian atau tambah data baru.</div>';return}
  const shown=f.slice(0,page*60);
  $('list').innerHTML=`<table><thead><tr>${COLS.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${
    shown.map(r=>`<tr class="r" data-id="${esc(r.ID)}">${COLS.map(c=>`<td>${c==='KEPALA KELUARGA'?esc(kk(r)):c.startsWith('PAKET')?(n(r[c])?'<span class="tag">✓ '+c.slice(6).toLowerCase()+'</span>':''):esc(r[c])}</td>`).join('')}</tr>`).join('')
  }</tbody></table>${f.length>shown.length?`<button class="btn ghost more" id="more">Tampilkan lebih banyak (${f.length-shown.length})</button>`:''}`;
}

function openForm(r){
  editId=r?r.ID:null;
  $('dlgT').textContent=r?'Ubah data penerima':'Tambah penerima';
  $('del').style.display=r?'':'none';
  const val=k=>k==='KEPALA KELUARGA'?(r?kk(r):''):k==='NAMA DESA'&&!r?desa:r?r[k]:(STR(k)?'':0);
  const field=k=>SELECT[k]
    ?`<select name="${esc(k)}" required><option value="">Pilih…</option>${SELECT[k]().map(o=>`<option ${o===val(k)?'selected':''}>${esc(o)}</option>`).join('')}</select>`
    :`<input name="${esc(k)}" ${TEXT[k]?`list="${TEXT[k]}"`:'type="number" min="0" inputmode="numeric"'} value="${esc(val(k))}">`;
  $('form').innerHTML=GROUPS.map(([g,fs])=>`<fieldset><legend>${g}</legend>${fs.map(k=>`<label>${esc(k.toLowerCase())}${field(k)}</label>`).join('')}</fieldset>`).join('');
  $('dlg').showModal();
}

async function save(){
  const data={}; new FormData($('form')).forEach((v,k)=>data[k]=STR(k)?v.trim():n(v));
  for(const k of Object.keys(SELECT)) if(!data[k]) return toast(k.toLowerCase()+' wajib dipilih');
  data['KEPALA KELUARGA LAKI-LAKI']=data['KEPALA KELUARGA']==='Laki-laki'?1:0;
  data['KEPALA KELUARGA PEREMPUAN']=data['KEPALA KELUARGA']==='Perempuan'?1:0;
  delete data['KEPALA KELUARGA'];
  $('save').disabled=true;
  try{
    if(editId){await api({action:'update',id:editId,data});Object.assign(rows.find(r=>r.ID===editId),data);toast('Data disimpan')}
    else{const j=await api({action:'create',data});rows.unshift({...data,ID:j.id});toast('Data ditambahkan')}
    $('dlg').close(); fillLists(); render();
  }catch(e){toast('Gagal: '+e.message)} finally{$('save').disabled=false}
}

async function del(){
  if($('del').dataset.confirm!=='1'){$('del').dataset.confirm='1';$('del').textContent='Yakin hapus?';return}
  try{await api({action:'delete',id:editId});rows=rows.filter(r=>r.ID!==editId);$('dlg').close();render();toast('Data dihapus')}
  catch(e){toast('Gagal: '+e.message)}
}

$('nav').onclick=e=>{const b=e.target.closest('.nav');if(b){desa=b.dataset.d;page=1;render()}};
$('list').onclick=e=>{if(e.target.id==='more'){page++;return render()}const tr=e.target.closest('tr.r');if(tr)openForm(rows.find(r=>r.ID===tr.dataset.id))};
$('q').oninput=()=>{page=1;render()};
$('add').onclick=()=>openForm(null);
$('save').onclick=save; $('cancel').onclick=()=>$('dlg').close(); $('del').onclick=del;
$('dlg').addEventListener('close',()=>{$('del').dataset.confirm='';$('del').textContent='Hapus'});
document.title=APP_TITLE;
$('appTitle').textContent=APP_TITLE;
$('sideLabel').textContent=SIDEBAR_LABEL;
load();

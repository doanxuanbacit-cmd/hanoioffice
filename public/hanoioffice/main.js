/* ====================== DATA (CMS-ready model) ====================== */
const DISTRICTS = [
  {name:"Hoàn Kiếm",slug:"hoan-kiem",count:55},{name:"Cầu Giấy",slug:"cau-giay",count:100},
  {name:"Ba Đình",slug:"ba-dinh",count:49},{name:"Đống Đa",slug:"dong-da",count:72},
  {name:"Hai Bà Trưng",slug:"hai-ba-trung",count:55},{name:"Thanh Xuân",slug:"thanh-xuan",count:55},
  {name:"Nam Từ Liêm",slug:"nam-tu-liem",count:46},{name:"Bắc Từ Liêm",slug:"bac-tu-liem",count:14},
  {name:"Tây Hồ",slug:"tay-ho",count:23},{name:"Long Biên",slug:"long-bien",count:16},
  {name:"Hà Đông",slug:"ha-dong",count:27},{name:"Hoàng Mai",slug:"hoang-mai",count:8}
];
const STREETS = ["Duy Tân","Phạm Hùng","Lê Đức Thọ","Trần Duy Hưng","Trung Kính","Láng Hạ","Kim Mã","Liễu Giai","Bà Triệu","Trần Hưng Đạo","Lý Thường Kiệt","Nguyễn Chí Thanh","Tố Hữu","Khuất Duy Tiến","Võ Chí Công"];

const AMEN = ["Lễ tân chuyên nghiệp","Thang máy tốc độ cao","Điều hòa trung tâm","Hầm để xe","Hệ thống PCCC","An ninh 24/7","Máy phát điện dự phòng","Khu vực ăn uống","Camera giám sát"];
const buildingNames = ["Diamond Tower","Skyline Center","Capital Plaza","Golden Park Tower","Indochina Hub","Lotus Office","Riverbank Tower","Emerald Building","Hanoi Trade Center","Metro Office","Pearl Tower","Sunrise Plaza","Horizon Building","Crystal Office","Vista Tower"];

function rnd(a,b){return Math.floor(Math.random()*(b-a+1))+a}
const OFFICES = (typeof window!=="undefined" && window.__OFFICES__ && window.__OFFICES__.length)
  ? window.__OFFICES__
  : (function(){
const arr=[];
for(let i=0;i<24;i++){
  const d=DISTRICTS[rnd(0,DISTRICTS.length-1)];
  const st=STREETS[rnd(0,STREETS.length-1)];
  const cls=["A","B","C"][rnd(0,2)];
  const price=cls==="A"?rnd(28,40):cls==="B"?rnd(18,28):rnd(12,18);
  arr.push({
    id:i+1,
    name:buildingNames[i%buildingNames.length]+(i>=buildingNames.length?" II":""),
    slug:"toa-nha-"+(i+1),
    district:d.name,street:st,
    address:rnd(1,200)+" "+st+", "+d.name+", Hà Nội",
    cls:cls,price:price,
    area:rnd(80,800),
    serviceFee:rnd(4,9),
    floors:rnd(10,35),basement:rnd(2,5),elevators:rnd(3,8),
    ceiling:(2.7+Math.random()*0.6).toFixed(1),
    parking:["Ô tô + xe máy","Xe máy","Ô tô riêng"][rnd(0,2)],
    hours:"7:00 - 22:00 (T2-T7)",
    handover:["Hoàn thiện cơ bản","Bàn giao thô","Có sẵn nội thất"][rnd(0,2)],
    avail:Math.random()>0.2?1:0,
    views:rnd(50,2000),
    featured:Math.random()>0.6,
    amen:[...AMEN].sort(()=>0.5-Math.random()).slice(0,6)
  });
}
  return arr;
})();

const PARTNERS=["TechPark","Capital Land","Sun Group","BRG Holdings","Hanoi Tower","Indochina","Vinhomes","Sovico","FLC Estate","TNR Group","CapitaLand","Gelex"];
const PROJECTS=[
  {logo:"TC",client:"Công ty công nghệ",area:"Cầu Giấy",size:"320 m²",need:"Văn phòng cho đội ngũ kỹ sư 35 người, gần trục công nghệ.",solution:"Tòa hạng B trên đường Duy Tân, hoàn thiện cơ bản.",result:"Tiết kiệm 12% chi phí thuê so với phương án ban đầu."},
  {logo:"FB",client:"Doanh nghiệp tài chính",area:"Hoàn Kiếm",size:"480 m²",need:"Văn phòng hạng A khu trung tâm, hình ảnh thương hiệu cao cấp.",solution:"Tòa hạng A phố Lý Thường Kiệt, view hồ.",result:"Ký hợp đồng 5 năm với chính sách ưu đãi 2 tháng miễn phí."},
  {logo:"SU",client:"Startup mở rộng",area:"Nam Từ Liêm",size:"260 m²",need:"Mở rộng từ 15 lên 40 nhân sự trong 6 tháng.",solution:"Văn phòng linh hoạt khu Mỹ Đình, có thể mở rộng tầng.",result:"Bàn giao trong 10 ngày, sẵn sàng vận hành ngay."},
  {logo:"ED",client:"Công ty giáo dục",area:"Đống Đa",size:"210 m²",need:"Văn phòng kết hợp lớp học, chi phí hợp lý.",solution:"Tòa hạng B/C đường Láng Hạ, gần trường học.",result:"Giảm 18% tổng chi phí vận hành mặt bằng."},
  {logo:"RO",client:"Văn phòng đại diện",area:"Ba Đình",size:"150 m²",need:"Văn phòng đại diện công ty nước ngoài, vị trí sang trọng.",solution:"Tòa hạng A khu Liễu Giai - Kim Mã.",result:"Hoàn tất thủ tục pháp lý đại diện trong 2 tuần."},
  {logo:"LG",client:"Công ty logistics",area:"Long Biên",size:"600 m²",need:"Văn phòng kết hợp kho vận, chi phí tối ưu.",solution:"Tòa nhà nguyên căn khu Long Biên.",result:"Tối ưu 25% chi phí so với thuê 2 mặt bằng riêng."}
];
const BLOG_CATS=["Tất cả","Kinh nghiệm thuê văn phòng","Thị trường văn phòng Hà Nội","Pháp lý văn phòng","Nội thất văn phòng","Phong thủy văn phòng","Góc hành chính nhân sự"];
const BLOGS=[
  {cat:"Kinh nghiệm thuê văn phòng",title:"Văn phòng hạng A là gì? Tiêu chí xếp hạng văn phòng",desc:"Phân biệt văn phòng hạng A, B, C qua vị trí, kỹ thuật, dịch vụ và tiêu chuẩn bàn giao."},
  {cat:"Kinh nghiệm thuê văn phòng",title:"Chi phí thuê văn phòng gồm những gì?",desc:"Bóc tách giá thuê, phí dịch vụ, phí ngoài giờ, gửi xe và VAT để so sánh chính xác."},
  {cat:"Kinh nghiệm thuê văn phòng",title:"Quy trình thuê văn phòng nhanh, gọn, hiệu quả",desc:"5 bước từ xác định nhu cầu đến ký hợp đồng và bàn giao mặt bằng."},
  {cat:"Nội thất văn phòng",title:"Cách tính diện tích thuê văn phòng",desc:"Công thức ước tính diện tích theo số nhân sự, phòng họp và khu chức năng."},
  {cat:"Pháp lý văn phòng",title:"Những điều cần lưu ý trước khi ký hợp đồng thuê",desc:"Các điều khoản quan trọng về giá, gia hạn, đặt cọc và chi phí phát sinh."},
  {cat:"Thị trường văn phòng Hà Nội",title:"Nên thuê văn phòng ở Cầu Giấy hay Nam Từ Liêm?",desc:"So sánh hai khu vực công nghệ sôi động nhất phía Tây Hà Nội."}
];

/* ====================== RENDER ====================== */
// district selects + mega + locations
function fmtPrice(v){return v.toLocaleString('vi-VN')}
const dOpts = DISTRICTS.map(d=>`<option value="${d.name}">${d.name}</option>`).join('');
['hsDistrict','fDistrict','lfDistrict'].forEach(id=>document.getElementById(id).insertAdjacentHTML('beforeend',dOpts));
document.getElementById('fStreet').insertAdjacentHTML('beforeend',STREETS.map(s=>`<option value="${s}">${s}</option>`).join(''));
// slugify (khớp với offices-data.ts) để link sang trang đường thật
function hnoSlug(x){return x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');}
document.getElementById('megaDistrict').innerHTML=DISTRICTS.map(d=>`<li><a href="/van-phong/${d.slug}">${d.name}</a></li>`).join('');
// Chỉ link những đường thực sự có tòa nhà (có trang riêng)
var _streetsWith=[...new Set(OFFICES.map(o=>o.street))];
document.getElementById('megaStreet').innerHTML=_streetsWith.map(s=>`<li><a href="/van-phong/duong/${hnoSlug(s)}">${s}</a></li>`).join('');

const skygfx=`<svg class="skygfx" preserveAspectRatio="xMidYMax slice" viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><g fill="#2DA8FF" opacity=".5"><rect x="20" y="90" width="40" height="110"/><rect x="70" y="60" width="50" height="140"/><rect x="130" y="100" width="35" height="100"/><rect x="175" y="40" width="60" height="160"/><rect x="245" y="80" width="45" height="120"/><rect x="300" y="55" width="55" height="145"/><rect x="365" y="95" width="35" height="105"/></g><g fill="#D6A84F" opacity=".5"><rect x="190" y="55" width="6" height="6"/><rect x="205" y="70" width="6" height="6"/><rect x="315" y="70" width="6" height="6"/></g></svg>`;

document.getElementById('locGrid').innerHTML=DISTRICTS.map(d=>`
  <a class="card loc-card reveal" href="/van-phong/${d.slug}" style="text-decoration:none;color:inherit">
    <div class="loc-img"><div class="ov"></div>${skygfx}<div class="meta"><h3>${d.name}</h3><span>${d.count}+ tòa nhà</span></div></div>
    <div class="foot"><span>Xem văn phòng</span><span>→</span></div>
  </a>`).join('');

document.getElementById('partnerGrid').innerHTML=PARTNERS.map(p=>`<div class="partner-logo reveal">${p}</div>`).join('');

document.getElementById('projGrid').innerHTML=PROJECTS.map(p=>`
  <div class="card proj-card reveal">
    <div class="proj-top"><div class="proj-logo">${p.logo}</div><div class="meta"><b>${p.client}</b><span>📍 ${p.area} · ${p.size}</span></div></div>
    <div class="proj-row"><span class="k">Nhu cầu:</span><span class="v">${p.need}</span></div>
    <div class="proj-row"><span class="k">Giải pháp:</span><span class="v">${p.solution}</span></div>
    <div class="proj-result">✓ ${p.result}</div>
    <a href="#lead" class="btn btn-outline btn-sm">Xem chi tiết →</a>
  </div>`).join('');

document.getElementById('blogCats').innerHTML=BLOG_CATS.map((c,i)=>`<button class="${i===0?'active':''}" onclick="filterBlog('${c}',this)">${c}</button>`).join('');
function renderBlog(cat){
  const list = cat==="Tất cả"?BLOGS:BLOGS.filter(b=>b.cat===cat);
  document.getElementById('blogGrid').innerHTML=list.map(b=>`
    <div class="card blog-card">
      <div class="blog-img"><span class="tag">${b.cat}</span>${skygfx}</div>
      <div class="blog-body"><h3>${b.title}</h3><p>${b.desc}</p><span class="more">Đọc tiếp →</span></div>
    </div>`).join('') || '<p style="color:var(--text-2)">Chưa có bài viết trong chuyên mục này.</p>';
}
function filterBlog(cat,el){document.querySelectorAll('.blog-cats button').forEach(b=>b.classList.remove('active'));el.classList.add('active');renderBlog(cat);}
renderBlog("Tất cả");

/* ====================== LISTING + FILTERS ====================== */
let page=1; const PER=9;
let compareList=[]; const MAX_COMPARE=3;
function getFiltered(){
  const q=document.getElementById('fSearch').value.toLowerCase();
  const d=document.getElementById('fDistrict').value;
  const s=document.getElementById('fStreet').value;
  const c=document.getElementById('fClass').value;
  const pr=document.getElementById('fPrice').value;
  const ar=document.getElementById('fArea').value;
  const av=document.getElementById('fAvail').value;
  const sort=document.getElementById('fSort').value;
  let r=OFFICES.filter(o=>{
    if(q && !(o.name.toLowerCase().includes(q)||o.street.toLowerCase().includes(q)||o.address.toLowerCase().includes(q)))return false;
    if(d && o.district!==d)return false;
    if(s && o.street!==s)return false;
    if(c && o.cls!==c)return false;
    if(av && o.avail!=1)return false;
    if(pr){const[a,b]=pr.split('-').map(Number);if(o.price<a||o.price>b)return false;}
    if(ar){const[a,b]=ar.split('-').map(Number);if(o.area<a||o.area>b)return false;}
    return true;
  });
  if(sort==="price-asc")r.sort((a,b)=>a.price-b.price);
  else if(sort==="price-desc")r.sort((a,b)=>b.price-a.price);
  else if(sort==="view")r.sort((a,b)=>b.views-a.views);
  else r.sort((a,b)=>b.id-a.id);
  return r;
}
function renderListing(){
  const r=getFiltered();
  document.getElementById('resultCount').textContent=r.length;
  const total=Math.ceil(r.length/PER)||1;
  if(page>total)page=1;
  const slice=r.slice((page-1)*PER,page*PER);
  document.getElementById('officeGrid').innerHTML=slice.map(o=>`
    <div class="card office-card" onclick="openDetail(${o.id})">
      <div class="oc-img">${o.featured?'<span class="oc-badge">Nổi bật</span>':''}<span class="oc-fav">♡</span>${skygfx}</div>
      <div class="oc-body">
        <h3><a href="/toa-nha/${o.slug}" onclick="event.stopPropagation()" style="color:inherit;text-decoration:none">${o.name}</a></h3>
        <div class="oc-addr">📍 ${o.address}</div>
        <div class="oc-specs">
          <div><span class="k">Hạng:</span> <b>Hạng ${o.cls}</b></div>
          <div><span class="k">Trống:</span> <b>${o.area} m²</b></div>
          <div><span class="k">Phí DV:</span> <b>$${o.serviceFee}/m²</b></div>
          <div><span class="k">Đỗ xe:</span> <b>${o.parking.split(' ')[0]}</b></div>
        </div>
        <div class="oc-price"><div class="p">$${o.price}<small>/m²/tháng</small></div><div style="font-size:12px;color:${o.avail?'#1c9d5a':'#d34d4d'};font-weight:600">${o.avail?'● Còn trống':'● Hết chỗ'}</div></div>
        <div class="oc-actions">
          <a class="btn btn-outline btn-sm" href="/toa-nha/${o.slug}" onclick="event.stopPropagation()">Xem chi tiết</a>
          <button class="btn btn-sky btn-sm" onclick="event.stopPropagation();quote('${o.name}')">Nhận báo giá</button>
        </div>
        <label class="oc-compare ${compareList.includes(o.id)?'on':''}" onclick="event.stopPropagation()">
          <input type="checkbox" ${compareList.includes(o.id)?'checked':''} onchange="toggleCompare(${o.id},this)"> So sánh tòa nhà này
        </label>
      </div>
    </div>`).join('') || '<p style="grid-column:1/-1;text-align:center;color:var(--text-2);padding:40px">Không tìm thấy văn phòng phù hợp. Vui lòng điều chỉnh bộ lọc.</p>';
  // pager
  let pg='';for(let i=1;i<=total;i++)pg+=`<button class="${i===page?'active':''}" onclick="page=${i};renderListing();document.getElementById('listing').scrollIntoView({behavior:'smooth'})">${i}</button>`;
  document.getElementById('pager').innerHTML=total>1?pg:'';
}
['fSearch','fDistrict','fStreet','fClass','fPrice','fArea','fAvail','fSort'].forEach(id=>{
  document.getElementById(id).addEventListener('input',()=>{page=1;renderListing();});
});
function quickFilter(type,val){
  if(type==='district')document.getElementById('fDistrict').value=val;
  if(type==='street')document.getElementById('fStreet').value=val;
  page=1;renderListing();closeMega();
  document.getElementById('listing').scrollIntoView({behavior:'smooth'});
}
renderListing();

/* ====================== OFFICE DETAIL MODAL ====================== */
function openDetail(id){
  const o=OFFICES.find(x=>x.id===id);if(!o)return;
  const similar=OFFICES.filter(x=>x.district===o.district&&x.id!==o.id).slice(0,3);
  document.getElementById('modalInner').innerHTML=`
    <button class="modal-close" data-close-modal>×</button>
    <div class="md-gallery">${skygfx}<span class="badge">Hạng ${o.cls} · ${o.district}</span></div>
    <div class="md-body">
      <div class="md-main">
        <h2>${o.name}</h2>
        <div class="md-addr">📍 ${o.address}</div>
        <div class="md-specs">
          <div class="md-spec"><div class="k">Giá thuê</div><div class="v" style="color:var(--sky)">$${o.price}/m²/tháng</div></div>
          <div class="md-spec"><div class="k">Diện tích trống</div><div class="v">${o.area} m²</div></div>
          <div class="md-spec"><div class="k">Phí dịch vụ</div><div class="v">$${o.serviceFee}/m²</div></div>
          <div class="md-spec"><div class="k">Hạng tòa nhà</div><div class="v">Hạng ${o.cls}</div></div>
          <div class="md-spec"><div class="k">Số tầng</div><div class="v">${o.floors} tầng</div></div>
          <div class="md-spec"><div class="k">Tầng hầm</div><div class="v">${o.basement} hầm</div></div>
          <div class="md-spec"><div class="k">Thang máy</div><div class="v">${o.elevators} thang</div></div>
          <div class="md-spec"><div class="k">Chiều cao trần</div><div class="v">${o.ceiling} m</div></div>
          <div class="md-spec"><div class="k">Chỗ đỗ xe</div><div class="v">${o.parking}</div></div>
          <div class="md-spec"><div class="k">Giờ làm việc</div><div class="v">${o.hours}</div></div>
        </div>
        <div class="md-block"><h3>Bàn giao</h3><p style="color:var(--text-2)">${o.handover}</p></div>
        <div class="md-block"><h3>Tiện ích tòa nhà</h3><div class="md-amenities">${o.amen.map(a=>`<span>✓ ${a}</span>`).join('')}</div></div>
        <div class="md-block"><h3>Lợi thế vị trí</h3><p style="color:var(--text-2)">Nằm trên đường ${o.street}, quận ${o.district} — khu vực giao thông thuận tiện, gần trục chính, nhiều tiện ích ngân hàng, nhà hàng và bãi đỗ xe xung quanh.</p></div>
        <div class="md-block"><h3>Vị trí trên bản đồ</h3><div class="md-map">🗺️ Google Maps — ${o.address}</div></div>
        <div class="md-block"><h3>Chính sách thuê</h3><p style="color:var(--text-2)">Đặt cọc 3 tháng, thanh toán theo quý. Thời hạn thuê tối thiểu 2 năm. Miễn phí thời gian setup tùy diện tích.</p></div>
        <div class="md-block md-faq"><h3>Câu hỏi thường gặp</h3>
          <details><summary>Giá thuê đã bao gồm phí dịch vụ chưa?</summary><p>Giá thuê $${o.price}/m² chưa bao gồm phí dịch vụ $${o.serviceFee}/m² và VAT. HaNoioffice sẽ bóc tách chi tiết trong báo giá.</p></details>
          <details><summary>Tòa nhà có chỗ đỗ ô tô không?</summary><p>Có — ${o.parking}. Số lượng chỗ phụ thuộc diện tích thuê.</p></details>
          <details><summary>Thời gian bàn giao bao lâu?</summary><p>Thông thường 7-15 ngày tùy hiện trạng và yêu cầu setup.</p></details>
        </div>
        <div class="md-block"><h3>Tòa nhà tương tự tại ${o.district}</h3>
          <div style="display:grid;gap:10px;margin-top:8px">${similar.map(s=>`<div onclick="openDetail(${s.id})" style="display:flex;justify-content:space-between;padding:12px 14px;background:var(--bg);border-radius:11px;cursor:pointer"><span style="font-weight:600;color:var(--navy)">${s.name}</span><span style="color:var(--sky);font-weight:700">$${s.price}/m²</span></div>`).join('')||'<p style="color:var(--text-2)">Đang cập nhật.</p>'}</div>
        </div>
      </div>
      <div class="md-side">
        <div class="md-form">
          <h3>Nhận báo giá tòa nhà này</h3>
          <p>Để lại thông tin, Xuân Bắc gửi báo giá chi tiết & sắp lịch khảo sát.</p>
          <input type="text" placeholder="Họ và tên" id="mdName">
          <input type="tel" placeholder="Số điện thoại" id="mdPhone">
          <textarea placeholder="Diện tích / nhu cầu của anh chị..." rows="3"></textarea>
          <button class="btn btn-gold btn-block" onclick="mdSubmit('${o.name}')">Nhận báo giá ngay</button>
          <div class="md-hot">Hoặc gọi trực tiếp<b>0918 281 726</b></div>
        </div>
      </div>
    </div>`;
  document.getElementById('modal').classList.add('open');
  document.body.style.overflow='hidden';
  bindClose();
}
function mdSubmit(name){
  const n=document.getElementById('mdName').value, p=document.getElementById('mdPhone').value;
  if(!n||!p){alert('Vui lòng nhập họ tên và số điện thoại.');return;}
  sendWebhook({type:'quote_building',building:name,name:n,phone:p});
  alert('✓ Đã gửi yêu cầu báo giá cho '+name+'. HaNoioffice sẽ liên hệ sớm!');
  closeModal();
}
function quote(name){document.getElementById('lead').scrollIntoView({behavior:'smooth'});document.getElementById('lfNote').value='Quan tâm tòa nhà: '+name;}
function closeModal(){document.getElementById('modal').classList.remove('open');document.body.style.overflow='';}
function bindClose(){document.querySelectorAll('[data-close-modal]').forEach(e=>e.onclick=closeModal);}

/* ====================== MEGA MENU ====================== */
const mega=document.getElementById('mega');
document.querySelectorAll('.has-mega').forEach(a=>{
  a.addEventListener('click',e=>{e.preventDefault();mega.classList.toggle('open');});
});
function closeMega(){mega.classList.remove('open');}
document.addEventListener('click',e=>{if(!e.target.closest('.has-mega')&&!e.target.closest('.mega'))closeMega();});

/* ====================== MOBILE DRAWER ====================== */
const drawer=document.getElementById('drawer');
document.getElementById('hamburger').onclick=()=>{drawer.classList.add('open');document.body.style.overflow='hidden';};
document.querySelectorAll('[data-close-drawer]').forEach(e=>e.onclick=()=>{drawer.classList.remove('open');document.body.style.overflow='';});

/* ====================== COUNTERS ====================== */
function animateCount(el){
  const target=+el.dataset.count, suf=el.dataset.suffix||'', dur=1400, t0=performance.now();
  function step(t){const p=Math.min((t-t0)/dur,1);el.textContent=Math.floor(p*target)+suf;if(p<1)requestAnimationFrame(step);}
  requestAnimationFrame(step);
}
/* ====================== SCROLL REVEAL ====================== */
const io=new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');if(e.target.dataset.count)animateCount(e.target);io.unobserve(e.target);}});
},{threshold:.15});
document.querySelectorAll('.reveal,[data-count]').forEach(el=>io.observe(el));

/* ====================== TOOLS ====================== */
function calcCurrency(){
  const usd=+document.getElementById('cUsd').value, rate=+document.getElementById('cRate').value, area=+document.getElementById('cArea').value;
  if(!usd||!rate){alert('Nhập giá USD và tỷ giá.');return;}
  const vndM2=usd*rate;
  document.getElementById('cR1').textContent=fmtPrice(Math.round(vndM2))+' đ/m²';
  document.getElementById('cR2').textContent=area?fmtPrice(Math.round(vndM2*area))+' đ':'(nhập diện tích)';
  document.getElementById('cResult').classList.add('show');
}
function calcArea(){
  const emp=+document.getElementById('aEmp').value, perP=+document.getElementById('aStyle').value, meet=+document.getElementById('aMeet').value||0, pantry=+document.getElementById('aPantry').value||0;
  if(!emp){alert('Nhập số nhân sự.');return;}
  const work=emp*perP, meetA=meet*15, base=work+meetA+pantry;
  document.getElementById('aR1').textContent=Math.round(base*0.9)+' m²';
  document.getElementById('aR2').textContent=Math.round(base)+' m²';
  document.getElementById('aR3').textContent=Math.round(base*1.2)+' m²';
  document.getElementById('aResult').classList.add('show');
}
function calcFengshui(){
  const y=+document.getElementById('fYear').value, dir=document.getElementById('fDir').value, ind=document.getElementById('fInd').value;
  if(!y||y<1930||y>2020){alert('Nhập năm sinh hợp lệ.');return;}
  // simplified Cung mệnh / ngũ hành
  const menh=["Kim","Thủy","Hỏa","Thổ","Mộc"][(()=>{let s=(y).toString().split('').reduce((a,b)=>a+ +b,0);while(s>9)s=s.toString().split('').reduce((a,b)=>a+ +b,0);return s%5;})()];
  const map={
    Kim:{huong:"Tây, Tây Bắc, Đông Bắc",mau:"Trắng, ghi, vàng kim",note:"Hợp không gian sạch, nhiều ánh sáng, vật liệu kim loại tinh tế."},
    Thủy:{huong:"Bắc, Đông Nam",mau:"Đen, xanh dương",note:"Nên bố trí dòng chảy thông thoáng, tránh góc nhọn hướng bàn lãnh đạo."},
    Hỏa:{huong:"Nam, Đông, Đông Nam",mau:"Đỏ, cam, tím",note:"Đặt bàn lãnh đạo nơi tựa lưng vững, tránh đối diện cửa chính."},
    Thổ:{huong:"Đông Bắc, Tây Nam",mau:"Vàng đất, nâu",note:"Ưu tiên sự ổn định, bố cục cân đối, tránh quá nhiều cây nước."},
    Mộc:{huong:"Đông, Đông Nam, Nam",mau:"Xanh lá, xanh ngọc",note:"Tăng cây xanh, ánh sáng tự nhiên giúp sinh khí và sáng tạo."}
  };
  const m=map[menh];
  document.getElementById('fR0').textContent="Mệnh "+menh;
  document.getElementById('fR1').textContent=m.huong;
  document.getElementById('fR2').textContent=m.mau;
  document.getElementById('fR3').textContent="Ngành "+ind+": "+m.note+" Hướng hiện tại của anh/chị ("+dir+") "+(m.huong.includes(dir)?"khá hợp ✓":"nên cân nhắc bố trí bàn làm việc theo hướng tốt phía trên.");
  document.getElementById('fResult').classList.add('show');
  document.getElementById('fResult').insertAdjacentHTML('beforeend','');
}

/* ====================== LEAD FORM + WEBHOOK ====================== */
// Webhook URL được nạp từ biến môi trường VITE_LEAD_WEBHOOK_URL (đặt trên Vercel),
// nhúng vào window.__HNO__.webhook bởi component Analytics khi SSR.
// Có thể override thủ công bằng cách gán giá trị vào HARDCODED_WEBHOOK bên dưới.
const HARDCODED_WEBHOOK = ""; // (tuỳ chọn) dán trực tiếp URL webhook n8n/GHL nếu không dùng env
const WEBHOOK_URL = HARDCODED_WEBHOOK || (window.__HNO__ && window.__HNO__.webhook) || "";
function sendWebhook(data){
  data.source="hanoioffice.vn"; data.ts=new Date().toISOString();
  if(WEBHOOK_URL){
    fetch(WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)}).catch(()=>{});
  }
  // call tracking / analytics
  if(window.gtag) gtag('event','generate_lead',{currency:'VND',value:1,lead_type:data.type});
  if(window.fbq) fbq('track','Lead',{content_name:data.type});
  console.log('LEAD →',data);
}
/* ===== 2-STEP FORM ===== */
function goStep(n){
  const name=document.getElementById('lfName').value.trim();
  const phone=document.getElementById('lfPhone').value.trim();
  if(n===2){
    if(!name||!phone){alert('Vui lòng nhập Họ tên và Số điện thoại.');return;}
    if(!document.getElementById('lfConsent').checked){alert('Vui lòng tích đồng ý chính sách bảo mật để tiếp tục.');return;}
    document.getElementById('formPage1').style.display='none';
    document.getElementById('formPage2').style.display='block';
    document.getElementById('fstep1').classList.add('done');
    document.getElementById('fstep2').classList.add('active');
    document.getElementById('fprog').style.width='100%';
  }else{
    document.getElementById('formPage2').style.display='none';
    document.getElementById('formPage1').style.display='block';
    document.getElementById('fstep1').classList.remove('done');
    document.getElementById('fstep2').classList.remove('active');
    document.getElementById('fprog').style.width='0';
  }
}
function quickSubmit(){
  const name=document.getElementById('lfName').value.trim();
  const phone=document.getElementById('lfPhone').value.trim();
  if(!name||!phone){alert('Vui lòng nhập Họ tên và Số điện thoại.');return;}
  if(!document.getElementById('lfConsent').checked){alert('Vui lòng tích đồng ý chính sách bảo mật.');return;}
  sendWebhook({type:'lead_quick',name,phone,consent:true,step:'1',score:scoreLead({budget:'',area:'',time:''})});
  done();
}
function submitLead(){
  const name=document.getElementById('lfName').value.trim();
  const phone=document.getElementById('lfPhone').value.trim();
  if(!name||!phone){alert('Vui lòng nhập Họ tên và Số điện thoại.');return;}
  const payload={
    email:document.getElementById('lfEmail').value,
    company:document.getElementById('lfCompany').value,
    district:document.getElementById('lfDistrict').value,
    area:document.getElementById('lfArea').value,
    budget:document.getElementById('lfBudget').value,
    time:document.getElementById('lfTime').value,
    note:document.getElementById('lfNote').value};
  const data={type:'lead_form',name,phone,consent:true,step:'2',...payload,score:scoreLead(payload)};
  sendWebhook(data);
  done();
}
function done(){
  document.getElementById('leadFormBody').style.display='none';
  document.getElementById('leadSuccess').classList.add('show');
}
// lead scoring: ưu tiên ngân sách cao + diện tích lớn + cần gấp
function scoreLead(p){
  let s=30;
  if(/30|35|40|hạng a|A/i.test(p.budget))s+=25; else if(/20|25/.test(p.budget))s+=15;
  const a=parseInt(p.area)||0; if(a>=400)s+=25; else if(a>=150)s+=15; else if(a>0)s+=5;
  if(/tháng này/i.test(p.time))s+=20; else if(/1 - 3/.test(p.time))s+=10;
  return Math.min(s,100);
}

/* ===== COMPARE FEATURE ===== */
function toggleCompare(id,el){
  if(el.checked){
    if(compareList.length>=MAX_COMPARE){el.checked=false;alert('Chỉ so sánh tối đa '+MAX_COMPARE+' tòa nhà cùng lúc.');return;}
    compareList.push(id);
  }else compareList=compareList.filter(x=>x!==id);
  el.closest('.oc-compare').classList.toggle('on',el.checked);
  updateCompareBar();
}
function updateCompareBar(){
  const bar=document.getElementById('compareBar');
  document.getElementById('cbCount').textContent=compareList.length+' tòa nhà';
  document.getElementById('cbThumbs').innerHTML=compareList.map(id=>{
    const o=OFFICES.find(x=>x.id===id);
    return `<div class="cb-thumb"><b>${o.name.split(' ')[0]}</b><span class="cb-x" onclick="removeCompare(${id})">×</span></div>`;
  }).join('');
  bar.classList.toggle('show',compareList.length>0);
}
function removeCompare(id){
  compareList=compareList.filter(x=>x!==id);
  document.querySelectorAll('.oc-compare input').forEach(inp=>{
    if(inp.getAttribute('onchange').includes('('+id+',')){inp.checked=false;inp.closest('.oc-compare').classList.remove('on');}
  });
  updateCompareBar();
}
function openCompare(){
  if(compareList.length<2){alert('Chọn ít nhất 2 tòa nhà để so sánh.');return;}
  const items=compareList.map(id=>OFFICES.find(x=>x.id===id));
  const minPrice=Math.min(...items.map(o=>o.price));
  const minFee=Math.min(...items.map(o=>o.serviceFee));
  const maxArea=Math.max(...items.map(o=>o.area));
  const row=(label,fn,best)=>`<tr><td>${label}</td>${items.map(o=>`<td class="${best&&best(o)?'ct-best':''}">${fn(o)}</td>`).join('')}</tr>`;
  document.getElementById('compareInner').innerHTML=`
    <button class="modal-close" data-close-compare>×</button>
    <div class="compare-modal-body">
      <h2>So sánh ${items.length} tòa nhà</h2>
      <p class="sub">Ô tô màu xanh là phương án tốt nhất ở từng tiêu chí.</p>
      <table class="compare-table">
        <tr><th>Tiêu chí</th>${items.map(o=>`<th class="ct-name">${o.name}</th>`).join('')}</tr>
        ${row('Quận',o=>o.district)}
        ${row('Địa chỉ',o=>o.address)}
        ${row('Hạng',o=>'Hạng '+o.cls)}
        ${row('Giá thuê (USD/m²)',o=>'$'+o.price,o=>o.price===minPrice)}
        ${row('Phí dịch vụ (USD/m²)',o=>'$'+o.serviceFee,o=>o.serviceFee===minFee)}
        ${row('Diện tích trống',o=>o.area+' m²',o=>o.area===maxArea)}
        ${row('Số tầng',o=>o.floors)}
        ${row('Thang máy',o=>o.elevators)}
        ${row('Chiều cao trần',o=>o.ceiling+' m')}
        ${row('Chỗ đỗ xe',o=>o.parking)}
        ${row('Bàn giao',o=>o.handover)}
        ${row('Trạng thái',o=>o.avail?'Còn trống':'Hết chỗ')}
        <tr><td></td>${items.map(o=>`<td><button class="btn btn-gold btn-sm" onclick="quote('${o.name}');closeCompare()">Nhận báo giá</button></td>`).join('')}</tr>
      </table>
      <div style="margin-top:18px;display:flex;gap:12px;flex-wrap:wrap">
        <button class="btn btn-sky btn-sm" onclick="sendShortlistZalo()">Gửi danh sách này qua Zalo cho Xuân Bắc</button>
        <button class="btn btn-outline btn-sm" data-close-compare>Đóng</button>
      </div>
    </div>`;
  document.getElementById('compareModal').classList.add('open');
  document.body.style.overflow='hidden';
  document.querySelectorAll('[data-close-compare]').forEach(e=>e.onclick=closeCompare);
}
function closeCompare(){document.getElementById('compareModal').classList.remove('open');document.body.style.overflow='';}
function sendShortlistZalo(){
  if(compareList.length===0){alert('Chưa chọn tòa nhà nào.');return;}
  const items=compareList.map(id=>OFFICES.find(x=>x.id===id));
  const msg='Tôi quan tâm các tòa nhà sau:\n'+items.map((o,i)=>`${i+1}. ${o.name} - ${o.district} - $${o.price}/m²`).join('\n');
  sendWebhook({type:'shortlist',buildings:items.map(o=>({id:o.id,name:o.name,district:o.district,price:o.price}))});
  // mở Zalo với tin nhắn soạn sẵn
  window.open('https://zalo.me/0918281726?text='+encodeURIComponent(msg),'_blank');
}

/* header shadow on scroll */
addEventListener('scroll',()=>{document.querySelector('header').style.boxShadow=scrollY>10?'0 4px 20px rgba(7,24,39,.08)':'none';});

/* ===== QR payment modal (tuỳ chọn — gỡ: xoá link footer + #qrOverlay + 3 hàm này) ===== */
function openQR(){var o=document.getElementById('qrOverlay');if(o){o.classList.add('open');document.body.style.overflow='hidden';if(window.gtag)gtag('event','open_qr_payment');}}
function closeQR(){var o=document.getElementById('qrOverlay');if(o){o.classList.remove('open');document.body.style.overflow='';}}
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeQR();});

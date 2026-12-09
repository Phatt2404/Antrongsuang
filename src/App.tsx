import { PlayStepIcon } from './PlayStepIcon';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUpRight, BookOpen, ChevronRight, Compass, Feather, Footprints, Menu, Search, X, ShoppingBag, Plus, Minus, Trash2, Check } from 'lucide-react';

type ArchiveItem = { name: string; subtitle: string; description: string; detail: string; relevance: string; image: string; tag?: string };

const locations: ArchiveItem[] = [
  { name: 'Ngoài bờ sông', subtitle: 'Bến nước · lau sậy', description: 'Bờ sông vắng, nơi những chuyến đò thường cập bến lúc sớm tinh mơ.', detail: 'Bãi bùn in dấu chân, đám lau nghiêng theo gió và một con thuyền cũ nép sát mép nước.', relevance: 'Hãy để ý những dấu vết bị nước và bùn che lấp.', image: '/assets/locations/ngoai-bo-song.png', tag: '01' },
  { name: 'Nhà Miền', subtitle: 'Nếp nhà gỗ', description: 'Một nếp nhà truyền thống nép mình sau hàng cây lâu năm.', detail: 'Không gian gỗ trầm, hiên thấp và những góc khuất quen thuộc với người trong làng.', relevance: 'Những điều tưởng như riêng tư đôi khi lại là manh mối.', image: '/assets/locations/nha-mien.png', tag: '02' },
  { name: 'Ngoài đồng', subtitle: 'Ruộng lúa · bờ thửa', description: 'Cánh đồng mở rộng đến tận đường chân trời mờ sương.', detail: 'Bờ ruộng nhỏ, lối đất hẹp và mặt nước đọng lại sau một đêm dài.', relevance: 'Đường đi và thời điểm xuất hiện có thể quan trọng hơn vẻ ngoài của dấu vết.', image: '/assets/locations/ngoai-dong.png', tag: '03' },
  { name: 'Chợ làng', subtitle: 'Nơi gặp gỡ', description: 'Khu chợ nhỏ thường ngày đông người qua lại.', detail: 'Những sạp hàng, mái che và lối đi đan xen tạo nên một mạng lưới tin tức của làng.', relevance: 'Lời kể của nhiều người có thể không hoàn toàn trùng khớp.', image: '/assets/locations/cho-lang.png', tag: '04' },
  { name: 'Lò gạch cũ', subtitle: 'Trung tâm bản đồ', description: 'Lò gạch cũ nằm giữa vùng đất thấp, phủ màu thời gian.', detail: 'Gạch nung sẫm màu, nền đất lẫn tro và những khoảng tối khó quan sát.', relevance: 'Một địa điểm đáng chú ý để đối chiếu lời khai và dấu vết.', image: '/assets/locations/lo-gach-cu.png', tag: '05' },
  { name: 'Nhà bà bá hộ', subtitle: 'Gia trạch · sân trong', description: 'Ngôi nhà bề thế với sân gạch và cổng gỗ.', detail: 'Một khuôn viên rộng, tách biệt với nhịp sống bình thường bên ngoài.', relevance: 'Địa vị và quan hệ trong làng có thể ảnh hưởng đến lời khai.', image: '/assets/locations/nha-ba-ba-ho.png', tag: '06' },
  { name: 'Trên đồi', subtitle: 'Đường dốc · tầm nhìn', description: 'Con dốc đất dẫn lên khoảng đồi cao nhìn xuống làng.', detail: 'Cây bụi, đá lộ thiên và những lối mòn ít người qua lại.', relevance: 'Từ đây có thể quan sát những chuyển động quanh làng.', image: '/assets/locations/tren-doi.png', tag: '07' },
  { name: 'Nghĩa địa', subtitle: 'Mộ đất · bia đá', description: 'Khoảng đất tĩnh lặng nằm ngoài lối đi chính.', detail: 'Những nấm mộ cũ, cỏ dại và lối nhỏ phủ lá khô.', relevance: 'Sự im lặng của nơi này không có nghĩa là không có dấu vết.', image: '/assets/locations/nghia-dia.png', tag: '08' },
  { name: 'Trong rừng', subtitle: 'Lối mòn · tán cây', description: 'Rừng cây rậm rạp bao quanh một lối mòn hẹp.', detail: 'Ánh sáng lọt qua tán lá, mặt đất phủ rễ cây và lá mục.', relevance: 'Một dấu vết nhỏ cũng có thể bị che khuất giữa nhiều lớp tự nhiên.', image: '/assets/locations/trong-rung.png', tag: '09' },
];

const suspects: ArchiveItem[] = [
  { name: 'Bà Chúc', subtitle: 'Hồ sơ nhân vật · 01', description: 'Một nhân vật có những mối liên hệ đáng lưu tâm.', detail: 'Hồ sơ ghi nhận các mối quan hệ và thông tin được phép công khai trong quá trình chơi.', relevance: 'Một chi tiết nhỏ có thể làm thay đổi cách nhìn toàn bộ vụ án.', image: '/assets/characters/cards/ba-chuc.png', tag: 'HỒ SƠ 01' },
  { name: 'Băng Tâm', subtitle: 'Hồ sơ nhân vật · 02', description: 'Một cái tên không thể bỏ qua trong danh sách nghi vấn.', detail: 'Những dữ kiện về Băng Tâm được trình bày như một hồ sơ mở, chờ người chơi tự tìm lời giải.', relevance: 'Hãy kiểm tra thời gian và địa điểm trong từng lời khai.', image: '/assets/characters/cards/bang-tam.png', tag: 'HỒ SƠ 02' },
  { name: 'Nhạn', subtitle: 'Hồ sơ nhân vật · 03', description: 'Một người có thể biết nhiều hơn những gì đã nói.', detail: 'Hồ sơ Nhạn gồm phần giới thiệu, quan hệ và các thông tin phục vụ suy luận.', relevance: 'Thông tin chưa được xác nhận không nên xem là sự thật.', image: '/assets/characters/cards/nhan.png', tag: 'HỒ SƠ 03' },
  { name: 'Mạc', subtitle: 'Hồ sơ nhân vật · 04', description: 'Một người có vị trí riêng trong những mối quan hệ của làng.', detail: 'Thông tin cá nhân, quan hệ và lời khai được lưu trong hồ sơ riêng. Người chơi cần tự đối chiếu các dữ kiện trước khi đưa ra nhận định.', relevance: 'Không có hồ sơ nào tự nó đủ để kết luận.', image: '/assets/characters/cards/mac.png', tag: 'HỒ SƠ 04' },
  { name: 'Ông Thương', subtitle: 'Hồ sơ nhân vật · 05', description: 'Một nhân vật có nhiều điều cần được làm sáng tỏ.', detail: 'Hồ sơ Ông Thương được giữ kín những phần chưa đến lượt tiết lộ trong ván chơi.', relevance: 'Chỉ kết luận khi các manh mối thực sự khớp nhau.', image: '/assets/characters/cards/ong-thuong.png', tag: 'HỒ SƠ 05' },
  { name: 'Bà Vĩnh', subtitle: 'Hồ sơ nhân vật · 06', description: 'Một người phụ nữ đứng tuổi, kín tiếng và khó đoán.', detail: 'Lời khai của Bà Vĩnh cần được đặt cạnh những thông tin thu thập từ các địa điểm khác.', relevance: 'Đừng nhầm sự điềm tĩnh với sự vô can.', image: '/assets/characters/cards/ba-vinh.png', tag: 'HỒ SƠ 06' },
];

const evidence: ArchiveItem[] = [
  { name: 'Bạch', subtitle: 'Thẻ hung khí · 01', description: 'Những viên gạch nung thô, mang dấu vết của một làng nghề Bắc Bộ.', detail: 'Quan sát bề mặt gạch, cạnh vỡ và những dấu đất còn bám lại. Đối chiếu vật chứng với các địa điểm có nền gạch hoặc lò nung.', relevance: 'Một vật liệu quen thuộc vẫn có thể trở thành manh mối quan trọng.', image: '/assets/evidence/cards/bach.png', tag: 'HỒ SƠ HUNG KHÍ · 01' },
  { name: 'Khăn', subtitle: 'Thẻ hung khí · 02', description: 'Một dải khăn vải màu xanh được lưu lại trong hồ sơ.', detail: 'Chú ý chất liệu, màu sắc và nếp gấp của khăn. Những đặc điểm này có thể được đối chiếu với trang phục và lời khai.', relevance: 'Đừng vội kết luận chủ nhân chỉ từ màu sắc của vật dụng.', image: '/assets/evidence/cards/khan.png', tag: 'HỒ SƠ HUNG KHÍ · 02' },
  { name: 'Baton', subtitle: 'Thẻ hung khí · 03', description: 'Một chiếc gậy có tay cầm cong, được chế tác từ gỗ.', detail: 'Quan sát phần tay cầm, thân gậy và các dấu hiệu hao mòn. Kiểm tra xem vật dụng có phù hợp với lời khai về việc di chuyển trong đêm hay không.', relevance: 'Hình dáng và tình trạng của vật chứng cần được xem xét cùng bối cảnh.', image: '/assets/evidence/cards/baton.png', tag: 'HỒ SƠ HUNG KHÍ · 03' },
  { name: 'Trâm cài', subtitle: 'Thẻ hung khí · 04', description: 'Một chiếc trâm cài tóc có phần đầu chạm hoa văn.', detail: 'Ghi nhận chất liệu, hoa văn và tình trạng của chiếc trâm. Đây có thể là vật dụng cá nhân hoặc một dấu vết bị bỏ lại.', relevance: 'Vật dụng cá nhân không đồng nghĩa với việc xác định được người sở hữu.', image: '/assets/evidence/cards/tram-cai.png', tag: 'HỒ SƠ HUNG KHÍ · 04' },
  { name: 'Dây thừng', subtitle: 'Thẻ hung khí · 05', description: 'Một đoạn dây thừng được thắt thành vòng.', detail: 'Quan sát kiểu bện, nút thắt và độ cũ của sợi dây. Các đặc điểm này có thể giúp đối chiếu với dấu vết tại hiện trường.', relevance: 'Nút thắt và sợi dây có thể lưu lại dấu hiệu của quá trình sử dụng.', image: '/assets/evidence/cards/day-thung.png', tag: 'HỒ SƠ HUNG KHÍ · 05' },
  { name: 'Cây rựa', subtitle: 'Thẻ hung khí · 06', description: 'Một lưỡi rựa cong với cán gỗ đã qua sử dụng.', detail: 'Quan sát độ cong của lưỡi, phần cán và dấu hiệu hao mòn. Đặt vật chứng cạnh những lời khai liên quan đến công việc và đường đi trong làng.', relevance: 'Cần đối chiếu vật chứng với thời gian và địa điểm xuất hiện.', image: '/assets/evidence/cards/cay-rua.png', tag: 'HỒ SƠ HUNG KHÍ · 06' },
];

const steps = [
  ['01', 'Nhận vai', 'Mỗi người bước vào vụ án với vai trò và thông tin riêng.'],
  ['02', 'Khám phá', 'Di chuyển qua các địa điểm và quan sát bản đồ.'],
  ['03', 'Đặt nghi vấn', 'Đưa ra câu hỏi để kiểm tra thông tin từ người chơi khác.'],
  ['04', 'Thu thập manh mối', 'Ghi nhận dữ kiện, lời khai và vật chứng liên quan.'],
  ['05', 'Suy luận', 'Đối chiếu các thông tin để loại trừ những khả năng không phù hợp.'],
  ['06', 'Kết luận', 'Đưa ra phán đoán cuối cùng về hung thủ, hung khí và địa điểm.'],
];

const navItems = [['Trang chủ', 'home'], ['Giới thiệu', 'case'], ['Luật chơi', 'how-to'], ['Nhân vật & bối cảnh', 'suspects'], ['Bộ trò chơi', 'components'], ['Ứng dụng QR', 'app'], ['Cửa hàng', 'shop']];

function Modal({ item, onClose, type }: { item: ArchiveItem | null; onClose: () => void; type: 'location' | 'suspect' | 'evidence' }) {
  useEffect(() => { if (!item) return; const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'; return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; }; }, [item, onClose]);
  if (!item) return null;
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <section className="modal-sheet" role="dialog" aria-modal="true" aria-label={item.name}>
      <button className="modal-close" onClick={onClose} aria-label="Đóng hồ sơ"><X size={19} /></button>
      <div className="modal-image suspect-modal-art">
        <img className={`suspect-modal-card${type === 'location' ? ' location-modal-card' : ''}`} src={item.image} alt={`${type === 'location' ? 'Thẻ địa điểm' : type === 'suspect' ? 'Thẻ nhân vật' : 'Thẻ hung khí'} ${item.name}`} />
      </div>
      <div className="modal-copy">
        <div className="eyebrow">{item.tag || item.subtitle}</div>
        <h2>{item.name}</h2>
        <p className="modal-lead">{item.description}</p>
        <div className="modal-rule" />
        <h3>{type === 'location' ? 'GHI CHÉP ĐỊA ĐIỂM' : type === 'suspect' ? 'TRÍCH LỤC HỒ SƠ' : 'HỒ SƠ HUNG KHÍ'}</h3>
        <p>{item.detail}</p>
        <div className="relevance-note"><span>ĐIỂM CẦN LƯU Ý</span><p>{item.relevance}</p></div>
      </div>
    </section>
  </div>;
}

function HeaderIcon({ kind, size = 19 }: { kind: 'cart' | 'account'; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind === 'cart' ? <path d="m4 10 2 8a2 2 0 0 0 2 1.5h8a2 2 0 0 0 2-1.5l2-8M3 10h18M7 10l3-5.5m7 5.5-3-5.5M9 13.5l.5 3m3-3v3m3.5-3-.5 3" /> : <>
      <rect x="4.5" y="2.75" width="15" height="18.5" rx="2.5" />
      <path d="M8.5 10V8a3.5 3.5 0 0 1 7 0v2m-7 0a10 10 0 0 1 7 0v1a3.5 3.5 0 0 1-7 0zm-1 8.5v-.75c0-1.25 1.25-2.2 2.75-2.6L12 17l1.75-1.85c1.5.4 2.75 1.35 2.75 2.6v.75" />
    </>}
  </svg>;
}

function SectionHeading({ index, title, note }: { index: string; title: string; note?: string }) {
  return <div className="chapter-heading"><h2><span>{index}</span><span className="chapter-divider" aria-hidden="true"/><span>{title}</span></h2>{note && <p>{note}</p>}</div>;
}

function App() {
  const tvcVideo = useRef<HTMLVideoElement>(null);
  const [tvcPlaying, setTvcPlaying] = useState(false);
  const [activeModal, setActiveModal] = useState<{ item: ArchiveItem; type: 'location' | 'suspect' | 'evidence' } | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activePin, setActivePin] = useState<string | null>(null);
  const [mapLoaded, setMapLoaded] = useState(true);
  const [menuScrolled, setMenuScrolled] = useState(false);
  const [phoneLifted, setPhoneLifted] = useState(false);
  const [cartQty, setCartQty] = useState<number>(() => { try { return Math.max(0, Number(localStorage.getItem('ats-cart-qty') || 0)); } catch { return 0; } });
  const [shopQty, setShopQty] = useState(1);
  const [cartOpen, setCartOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountMode, setAccountMode] = useState<'login' | 'register'>('login');
  const [accountMessage, setAccountMessage] = useState('');
  const [accountEmail, setAccountEmail] = useState('');
  const productPrice = 350000;
  const formatPrice = (value: number) => new Intl.NumberFormat('vi-VN').format(value) + ' ₫';
  const addToCart = () => { setCartQty((current) => current + shopQty); setCartOpen(true); };
  const changeCartQty = (next: number) => setCartQty(Math.max(0, next));
  useEffect(() => { try { localStorage.setItem('ats-cart-qty', String(cartQty)); } catch { /* Storage may be unavailable in a local preview. */ } }, [cartQty]);
  useEffect(() => { if (!cartOpen && !accountOpen) return; const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setCartOpen(false); setAccountOpen(false); } }; window.addEventListener('keydown', onKey); document.body.style.overflow = 'hidden'; return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; }; }, [cartOpen, accountOpen]);
  useEffect(() => { const fn = () => setMenuScrolled(window.scrollY > 24); window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn); }, []);
  const openModal = (item: ArchiveItem, type: 'location' | 'suspect' | 'evidence') => setActiveModal({ item, type });
  const closeModal = () => setActiveModal(null);
  const jump = (id: string) => { setMobileOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return <div className="site-shell editorial-preview cinematic-edition">
    <header className={`navbar ${menuScrolled ? 'scrolled' : ''}`}>
      <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); jump('home'); }}><img className="brand-logo" src="/assets/poster/official-logo.png" alt="Logo Án Trong Sương" /></a>
      <nav id="main-navigation" aria-label="Điều hướng chính" className={mobileOpen ? 'nav-links open' : 'nav-links'}>{navItems.map(([label, id]) => <button key={id} onClick={() => jump(id)}>{label}</button>)}</nav>
      <div className="header-actions">
        <button className="header-icon-button cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Mở giỏ hàng, ${cartQty} sản phẩm`} title="Giỏ hàng"><HeaderIcon kind="cart" /><small>Giỏ hàng</small>{cartQty > 0 && <span className="editorial-cart-count" aria-hidden="true">{cartQty}</span>}</button>
        <button className="header-icon-button account-trigger" onClick={() => { setAccountMessage(''); setAccountOpen(true); }} aria-label="Tài khoản" title="Tài khoản"><HeaderIcon kind="account" /><small>TÀI KHOẢN</small></button>
      </div>
      <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-controls="main-navigation" aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}>{mobileOpen ? <X /> : <Menu />}</button>
    </header>

    <main>
      <section className="poster-hero" id="home" aria-labelledby="poster-title">
        <div className="poster-art" aria-hidden="true">
          <img src="/assets/poster/hero-banner.png" alt="" />
        </div>
        <div className="poster-copy">
          <p className="poster-setting">Bắc Bộ · Cuối thế kỷ XIX</p>
          <h1 id="poster-title"><img className="poster-brand-mark" src="/assets/poster/official-logo.png" alt="Án Trong Sương" /></h1>
          <p className="poster-intro">Một vụ án mạng. Sáu người mang theo bí&nbsp;mật.</p>
          <button className="editorial-action" onClick={() => jump('case')}>Mở hồ sơ <ArrowUpRight size={17}/></button>
        </div>
      </section>

      <section className="poster-tvc" id="tvc" aria-labelledby="tvc-title">
        <h2 id="tvc-title">TVC</h2>
        <div className="tvc-trim">
        <img className="tvc-ornament tvc-ornament-left" src="/assets/poster/box-ornament.png" alt="" />
        <div className="tvc-player">
          <video ref={tvcVideo} className="tvc-frame" controls playsInline preload="metadata" aria-label="TVC Án Trong Sương" onPlaying={() => setTvcPlaying(true)} onPause={() => setTvcPlaying(false)} onEnded={() => setTvcPlaying(false)}>
            <source src="/assets/banners/tvc-an-trong-suong.mp4" type="video/mp4" />
          </video>
          {!tvcPlaying && <button className="tvc-play" type="button" aria-label="Phát TVC" onClick={() => { void tvcVideo.current?.play().catch(() => setTvcPlaying(false)); }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 4.5v15L20 12z" /></svg>
          </button>}
        </div>
        <img className="tvc-ornament tvc-ornament-right" src="/assets/poster/box-ornament.png" alt="" />
        </div>
      </section>

      <section className="case-section section-pad" id="case">
        <SectionHeading index="01" title="Vụ án" />
        <div className="case-layout">
          <div className="case-copy">
            <p>Trong một ngôi làng Bắc Bộ cuối thế kỷ XIX, một vụ án mạng bất ngờ xảy ra. Nạn nhân là Miền. Kẻ gây án vẫn chưa được xác định, và những người có liên quan đều mang trong mình những bí mật riêng.</p>
            <p>Từ những dấu vết còn sót lại, người chơi sẽ lần theo manh mối, đối chiếu lời khai và loại trừ từng nghi vấn để tìm ra hung thủ, hung khí cùng địa điểm gây án.</p>
            <button className="editorial-action" onClick={() => jump('how-to')}>Bắt đầu điều tra <ArrowUpRight size={17}/></button>
          </div>
          <aside className="case-archive-panel" aria-label="Thông tin vụ án">
            <h3>Thông tin vụ án</h3>
            <dl className="case-facts">
              <div><dt>Nạn nhân</dt><dd>Miền</dd></div>
              <div><dt>Bối cảnh</dt><dd>Bắc Bộ</dd></div>
              <div><dt>Thời kỳ</dt><dd>Cuối thế kỷ XIX</dd></div>
              <div><dt>Nghi phạm</dt><dd>06 nhân vật</dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="map-section section-pad" id="map"><SectionHeading index="02" title="Bản đồ vụ án" note="Chín địa điểm. Chín mảnh ghép của cùng một câu chuyện." />
        <div className="map-instruction"><span><Compass size={16} /> CHỌN MỘT ĐỊA ĐIỂM TRÊN BẢN ĐỒ ĐỂ MỞ HỒ SƠ</span><span>01 / 09 — ĐỊA ĐIỂM</span></div>
        <div className="map-and-index">
          <div className="interactive-map-wrap"><div className="interactive-map"><img src="/assets/board-map.png" alt="Bản đồ điều tra gồm chín địa điểm" onError={() => setMapLoaded(false)} />{!mapLoaded && <div className="map-placeholder map-placeholder-large"><Compass size={44}/><b>CHƯA CÓ ẢNH BẢN ĐỒ</b><span>Đặt bản đồ gốc vào <code>public/assets/board-map.png</code></span></div>}
            {locations.map((loc, i) => { const positions = [[20.0,20.0],[54.0,14.0],[84.0,19.0],[17.0,50.0],[50.0,49.0],[84.0,49.0],[24.0,84.0],[55.0,84.0],[86.0,77.0]]; const [x,y] = positions[i]; return <button key={loc.name} className={`map-pin ${activePin === loc.name ? 'active' : ''}`} style={{ left: `${x}%`, top: `${y}%` }} onMouseEnter={() => setActivePin(loc.name)} onMouseLeave={() => setActivePin(null)} onFocus={() => setActivePin(loc.name)} onBlur={() => setActivePin(null)} onClick={() => openModal(loc,'location')} aria-label={`Mở hồ sơ ${loc.name}`}><span className="pin-dot">{String(i+1).padStart(2,'0')}</span><span className="pin-label">{loc.name}</span></button>})}
          </div><div className="map-legend"><span><i className="legend-dot"/> ĐỊA ĐIỂM ĐIỀU TRA</span><span>NHẤN VÀO DẤU SỐ ĐỂ XEM CHI TIẾT</span></div></div>
          <aside className="location-index"><div className="location-index-head"><b>DANH SÁCH 09 ĐỊA ĐIỂM</b><span>MỞ HỒ SƠ ↗</span></div>{locations.map((loc,i)=><button key={loc.name} onClick={() => openModal(loc,'location')} onMouseEnter={() => setActivePin(loc.name)} onMouseLeave={() => setActivePin(null)} className={`location-row ${activePin === loc.name ? 'active' : ''}`}><span>{String(i+1).padStart(2,'0')}.</span><div><b>{loc.name}</b><small>{loc.subtitle}</small></div><ChevronRight size={16}/></button>)}</aside>
        </div>
      </section>

      <section className="suspects-section section-pad" id="suspects"><SectionHeading index="03" title="Nghi phạm" note="Sáu con người. Sáu câu chuyện chưa được xác minh." /><div className="section-aside">Mỗi hồ sơ chỉ hé lộ một phần. Đừng vội kết luận.</div>
        <div className="suspect-grid">{suspects.map((s,i)=><button className="suspect-card" key={s.name} onClick={() => openModal(s,'suspect')} aria-label={`Mở hồ sơ ${s.name}`} title={`Mở hồ sơ ${s.name}`}><img className="suspect-card-image" src={s.image} alt={`Thẻ nhân vật nguyên bản ${s.name}`} /></button>)}</div>
      </section>

      <section className="evidence-section section-pad" id="evidence"><SectionHeading index="04" title="Hung khí" note="Sáu thẻ hung khí. Sáu dấu vết cần được đối chiếu." /><div className="evidence-grid">{evidence.map((e,i)=><button className="evidence-card" key={e.name} onClick={() => openModal(e,'evidence')}><div className="evidence-art"><img src={e.image} alt={e.name} onError={(ev) => { ev.currentTarget.style.display='none'; }}/><span className="evidence-placeholder">{['◈','◌','✧','⌁','▱','◉'][i]}</span><span className="evidence-id">A0{i+1}</span></div><div className="evidence-info"><span>{e.subtitle}</span><b>{e.name}</b><ArrowUpRight size={15}/></div></button>)}</div></section>

      <section className="how-section section-pad" id="how-to"><SectionHeading index="05" title="Cách chơi" note="Quan sát kỹ. Hỏi đúng. Suy luận đến cùng." /><div className="steps-grid">{steps.map(([n,title,desc], index)=><article className="step-card" key={n}><div className="step-top"><span>{n}</span><PlayStepIcon step={index} /></div><h3>{title}</h3><p>{desc}</p></article>)}</div><div className="how-footnote"><BookOpen size={17}/><span>Hãy đọc kỹ luật chơi đi kèm bộ trò chơi trước khi bắt đầu ván đầu tiên.</span></div></section>

      <section className="app-section section-pad" id="app">
        <div className="app-copy">
          <SectionHeading index="06" title="Ứng dụng điều tra" />
          <p>Người giữ điện thoại quét mã QR để mở hệ thống tra cứu bí mật. Sáu thẻ nghi phạm giúp kiểm tra thông tin riêng trong lúc những người chơi khác đặt câu hỏi.</p>
        </div>
        <div className="app-flow">
          <button className={`phone-mock iphone-mock ${phoneLifted ? 'is-lifted' : ''}`} type="button" onClick={() => setPhoneLifted((v) => !v)} aria-pressed={phoneLifted} aria-label="Phóng nhẹ mô hình iPhone 16 để xem giao diện ứng dụng">
            <span className="iphone-island" aria-hidden="true" />
            <span className="iphone-controls" aria-hidden="true" />
            <span className="phone-screen"><img src="/assets/app-screen-phone.png" alt="Giao diện ứng dụng chọn một trong sáu lá bài nghi phạm" /></span>
          </button>
          <div className="flow-list">{['Scan QR','Màn hình chính','6 thẻ nghi phạm','Chọn thẻ','Lật thẻ','Hồ sơ nhân vật'].map((v,i)=><div className="flow-item" key={v}><span>0{i+1}</span><b>{v}</b>{i<5 && <i/>}</div>)}</div>
        </div>
      </section>

      <section className="components-section section-pad" id="components"><SectionHeading index="07" title="Bộ trò chơi" note="Những thành phần tạo nên một cuộc điều tra tại bàn." /><div className="components-grid">{[['01','Bản đồ','Không gian điều tra'],['02','Quân cờ nhân vật','Di chuyển qua các địa điểm'],['03','Thẻ nghi phạm','Sáu hồ sơ nhân vật'],['04','Thẻ hung khí','Các vật chứng của vụ án'],['05','Hệ thống địa điểm','Chín nơi cần khám phá'],['06','Phiếu điều tra','Ghi chép và loại trừ'],['07','Ứng dụng đồng hành','Tra cứu thông tin bí mật']].map(([n,t,d])=><div className="component-item" key={n}><span>{n}</span><div><b>{t}</b><small>{d}</small></div><ArrowUpRight size={15}/></div>)}</div></section>

      <section className="shop-section section-pad" id="shop">
        <SectionHeading index="08" title="Cửa hàng" note="Sở hữu bộ boardgame và tự mình lần theo dấu vết."/>
        <div className="shop-heading-rule"><span>SẢN PHẨM CHÍNH THỨC</span><small>01 SẢN PHẨM</small></div>
        <article className="store-product">
          <div className="store-gallery">
            <div className="store-main-art store-product-photo">
              <img src="/assets/products/an-trong-suong-boardgame-set.png" alt="Bộ boardgame Án Trong Sương gồm hộp trò chơi, bản đồ, thẻ bài và phụ kiện" />
              <span className="store-edition-stamp">PHIÊN BẢN<br/>THƯỜNG</span>
            </div>
            <div className="store-gallery-caption"><span>ÁN TRONG SƯƠNG</span><span>BOARD GAME · BẮC BỘ, CUỐI THẾ KỶ XIX</span></div>
          </div>
          <div className="store-product-info">
            <div className="store-product-kicker"><span>PHIÊN BẢN CHÍNH THỨC</span><span>BỘ CƠ BẢN</span></div>
            <h3>Án Trong Sương —<br/>Phiên Bản Thường</h3>
            <p className="store-product-desc">Bộ boardgame trinh thám suy luận lấy cảm hứng từ làng quê Bắc Bộ cuối thế kỷ XIX. Thu thập manh mối, đối chiếu lời khai và tìm ra lời giải cho vụ án.</p>
            <div className="store-product-includes"><span>THÀNH PHẦN BỘ TRÒ CHƠI</span><p>Thẻ nghi phạm · Thẻ hung khí · Bản đồ điều tra · Luật chơi và phụ kiện</p></div>
            <div className="store-price-block"><span>GIÁ BÁN</span><strong>{formatPrice(productPrice)}</strong></div>
            <div className="store-buy-row">
              <div className="quantity-control" aria-label="Chọn số lượng"><button onClick={() => setShopQty((q) => Math.max(1, q - 1))} aria-label="Giảm số lượng"><Minus size={14}/></button><span>{shopQty}</span><button onClick={() => setShopQty((q) => Math.min(99, q + 1))} aria-label="Tăng số lượng"><Plus size={14}/></button></div>
              <button className="button-primary store-add-button" onClick={addToCart}>THÊM VÀO GIỎ HÀNG <ArrowUpRight size={16} aria-hidden="true" /></button>
            </div>
            <div className="store-stock-note"><Check size={14}/> Sản phẩm chính thức · Giá niêm yết bằng VNĐ</div>
          </div>
        </article>
      </section>

      <section className="final-cta"><svg width="0" height="0" className="absolute" aria-hidden="true"><defs><filter id="cta-logo-transparency" colorInterpolationFilters="sRGB"><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  2.6 0 -2.6 0 0" /></filter></defs></svg><img className="cta-logo-mark" src="/assets/poster/official-mark.png" alt="" /><div className="eyebrow">HỒ SƠ VẪN ĐANG MỞ</div><h2>Bạn có thể tìm ra<br/><em>hung thủ<span className="display-question">?</span></em></h2><p>Quan sát. Suy luận. Đặt nghi vấn.</p><button className="button-primary" onClick={()=>jump('map')}>Bắt đầu điều tra <ArrowUpRight size={16}/></button><div className="cta-number">VỤ VIỆC SỐ 018 — 1898</div></section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><img className="footer-logo" src="/assets/poster/official-logo.png" alt="Logo Án Trong Sương"/><p>Boardgame trinh thám lấy cảm hứng từ văn hóa và không gian làng quê Việt Nam.</p></div><div className="footer-links"><span>HỒ SƠ</span>{navItems.slice(1).map(([label,id])=><button key={id} onClick={()=>jump(id)}>{label}</button>)}</div><div className="footer-colophon"><span>THÔNG TIN DỰ ÁN</span><p>Một dự án board game trinh thám lịch sử Việt Nam.</p><p className="footer-date">BẮC BỘ · CUỐI THẾ KỶ XIX</p></div></div><div className="footer-bottom"><span>© ÁN TRONG SƯƠNG</span><span>QUAN SÁT · SUY LUẬN · KẾT LUẬN</span><a href="#home" onClick={(e)=>{e.preventDefault();jump('home')}}>TRỞ VỀ ĐẦU TRANG ↑</a></div></footer>
    {cartOpen && <div className="utility-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setCartOpen(false)}><aside className="utility-drawer cart-drawer" role="dialog" aria-modal="true" aria-label="Giỏ hàng"><div className="utility-head"><div><span className="eyebrow">GIAN HÀNG ÁN TRONG SƯƠNG</span><h2>Giỏ hàng <small>({cartQty})</small></h2></div><button className="utility-close" onClick={() => setCartOpen(false)} aria-label="Đóng giỏ hàng"><X/></button></div>{cartQty > 0 ? <><div className="cart-line-item"><div className="cart-thumb"><img src="/assets/products/an-trong-suong-boardgame-set.png" alt="Bộ boardgame Án Trong Sương"/></div><div className="cart-line-copy"><b>Án Trong Sương — Phiên Bản Thường</b><span>{formatPrice(productPrice)}</span><div className="quantity-control cart-quantity"><button onClick={() => changeCartQty(cartQty - 1)} aria-label="Giảm số lượng"><Minus size={13}/></button><span>{cartQty}</span><button onClick={() => changeCartQty(cartQty + 1)} aria-label="Tăng số lượng"><Plus size={13}/></button></div></div><button className="cart-remove" onClick={() => changeCartQty(0)} aria-label="Xóa sản phẩm"><Trash2 size={17}/></button></div><div className="cart-summary"><div><span>Tạm tính</span><b>{formatPrice(cartQty * productPrice)}</b></div><small>Phí vận chuyển sẽ được xác nhận khi hoàn tất thông tin đặt hàng.</small><button className="button-primary cart-checkout" onClick={() => { setCartOpen(false); setAccountMessage('Chức năng đặt hàng trực tuyến sẽ được mở khi website kết nối hệ thống xử lý đơn hàng.'); setAccountOpen(true); }}>TIẾN HÀNH ĐẶT HÀNG <ArrowUpRight size={16}/></button><button className="cart-continue" onClick={() => setCartOpen(false)}>TIẾP TỤC XEM SẢN PHẨM</button></div></> : <div className="cart-empty"><ShoppingBag size={34}/><h3>Giỏ hàng đang trống</h3><p>Thêm bộ boardgame Án Trong Sương để bắt đầu đơn hàng của bạn.</p><button className="button-primary" onClick={() => { setCartOpen(false); jump('shop'); }}>KHÁM PHÁ SẢN PHẨM</button></div>}</aside></div>}
    {accountOpen && <div className="utility-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setAccountOpen(false)}><section className="utility-dialog account-dialog" role="dialog" aria-modal="true" aria-label="Tài khoản"><button className="utility-close account-close" onClick={() => setAccountOpen(false)} aria-label="Đóng tài khoản"><X/></button><div className="account-mark"><HeaderIcon kind="account" size={22} /></div><span className="eyebrow">HỒ SƠ THÀNH VIÊN</span><h2>{accountMode === 'login' ? 'Chào mừng trở lại.' : 'Tạo hồ sơ của bạn.'}</h2><p className="account-intro">Lưu lại thông tin và theo dõi hành trình cùng Án Trong Sương.</p><div className="account-tabs"><button className={accountMode === 'login' ? 'active' : ''} onClick={() => { setAccountMode('login'); setAccountMessage(''); }}>ĐĂNG NHẬP</button><button className={accountMode === 'register' ? 'active' : ''} onClick={() => { setAccountMode('register'); setAccountMessage(''); }}>ĐĂNG KÝ</button></div><form className="account-form" onSubmit={(e) => { e.preventDefault(); setAccountMessage('Giao diện tài khoản đã sẵn sàng. Đăng nhập và đăng ký sẽ hoạt động sau khi kết nối hệ thống tài khoản.'); }}><label>ĐỊA CHỈ EMAIL<input type="email" value={accountEmail} onChange={(e) => setAccountEmail(e.target.value)} placeholder="name@example.com" required/></label>{accountMode === 'register' && <label>HỌ VÀ TÊN<input type="text" placeholder="Tên của bạn" required/></label>}<label>MẬT KHẨU<input type="password" placeholder="Nhập mật khẩu" minLength={6} required/></label><button className="button-primary account-submit" type="submit">{accountMode === 'login' ? 'ĐĂNG NHẬP' : 'TẠO TÀI KHOẢN'} <ArrowUpRight size={15}/></button></form>{accountMessage && <p className="account-message" role="status">{accountMessage}</p>}<small className="account-disclaimer">Bản giao diện xem trước · Chưa kết nối backend xác thực.</small></section></div>}
    <Modal item={activeModal?.item || null} type={activeModal?.type || 'location'} onClose={closeModal}/>
  </div>;
}

export default App;

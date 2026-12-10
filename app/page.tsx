 "use client";

import { useMemo, useState } from "react";
import { Search, ShoppingBag, Star, Menu, ArrowRight, ShieldCheck, TrendingUp, Heart, ChevronDown } from "lucide-react";

const categories = [
  { name: "อิเล็กทรอนิกส์", icon: "📱", count: "สินค้าไอทีและแกดเจ็ต" },
  { name: "บ้านและไลฟ์สไตล์", icon: "🏡", count: "ของใช้ในบ้าน" },
  { name: "ความงามและสุขภาพ", icon: "✨", count: "ดูแลตัวเองทุกวัน" },
  { name: "แฟชั่น", icon: "👕", count: "เสื้อผ้าและเครื่องแต่งกาย" },
  { name: "แม่และเด็ก", icon: "🧸", count: "ของใช้สำหรับครอบครัว" },
  { name: "กีฬาและกิจกรรม", icon: "🏃", count: "ออกกำลังกายและกลางแจ้ง" },
  { name: "อาหารและเครื่องดื่ม", icon: "🍵", count: "ของกินของใช้" },
  { name: "ยานยนต์", icon: "🚗", count: "อุปกรณ์รถยนต์และมอเตอร์ไซค์" },
];

const products = [
  { id: 1, name: "หูฟังไร้สาย Bluetooth เสียงคมชัด", category: "อิเล็กทรอนิกส์", price: "฿259", rating: "4.9", reviews: "12.4k", tag: "ขายดี", emoji: "🎧", color: "lavender" },
  { id: 2, name: "โคมไฟตั้งโต๊ะ LED ปรับแสงได้", category: "บ้านและไลฟ์สไตล์", price: "฿189", rating: "4.8", reviews: "8.2k", tag: "คุ้มค่า", emoji: "💡", color: "cream" },
  { id: 3, name: "กระบอกน้ำเก็บอุณหภูมิ สเตนเลส", category: "บ้านและไลฟ์สไตล์", price: "฿329", rating: "4.9", reviews: "6.8k", tag: "ยอดนิยม", emoji: "🥤", color: "mint" },
  { id: 4, name: "กระเป๋าสะพายดีไซน์มินิมอล", category: "แฟชั่น", price: "฿399", rating: "4.8", reviews: "5.1k", tag: "มาแรง", emoji: "👜", color: "pink" },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("ทั้งหมด");
  const [mobileMenu, setMobileMenu] = useState(false);
  const filtered = useMemo(() => products.filter(p =>
    (activeCategory === "ทั้งหมด" || p.category === activeCategory) &&
    p.name.toLowerCase().includes(query.toLowerCase())
  ), [query, activeCategory]);

  return (
    <main>
      <div className="topline">คัดสรรตัวเลือกที่น่าสนใจ เพื่อการตัดสินใจที่ง่ายขึ้น</div>
      <header className="header wrap">
        <a className="brand" href="#"><span className="brand-mark">TC</span><span>TOP CHOICE <b>THAILAND</b><small>เลือกสิ่งที่ใช่ ในแบบที่ดีที่สุด</small></span></a>
        <nav className={mobileMenu ? "nav open" : "nav"}>
          <a href="#home">หน้าแรก</a><a href="#categories">หมวดหมู่สินค้า</a><a href="#ranking">จัดอันดับสินค้า</a><a href="#about">เกี่ยวกับเรา</a>
        </nav>
        <div className="header-actions"><a className="admin-link" href="#ranking">สำรวจสินค้า <ArrowRight size={16}/></a><button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="เปิดเมนู"><Menu/></button></div>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> แพลตฟอร์มค้นหาสินค้าแนะนำ</div>
          <h1>เลือกสิ่งที่ใช่<br/><em>ในแบบที่ดีที่สุด</em></h1>
          <p>รวมตัวเลือกสินค้าน่าสนใจจากหลากหลายหมวดหมู่ ช่วยให้คุณค้นหา เปรียบเทียบ และตัดสินใจได้ง่ายขึ้นในที่เดียว</p>
          <div className="searchbox"><Search size={20}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="ค้นหาสินค้าที่คุณกำลังมองหา..."/><button onClick={() => document.getElementById("ranking")?.scrollIntoView({behavior:"smooth"})}>ค้นหา</button></div>
          <div className="hero-notes"><span><ShieldCheck size={16}/> คัดสรรข้อมูลอย่างโปร่งใส</span><span><TrendingUp size={16}/> อัปเดตอันดับสินค้า</span></div>
        </div>
        <div className="hero-art">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-card card-main"><span className="art-label">CHOICE OF THE DAY</span><div className="art-product">🎧</div><strong>ค้นพบสิ่งที่ใช่</strong><small>ตัวเลือกที่น่าสนใจสำหรับคุณ</small></div>
          <div className="float-bubble bubble-star"><Star fill="currentColor" size={16}/> 4.9 คะแนน</div><div className="float-bubble bubble-top">TOP 10 <span>อันดับแนะนำ</span></div>
          <div className="sparkle s1">✦</div><div className="sparkle s2">✧</div>
        </div>
      </section>

      <section className="trust-strip"><div className="wrap trust-inner"><span><b>ค้นหาง่าย</b><small>รวมหมวดหมู่ไว้ในที่เดียว</small></span><span><b>เปรียบเทียบได้</b><small>ช่วยประกอบการตัดสินใจ</small></span><span><b>เลือกอย่างมั่นใจ</b><small>แสดงข้อมูลประกอบชัดเจน</small></span></div></section>

      <section className="section wrap" id="categories">
        <div className="section-heading"><div><div className="eyebrow">ค้นหาตามความสนใจ</div><h2>เลือกดูตามหมวดหมู่</h2><p>ค้นพบสินค้าในหมวดหมู่ที่คุณสนใจ</p></div><a className="text-link" href="#ranking">ดูสินค้าทั้งหมด <ArrowRight size={16}/></a></div>
        <div className="category-grid">{categories.map(c => <button key={c.name} className={`category ${activeCategory === c.name ? "selected" : ""}`} onClick={() => {setActiveCategory(activeCategory === c.name ? "ทั้งหมด" : c.name); document.getElementById("ranking")?.scrollIntoView({behavior:"smooth"});}}><span className="category-icon">{c.icon}</span><b>{c.name}</b><small>{c.count}</small></button>)}</div>
      </section>

      <section className="section ranking-section" id="ranking"><div className="wrap">
        <div className="section-heading"><div><div className="eyebrow">สินค้าแนะนำประจำเว็บไซต์</div><h2>อันดับสินค้าน่าสนใจ</h2><p>ตัวอย่างหน้าจัดอันดับสินค้า — ข้อมูลสินค้าจริงจะเชื่อมต่อในขั้นตอนถัดไป</p></div><div className="sort-wrap"><span>เรียงตาม</span><button>คะแนนแนะนำ <ChevronDown size={15}/></button></div></div>
        <div className="filter-row"><button className={activeCategory === "ทั้งหมด" ? "filter active" : "filter"} onClick={() => setActiveCategory("ทั้งหมด")}>ทั้งหมด</button>{categories.slice(0,5).map(c => <button key={c.name} className={activeCategory === c.name ? "filter active" : "filter"} onClick={() => setActiveCategory(c.name)}>{c.name}</button>)}</div>
        <div className="product-grid">{filtered.length ? filtered.map((p,i) => <article className="product-card" key={p.id}><div className={`product-image ${p.color}`}><span className="rank">อันดับ {i+1}</span><span className="product-emoji">{p.emoji}</span><span className="tag">{p.tag}</span><button className="heart" aria-label="บันทึกสินค้า"><Heart size={17}/></button></div><div className="product-info"><small className="product-category">{p.category}</small><h3>{p.name}</h3><div className="rating"><Star size={15} fill="currentColor"/> <b>{p.rating}</b><span>({p.reviews} รีวิว)</span></div><div className="product-bottom"><strong>{p.price}</strong><button onClick={() => alert("ระบบลิงก์สินค้า Shopee จะเชื่อมต่อในขั้นตอนถัดไป")}>ดูสินค้า <ArrowRight size={15}/></button></div></div></article>) : <div className="empty">ไม่พบสินค้าที่ตรงกับคำค้นหา ลองค้นหาด้วยคำอื่น</div>}</div>
        <div className="ranking-cta"><div><b>อยากดูอันดับเพิ่มเติม?</b><span>เตรียมพบกับการจัดอันดับ TOP 10, TOP 50 และ TOP 100</span></div><button onClick={() => alert("ระบบจัดอันดับเต็มรูปแบบกำลังอยู่ระหว่างพัฒนา")}>ดูอันดับทั้งหมด <ArrowRight size={16}/></button></div>
      </div></section>

      <section className="about wrap" id="about"><div className="about-icon">✦</div><div><div className="eyebrow">เกี่ยวกับ TOP CHOICE THAILAND</div><h2>ช่วยให้การเลือกซื้อ<br/>เป็นเรื่องง่ายกว่าเดิม</h2><p>เราออกแบบพื้นที่รวบรวมข้อมูลสินค้าและตัวเลือกที่น่าสนใจ เพื่อให้คุณใช้ประกอบการตัดสินใจได้สะดวกยิ่งขึ้น โดยจะพัฒนาระบบข้อมูลและการจัดอันดับอย่างต่อเนื่อง</p></div><div className="about-stat"><strong>TH</strong><span>แพลตฟอร์มเพื่อคนไทย</span></div></section>

      <footer><div className="wrap footer-inner"><a className="brand footer-brand" href="#"><span className="brand-mark">TC</span><span>TOP CHOICE <b>THAILAND</b><small>เลือกสิ่งที่ใช่ ในแบบที่ดีที่สุด</small></span></a><p>© 2026 TOP CHOICE THAILAND. สงวนลิขสิทธิ์</p><small>ข้อมูลสินค้าและอันดับเป็นตัวอย่างสำหรับการพัฒนาเว็บไซต์</small></div></footer>
    </main>
  );
}
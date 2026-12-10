
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Star,
  Menu,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Heart,
  ChevronDown,
} from "lucide-react";
import { supabase } from "../lib/supabase";

type Category = {
  id: string;
  name: string;
  slug: string;
};

type Product = {
  id: string;
  category_id: string | null;
  name: string;
  description: string | null;
  image_url: string | null;
  price: number | null;
  original_price: number | null;
  rating: number | null;
  review_count: number | null;
  sold_count: number | null;
  shopee_url: string | null;
  is_featured: boolean | null;
  status: string | null;
  rank_score: number | null;
};

const categoryIcons: Record<string, string> = {
  electronics: "📱",
  "home-garden": "🏡",
  "health-beauty": "✨",
  fashion: "👕",
  "mom-and-baby": "🧸",
  sports: "🏃",
};

const categoryDescriptions: Record<string, string> = {
  electronics: "สินค้าไอทีและแกดเจ็ต",
  "home-garden": "ของใช้ในบ้าน",
  "health-beauty": "ดูแลตัวเองทุกวัน",
  fashion: "เสื้อผ้าและเครื่องแต่งกาย",
  "mom-and-baby": "ของใช้สำหรับครอบครัว",
  sports: "ออกกำลังกายและกลางแจ้ง",
};

function ProductImage({ url, name }: { url: string | null; name: string }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [url]);

  if (!url || failed) {
    return (
      <div className="product-image-fallback" role="img" aria-label={name}>
        <span>🛍️</span>
        <small>ไม่มีภาพสินค้า</small>
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={name}
      loading="eager"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        minHeight: "190px",
        objectFit: "contain",
        padding: "12px",
      }}
    />
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("ทั้งหมด");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      setError("");

      try {
        const [categoryResult, productResult] = await Promise.all([
          supabase
            .from("categories")
            .select("id,name,slug")
            .eq("is_active", true)
            .order("name"),
          supabase
            .from("products")
            .select("*")
            .eq("status", "published")
            .order("rank_score", { ascending: false }),
        ]);

        if (categoryResult.error) throw categoryResult.error;
        if (productResult.error) throw productResult.error;

        setCategories(categoryResult.data || []);
        setProducts(productResult.data || []);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "ไม่สามารถโหลดข้อมูลได้"
        );
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const category = categories.find((c) => c.id === p.category_id);

      const categoryMatches =
        activeCategory === "ทั้งหมด" ||
        category?.name === activeCategory;

      const searchMatches = p.name
        .toLowerCase()
        .includes(query.toLowerCase());

      return categoryMatches && searchMatches;
    });
  }, [products, categories, query, activeCategory]);

  const money = (value: number | null) =>
    value == null
      ? "สอบถามราคา"
      : `฿${Number(value).toLocaleString("th-TH")}`;

  return (
    <main>
      <div className="topline">
        คัดสรรตัวเลือกที่น่าสนใจ เพื่อการตัดสินใจที่ง่ายขึ้น
      </div>

      <header className="header wrap">
        <a className="brand" href="#">
          <span className="brand-mark">TC</span>
          <span>
            TOP CHOICE <b>THAILAND</b>
            <small>เลือกสิ่งที่ใช่ ในแบบที่ดีที่สุด</small>
          </span>
        </a>

        <nav className={mobileMenu ? "nav open" : "nav"}>
          <a href="#home" onClick={() => setMobileMenu(false)}>หน้าแรก</a>
          <a href="#categories" onClick={() => setMobileMenu(false)}>หมวดหมู่สินค้า</a>
          <a href="#ranking" onClick={() => setMobileMenu(false)}>จัดอันดับสินค้า</a>
          <a href="#about" onClick={() => setMobileMenu(false)}>เกี่ยวกับเรา</a>
        </nav>

        <div className="header-actions">
          <a className="admin-link" href="#ranking">
            สำรวจสินค้า <ArrowRight size={16} />
          </a>
          <button
            className="mobile-toggle"
            onClick={() => setMobileMenu(!mobileMenu)}
            aria-label="เปิดเมนู"
          >
            <Menu />
          </button>
        </div>
      </header>

      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pulse" /> แพลตฟอร์มค้นหาสินค้าแนะนำ
          </div>

          <h1>
            เลือกสิ่งที่ใช่
            <br />
            <em>ในแบบที่ดีที่สุด</em>
          </h1>

          <p>
            รวมตัวเลือกสินค้าน่าสนใจจากหลากหลายหมวดหมู่
            ช่วยให้คุณค้นหา เปรียบเทียบ และตัดสินใจได้ง่ายขึ้นในที่เดียว
          </p>

          <div className="searchbox">
            <Search size={20} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ค้นหาสินค้าที่คุณกำลังมองหา..."
            />
            <button
              onClick={() =>
                document.getElementById("ranking")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              ค้นหา
            </button>
          </div>

          <div className="hero-notes">
            <span><ShieldCheck size={16} /> คัดสรรข้อมูลอย่างโปร่งใส</span>
            <span><TrendingUp size={16} /> อัปเดตอันดับสินค้า</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card card-main">
            <span className="art-label">CHOICE OF THE DAY</span>
            <div className="art-product">🎧</div>
            <strong>ค้นพบสิ่งที่ใช่</strong>
            <small>ตัวเลือกที่น่าสนใจสำหรับคุณ</small>
          </div>
          <div className="float-bubble bubble-star">
            <Star fill="currentColor" size={16} /> สินค้าแนะนำ
          </div>
          <div className="float-bubble bubble-top">
            TOP 10 <span>อันดับแนะนำ</span>
          </div>
          <div className="sparkle s1">✦</div>
          <div className="sparkle s2">✧</div>
        </div>
      </section>

      <section className="trust-strip">
        <div className="wrap trust-inner">
          <span><b>ค้นหาง่าย</b><small>รวมหมวดหมู่ไว้ในที่เดียว</small></span>
          <span><b>เปรียบเทียบได้</b><small>ช่วยประกอบการตัดสินใจ</small></span>
          <span><b>เลือกอย่างมั่นใจ</b><small>แสดงข้อมูลประกอบชัดเจน</small></span>
        </div>
      </section>

      <section className="section wrap" id="categories">
        <div className="section-heading">
          <div>
            <div className="eyebrow">ค้นหาตามความสนใจ</div>
            <h2>เลือกดูตามหมวดหมู่</h2>
            <p>ค้นพบสินค้าในหมวดหมู่ที่คุณสนใจ</p>
          </div>
          <a className="text-link" href="#ranking">
            ดูสินค้าทั้งหมด <ArrowRight size={16} />
          </a>
        </div>

        <div className="category-grid">
          {categories.map((c) => (
            <button
              key={c.id}
              className={`category ${activeCategory === c.name ? "selected" : ""}`}
              onClick={() =>
                setActiveCategory(
                  activeCategory === c.name ? "ทั้งหมด" : c.name
                )
              }
            >
              <span className="category-icon">
                {categoryIcons[c.slug] || "🛍️"}
              </span>
              <b>{c.name}</b>
              <small>{categoryDescriptions[c.slug] || "เลือกชมสินค้า"}</small>
            </button>
          ))}
        </div>
      </section>

      <section className="section ranking-section" id="ranking">
        <div className="wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">สินค้าแนะนำประจำเว็บไซต์</div>
              <h2>อันดับสินค้าน่าสนใจ</h2>
              <p>ข้อมูลสินค้าและอันดับจากฐานข้อมูล TOP CHOICE THAILAND</p>
            </div>
            <div className="sort-wrap">
              <span>เรียงตาม</span>
              <button>คะแนนแนะนำ <ChevronDown size={15} /></button>
            </div>
          </div>

          <div className="filter-row">
            <button
              className={activeCategory === "ทั้งหมด" ? "filter active" : "filter"}
              onClick={() => setActiveCategory("ทั้งหมด")}
            >
              ทั้งหมด
            </button>

            {categories.map((c) => (
              <button
                key={c.id}
                className={activeCategory === c.name ? "filter active" : "filter"}
                onClick={() => setActiveCategory(c.name)}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {loading ? (
              <div className="empty">กำลังโหลดข้อมูลสินค้า...</div>
            ) : error ? (
              <div className="empty">ไม่สามารถโหลดข้อมูลได้: {error}</div>
            ) : filtered.length ? (
              filtered.map((p, i) => {
                const category = categories.find(
                  (c) => c.id === p.category_id
                );

                return (
                  <article className="product-card" key={p.id}>
                    <div className="product-image cream">
                      <span className="rank">อันดับ {i + 1}</span>

                      <ProductImage url={p.image_url} name={p.name} />

                      {p.is_featured && (
                        <span className="tag">แนะนำ</span>
                      )}

                      <button className="heart" aria-label="บันทึกสินค้า">
                        <Heart size={17} />
                      </button>
                    </div>

                    <div className="product-info">
                      <small className="product-category">
                        {category?.name || "สินค้าแนะนำ"}
                      </small>

                      <h3>{p.name}</h3>

                      <div className="rating">
                        <Star size={15} fill="currentColor" />
                        <b>{p.rating ?? "-"}</b>
                        <span>
                          ({(p.review_count ?? 0).toLocaleString("th-TH")} รีวิว)
                        </span>
                      </div>

                      <div className="product-bottom">
                        <strong>{money(p.price)}</strong>

                        {p.shopee_url ? (
                          <a
                            href={p.shopee_url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            ดูสินค้า <ArrowRight size={15} />
                          </a>
                        ) : (
                          <span>ยังไม่มีลิงก์สินค้า</span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            ) : (
              <div className="empty">
                ไม่พบสินค้าที่ตรงกับคำค้นหา ลองค้นหาด้วยคำอื่น
              </div>
            )}
          </div>

          <div className="ranking-cta">
            <div>
              <b>อยากดูอันดับเพิ่มเติม?</b>
              <span>ติดตามการจัดอันดับสินค้า TOP CHOICE THAILAND</span>
            </div>
            <button onClick={() => setActiveCategory("ทั้งหมด")}>
              ดูสินค้าทั้งหมด <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="about wrap" id="about">
        <div className="about-icon">✦</div>
        <div>
          <div className="eyebrow">เกี่ยวกับ TOP CHOICE THAILAND</div>
          <h2>
            ช่วยให้การเลือกซื้อ
            <br />
            เป็นเรื่องง่ายกว่าเดิม
          </h2>
          <p>
            เรารวบรวมข้อมูลสินค้าและตัวเลือกที่น่าสนใจ
            เพื่อช่วยให้คุณประกอบการตัดสินใจได้สะดวกยิ่งขึ้น
          </p>
        </div>
        <div className="about-stat">
          <strong>TH</strong>
          <span>แพลตฟอร์มเพื่อคนไทย</span>
        </div>
      </section>

      <footer>
        <div className="wrap footer-inner">
          <a className="brand footer-brand" href="#">
            <span className="brand-mark">TC</span>
            <span>
              TOP CHOICE <b>THAILAND</b>
              <small>เลือกสิ่งที่ใช่ ในแบบที่ดีที่สุด</small>
            </span>
          </a>
          <p>© 2026 TOP CHOICE THAILAND. สงวนลิขสิทธิ์</p>
          <small>ข้อมูลสินค้าและอันดับอ้างอิงจากฐานข้อมูลเว็บไซต์</small>
        </div>
      </footer>
    </main>
  );
}

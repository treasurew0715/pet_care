"use client";

import { useEffect, useState } from "react";

const services = [
  {
    title: "基础沐浴",
    description: "温和清洁、吹干梳理、耳眼清洁、脚底毛修剪。",
    price: "¥88 起",
    image:
      "https://images.unsplash.com/photo-1581888227599-779811939961?auto=format&fit=crop&w=700&q=80",
    alt: "小狗洗护服务",
  },
  {
    title: "精修造型",
    description: "圆脸、泰迪装、柴犬线条修饰，适合需要焕新形象的宝贝。",
    price: "¥168 起",
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=700&q=80",
    alt: "狗狗造型修剪",
  },
  {
    title: "猫咪护理",
    description: "低刺激洗护、浮毛梳理、指甲修剪，提供安静独立护理时段。",
    price: "¥128 起",
    image:
      "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=700&q=80",
    alt: "猫咪护理服务",
  },
  {
    title: "深层养护",
    description: "祛味、蓬松、护毛素护理和局部毛结处理，让毛发更顺滑。",
    price: "¥58 起",
    image:
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=700&q=80",
    alt: "宠物深层护理",
  },
];

const environmentSlides = [
  {
    label: "Reception",
    title: "接待区",
    description: "温润木作、石材前台与中式园景细节，让到店第一刻就安静放松。",
    image: "/assets/environment-reception.png",
    alt: "中国高端宠物洗护店接待区环境",
  },
  {
    label: "Daily Care",
    title: "日常养护区",
    description: "开放式护理台、工具分区和可视化玻璃隔断，兼顾效率与卫生标准。",
    image: "/assets/environment-daily-care.png",
    alt: "中国高端宠物洗护店日常养护区环境",
  },
  {
    label: "Deep Spa",
    title: "深度洗护区",
    description: "独立洗护舱、蒸汽氛围与专业浴缸，适合深层清洁和毛发养护。",
    image: "/assets/environment-deep-spa.png",
    alt: "中国高端宠物洗护店深度洗护区环境",
  },
];

const steps = [
  ["01", "到店评估", "检查皮肤、毛结、耳道和情绪状态，确认适合的洗护方案。"],
  ["02", "分区清洁", "使用宠物专用洗护用品，耳眼口鼻避开刺激，重点清洁脚掌和腹部。"],
  ["03", "吹干梳理", "低温分层吹干，梳开浮毛，减少潮湿导致的皮肤不适。"],
  ["04", "护理反馈", "说明本次护理发现的问题，并提供日常梳毛和洗护周期建议。"],
];

const reviews = [
  {
    review: "我家比熊很怕吹风，美容师一直慢慢安抚，洗完毛蓬蓬的，眼周也修得很干净。",
    person: "安安主人",
    pet: "比熊 · 3岁",
  },
  {
    review: "猫咪第一次在外面洗澡，预约了独立时段，全程很安静，回家以后没有应激。",
    person: "芝麻主人",
    pet: "英短 · 2岁",
  },
  {
    review: "会提醒耳朵有点红，还教了我回家怎么擦。价格透明，护理过程也放心。",
    person: "豆包主人",
    pet: "柯基 · 4岁",
  },
  {
    review: "之前毛结很严重，本来担心要剃很多，店里先沟通再处理，最后造型比预期自然。",
    person: "丸子主人",
    pet: "泰迪 · 6岁",
  },
  {
    review: "护理结束会发照片和小结，脚底毛、指甲、耳朵都交代得很清楚，省心很多。",
    person: "可乐主人",
    pet: "金毛 · 5岁",
  },
  {
    review: "店里没有刺鼻香味，洗护区也能看到。胆小狗第一次没有一直发抖，真的很难得。",
    person: "南瓜主人",
    pet: "柴犬 · 2岁",
  },
  {
    review: "临时约到晚间档，工作人员还是很耐心。洗完抱出来香香软软，毛也顺了很多。",
    person: "奶茶主人",
    pet: "布偶 · 1岁",
  },
];

function PawMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7.1 10.3c1.1 0 2-1.2 2-2.7s-.9-2.7-2-2.7-2 1.2-2 2.7.9 2.7 2 2.7Zm9.8 0c1.1 0 2-1.2 2-2.7s-.9-2.7-2-2.7-2 1.2-2 2.7.9 2.7 2 2.7ZM12 9.8c1.2 0 2.2-1.4 2.2-3.1S13.2 3.6 12 3.6 9.8 5 9.8 6.7s1 3.1 2.2 3.1Zm-5.3 8.8c0-3.3 2.4-6.1 5.3-6.1s5.3 2.8 5.3 6.1c0 1.5-1 2.4-2.4 2.1l-1.7-.4a5.1 5.1 0 0 0-2.4 0l-1.7.4c-1.4.3-2.4-.6-2.4-2.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

function ArrowIcon({ direction }) {
  const path = direction === "prev" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6";

  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  const [environmentIndex, setEnvironmentIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);
  const [visibleReviews, setVisibleReviews] = useState(3);
  const maxReviewIndex = Math.max(reviews.length - visibleReviews, 0);

  const showEnvironmentSlide = (nextIndex) => {
    setEnvironmentIndex(
      (nextIndex + environmentSlides.length) % environmentSlides.length,
    );
  };

  const showReviewSlide = (nextIndex) => {
    if (nextIndex < 0) {
      setReviewIndex(maxReviewIndex);
      return;
    }

    if (nextIndex > maxReviewIndex) {
      setReviewIndex(0);
      return;
    }

    setReviewIndex(nextIndex);
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      setEnvironmentIndex((currentIndex) => (currentIndex + 1) % environmentSlides.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReviewIndex((currentIndex) => (currentIndex >= maxReviewIndex ? 0 : currentIndex + 1));
    }, 4300);

    return () => window.clearInterval(timer);
  }, [maxReviewIndex]);

  useEffect(() => {
    const updateVisibleReviews = () => {
      setVisibleReviews(window.matchMedia("(max-width: 900px)").matches ? 1 : 3);
    };

    updateVisibleReviews();
    window.addEventListener("resize", updateVisibleReviews);

    return () => window.removeEventListener("resize", updateVisibleReviews);
  }, []);

  useEffect(() => {
    setReviewIndex((currentIndex) => Math.min(currentIndex, maxReviewIndex));
  }, [maxReviewIndex]);

  return (
    <>
      <header className="topbar">
        <nav className="nav" aria-label="主导航">
          <a className="brand" href="#top" aria-label="泡泡爪印宠物洗护店首页">
            <span className="brand-mark">
              <PawMark />
            </span>
            泡泡爪印
          </a>
          <div className="nav-links">
            <a href="#services">洗护项目</a>
            <a href="#environment">店内环境</a>
            <a href="#process">护理流程</a>
            <a href="#booking">预约到店</a>
            <a href="#contact">门店信息</a>
          </div>
          <a className="nav-cta" href="#booking">
            立即预约
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero" aria-label="宠物洗护店介绍">
          <div className="hero-inner">
            <div className="eyebrow">温和洗护 · 透明护理 · 当日可约</div>
            <h1>给毛孩子一场干净舒服的放松澡</h1>
            <p className="hero-copy">
              从基础沐浴、祛味护理到精修造型，泡泡爪印为猫咪和狗狗提供低压、细致、可视化的洗护服务。
            </p>
            <div className="hero-actions">
              <a className="btn" href="#booking">
                预约洗护
              </a>
              <a className="btn secondary" href="#services">
                查看价目
              </a>
            </div>
          </div>
          <div className="hero-strip" aria-label="门店优势">
            <div className="hero-stat">
              <strong>45-120 分钟</strong>
              <span>按体型与毛量安排护理时长</span>
            </div>
            <div className="hero-stat">
              <strong>一宠一巾</strong>
              <span>工具分区消毒，减少交叉接触</span>
            </div>
            <div className="hero-stat">
              <strong>可视护理</strong>
              <span>到店可看护理区，结束发送照片</span>
            </div>
          </div>
        </section>

        <section className="services" id="services">
          <div className="wrap">
            <div className="section-head">
              <h2>洗护项目</h2>
              <p>按宠物状态选择服务，也可以到店后由美容师评估毛结、皮肤和耳道情况再确认。</p>
            </div>
            <div className="service-grid">
              {services.map((service) => (
                <article className="card service-card" key={service.title}>
                  <img src={service.image} alt={service.alt} />
                  <div className="card-body">
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                    <div className="price">{service.price}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="environment" id="environment">
          <div className="wrap">
            <div className="section-head">
              <h2>店内环境</h2>
              <p>AI 绘制的门店空间参考图，呈现接待、日常养护与深度洗护三个核心区域的高端洗护体验。</p>
            </div>
            <div className="environment-carousel" aria-label="店内环境轮播图">
              <div
                className="environment-track"
                style={{ transform: `translateX(-${environmentIndex * 100}%)` }}
              >
                {environmentSlides.map((slide) => (
                  <article className="environment-slide" key={slide.title}>
                    <img src={slide.image} alt={slide.alt} />
                    <div className="environment-caption">
                      <span>{slide.label}</span>
                      <h3>{slide.title}</h3>
                      <p>{slide.description}</p>
                    </div>
                  </article>
                ))}
              </div>
              <div className="environment-dots" aria-label="选择环境图片">
                {environmentSlides.map((slide, index) => (
                  <button
                    className={`environment-dot ${index === environmentIndex ? "is-active" : ""}`}
                    type="button"
                    aria-label={`查看${slide.title}`}
                    key={slide.title}
                    onClick={() => showEnvironmentSlide(index)}
                  />
                ))}
              </div>
              <div className="environment-controls">
                <button
                  className="environment-arrow"
                  type="button"
                  aria-label="上一张"
                  onClick={() => showEnvironmentSlide(environmentIndex - 1)}
                >
                  <ArrowIcon direction="prev" />
                </button>
                <button
                  className="environment-arrow"
                  type="button"
                  aria-label="下一张"
                  onClick={() => showEnvironmentSlide(environmentIndex + 1)}
                >
                  <ArrowIcon direction="next" />
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="process">
          <div className="wrap process">
            <div className="process-media" role="img" aria-label="两只狗狗在店内等待洗护" />
            <div>
              <div className="section-head">
                <h2>护理流程</h2>
                <p>每一步都尽量减少宠物压力，让主人放心、宠物舒服。</p>
              </div>
              <div className="steps">
                {steps.map(([number, title, description]) => (
                  <div className="step" key={number}>
                    <div className="step-num">{number}</div>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="wrap booking-layout">
            <div>
              <h2>现在预约，今天就能香香回家</h2>
              <p>留下宠物信息和期望时间，我们会尽快确认档期。大型犬、长毛猫和重度毛结建议提前电话沟通。</p>
              <div className="booking-list">
                <div>✓ 独立猫咪护理时段</div>
                <div>✓ 小型犬最快 45 分钟完成</div>
                <div>✓ 支持会员储值与月度护理套餐</div>
              </div>
            </div>
            <form className="form">
              <div className="field">
                <label htmlFor="name">主人姓名</label>
                <input id="name" type="text" placeholder="例如：林女士" />
              </div>
              <div className="field">
                <label htmlFor="phone">联系电话</label>
                <input id="phone" type="tel" placeholder="请输入手机号" />
              </div>
              <div className="field">
                <label htmlFor="pet">宠物类型</label>
                <select id="pet">
                  <option>小型犬</option>
                  <option>中大型犬</option>
                  <option>猫咪</option>
                  <option>其他宠物</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="service">预约项目</label>
                <select id="service">
                  <option>基础沐浴</option>
                  <option>精修造型</option>
                  <option>猫咪护理</option>
                  <option>深层养护</option>
                </select>
              </div>
              <div className="field full">
                <label htmlFor="note">备注</label>
                <textarea id="note" placeholder="宠物名字、体重、是否怕吹风或有皮肤敏感" />
              </div>
              <button className="btn" type="button">
                提交预约
              </button>
            </form>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="wrap">
            <div className="section-head">
              <h2>主人反馈</h2>
              <p>细节会被看见，脾气也会被照顾。我们希望每次洗护都像一次安心托付。</p>
            </div>
            <div className="review-carousel" aria-label="客户评价轮播">
              <div className="review-window">
                <div
                  className="review-track"
                  style={{
                    "--review-visible": visibleReviews,
                    transform: `translateX(calc(-${reviewIndex} * (100% / var(--review-visible))))`,
                  }}
                >
                  {reviews.map(({ review, person, pet }) => (
                    <div className="review-item" key={person}>
                      <article className="card review-card">
                        <div className="stars">★★★★★</div>
                        <p>{review}</p>
                        <div className="person">{person}</div>
                        <div className="pet-tag">{pet}</div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
              <div className="review-footer">
                <div className="review-dots" aria-label="选择客户评价">
                  {Array.from({ length: maxReviewIndex + 1 }).map((_, index) => (
                    <button
                      className={`review-dot ${index === reviewIndex ? "is-active" : ""}`}
                      type="button"
                      aria-label={`查看第${index + 1}组客户评价`}
                      key={index}
                      onClick={() => showReviewSlide(index)}
                    />
                  ))}
                </div>
                <div className="review-controls">
                  <button
                    className="review-arrow"
                    type="button"
                    aria-label="上一条评价"
                    onClick={() => showReviewSlide(reviewIndex - 1)}
                  >
                    <ArrowIcon direction="prev" />
                  </button>
                  <button
                    className="review-arrow"
                    type="button"
                    aria-label="下一条评价"
                    onClick={() => showReviewSlide(reviewIndex + 1)}
                  >
                    <ArrowIcon direction="next" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <div className="section-head">
              <h2>门店信息</h2>
              <p>欢迎提前预约，也可以带宠物到店先做护理评估。</p>
            </div>
            <div className="contact-layout">
              <div
                className="map-panel"
                role="img"
                aria-label="AI 绘制的泡泡爪印青岛凯德 Mall 门店位置地图，门店位于山东省青岛市市北区黑龙江南路18号凯德mall 1层 11a/11b号"
              />
              <div className="info-panel">
                <div className="info-row">
                  <strong>地址</strong>
                  <span>山东省青岛市市北区黑龙江南路18号凯德mall 1层 11a/11b号</span>
                </div>
                <div className="info-row">
                  <strong>电话</strong>
                  <span>021-6888-1024</span>
                </div>
                <div className="info-row">
                  <strong>营业时间</strong>
                  <span>周一至周日 10:00 - 20:30</span>
                </div>
                <div className="info-row">
                  <strong>到店提示</strong>
                  <span>初次到店请携带疫苗记录，洗护前 2 小时避免大量进食。</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-inner">
          <span>© 2026 泡泡爪印宠物洗护店</span>
          <span>温柔洗护，认真对待每一只小客人</span>
        </div>
      </footer>
    </>
  );
}

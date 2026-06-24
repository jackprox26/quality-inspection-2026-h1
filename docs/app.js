(function () {
  const data = window.REPORT_DATA;
  const total = data.slides.length;
  let current = normalizeIndex(getRequestedSlide());
  const deck = document.getElementById("deck");

  function esc(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function normalizeIndex(n) {
    const v = Number.isFinite(n) ? n : 0;
    return Math.max(0, Math.min(total - 1, v));
  }

  function getRequestedSlide() {
    const params = new URLSearchParams(window.location.search);
    if (params.has("slide")) return Number(params.get("slide")) - 1;
    const m = window.location.hash.match(/(\d+)/);
    return m ? Number(m[1]) - 1 : 0;
  }

  function navHtml(slide) {
    return data.nav
      .map((item, index) => `<span class="${index === slide.navIndex ? "current" : ""}">${esc(item)}</span>`)
      .join('<b class="nav-sep">｜</b>');
  }

  function chrome(slide, body) {
    if (slide.type === "cover") return renderCover(slide);
    const progress = `${slide.sectionProgress} · ${String(slide.page).padStart(2, "0")}/${String(total).padStart(2, "0")}`;
    return `
      <section class="slide active" data-page="${slide.page}">
        <header class="topbar">
          <div class="top-left">
            <div class="eyebrow">${esc(slide.sectionProgress)}</div>
            <h1 class="slide-title">${esc(slide.title)}</h1>
          </div>
          <div class="running">
            <div class="module-nav">${navHtml(slide)}</div>
            <div class="page-progress">板块进度 · ${esc(progress)}</div>
          </div>
        </header>
        <div class="slide-main reveal">${body}</div>
        <footer class="footer">
          <span>${esc(data.meta.footer)}</span>
          <span>${esc(slide.source)}</span>
        </footer>
        <div class="progress-line"><div class="progress-fill" style="--progress:${(slide.page / total) * 100}%"></div></div>
      </section>
    `;
  }

  function renderCover(slide) {
    return `
      <section class="slide cover active" data-page="1">
        <div class="cover-content">
          <div class="cover-header">
            <div class="brand">SHEIN</div>
            <div class="cover-page">01 / 12</div>
          </div>
          <div class="cover-center reveal">
            <div class="cover-kicker"></div>
            <h1 class="cover-title">${esc(slide.title)}</h1>
            <p class="cover-subtitle">${esc(slide.subtitle)}</p>
            <div class="cover-presenter">${esc(slide.presenter)}</div>
          </div>
          <div class="cover-footer">
            <div class="cover-nav">${esc(slide.coverNav)}</div>
            <div>${esc(data.meta.footer)}</div>
          </div>
          <div class="progress-line"><div class="progress-fill" style="--progress:${(slide.page / total) * 100}%"></div></div>
        </div>
      </section>
    `;
  }

  function renderSlide(slide) {
    const fn = renderers[slide.type];
    deck.innerHTML = chrome(slide, fn ? fn(slide) : `<div></div>`);
    window.location.hash = `#/${slide.page}`;
  }

  function fmt(n) {
    return Number(n).toLocaleString("zh-CN");
  }

  function svgText(x, y, text, size = 16, fill = "#142033", anchor = "middle", weight = 700) {
    return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}">${esc(text)}</text>`;
  }

  function trendSvg(points, target) {
    const w = 620, h = 360, pad = 56;
    const values = points.map((d) => d.value).concat([target]);
    const min = Math.min(...values) - 0.006;
    const max = Math.max(...values) + 0.006;
    const x = (i) => pad + (i * (w - pad * 2)) / (points.length - 1);
    const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
    const p = points.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
    const targetY = y(target);
    return `
      <svg viewBox="0 0 ${w} ${h}" class="svg-wrap" role="img" aria-label="1-5月件均成本趋势">
        <line x1="${pad}" y1="${targetY}" x2="${w - pad}" y2="${targetY}" stroke="#9AA8B8" stroke-width="2" stroke-dasharray="8 8"/>
        ${svgText(w - pad, targetY - 10, "目标0.113", 16, "#5E6B7A", "end")}
        <polyline points="${p}" fill="none" stroke="#1C64F2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        ${points.map((d, i) => `
          <circle cx="${x(i)}" cy="${y(d.value)}" r="7" fill="#fff" stroke="#1C64F2" stroke-width="4"/>
          ${svgText(x(i), h - 26, d.month, 16, "#5E6B7A")}
          ${i === 0 || i === 4 ? svgText(x(i), y(d.value) - 18, d.value.toFixed(3), 17, "#123B66") : ""}
        `).join("")}
      </svg>
    `;
  }

  function volumeSvg(slide) {
    const w = 900, h = 500, pad = 64;
    const max = Math.max(...slide.months.flatMap((d) => [d.actual, d.target])) * 1.08;
    const x = (i) => pad + i * ((w - pad * 2) / slide.months.length) + 30;
    const y = (v) => h - pad - (v / max) * (h - pad * 2);
    const barW = 28;
    const rateY = (r) => h - pad - ((r - 70) / 40) * (h - pad * 2);
    const ratePts = slide.months.map((d, i) => `${x(i) + 20},${rateY(d.rate)}`).join(" ");
    return `
      <svg viewBox="0 0 ${w} ${h}" class="svg-wrap" role="img" aria-label="1-6月实际日均量与目标量">
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#C9D2DC" stroke-width="2"/>
        ${slide.months.map((d, i) => {
          const bx = x(i);
          const ah = h - pad - y(d.actual);
          const th = h - pad - y(d.target);
          return `
            <rect x="${bx}" y="${y(d.target)}" width="${barW}" height="${th}" rx="4" fill="#C9D2DC"/>
            <rect x="${bx + barW + 8}" y="${y(d.actual)}" width="${barW}" height="${ah}" rx="4" fill="#1C64F2"/>
            ${svgText(bx + 32, h - 28, d.month, 16, "#5E6B7A")}
            ${svgText(bx + 32, y(Math.max(d.actual, d.target)) - 10, `${d.rate}%`, 16, "#123B66")}
          `;
        }).join("")}
        <polyline points="${ratePts}" fill="none" stroke="#E67E22" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        ${slide.months.map((d, i) => `<circle cx="${x(i) + 20}" cy="${rateY(d.rate)}" r="5" fill="#E67E22"/>`).join("")}
        ${svgText(70, 32, "蓝=实际日均量｜灰=成本目标日均量｜橙=达成率", 17, "#5E6B7A", "start")}
        ${svgText(w - 80, 42, "单位：单/日、%", 17, "#5E6B7A", "end")}
      </svg>
    `;
  }

  function priceSvg(prices) {
    const w = 720, h = 360, pad = 58;
    const min = 16.6, max = 19.9;
    const x = (i) => pad + i * ((w - pad * 2) / (prices.length - 1));
    const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2);
    const pts = prices.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
    return `
      <svg viewBox="0 0 ${w} ${h}" class="svg-wrap" role="img" aria-label="稽查总体单价趋势">
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#C9D2DC" stroke-width="2"/>
        <polyline points="${pts}" fill="none" stroke="#E67E22" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
        ${prices.map((d, i) => `
          <circle cx="${x(i)}" cy="${y(d.value)}" r="7" fill="#fff" stroke="#E67E22" stroke-width="4"/>
          ${svgText(x(i), h - 28, d.month, 17, "#5E6B7A")}
          ${svgText(x(i), y(d.value) - 18, `${d.value}元/单`, 18, "#123B66")}
        `).join("")}
        ${svgText(w - 40, 42, "数据性质：实际｜周期：2026年1月/4月/5月", 16, "#5E6B7A", "end")}
      </svg>
    `;
  }

  function miniMonthlySvg(monthly) {
    const w = 820, h = 220, pad = 44;
    const maxOrders = Math.max(...monthly.map((d) => d.orders)) * 1.12;
    const maxAmount = Math.max(...monthly.map((d) => d.amount)) * 1.12;
    const x = (i) => pad + i * ((w - pad * 2) / monthly.length) + 18;
    return `
      <svg viewBox="0 0 ${w} ${h}" class="svg-wrap" role="img" aria-label="售后1-5月追诉趋势">
        ${svgText(24, 28, "辅助趋势：追诉单量与实扣+预扣金额", 16, "#5E6B7A", "start")}
        ${monthly.map((d, i) => {
          const oh = (d.orders / maxOrders) * 72;
          const ah = (d.amount / maxAmount) * 72;
          const base1 = 112;
          const base2 = 194;
          return `
            <rect x="${x(i)}" y="${base1 - oh}" width="28" height="${oh}" rx="4" fill="#1C64F2"/>
            <rect x="${x(i) + 38}" y="${base2 - ah}" width="28" height="${ah}" rx="4" fill="#E67E22"/>
            ${svgText(x(i) + 33, h - 8, d.month, 14, "#5E6B7A")}
            ${i === 4 ? svgText(x(i) + 33, base1 - oh - 10, `${d.orders}万单`, 14, "#123B66") : ""}
            ${i === 4 ? svgText(x(i) + 33, base2 - ah - 10, `${d.amount}万元`, 14, "#123B66") : ""}
          `;
        }).join("")}
      </svg>
    `;
  }

  const renderers = {
    cover: renderCover,
    kpi(slide) {
      return `
        <div class="kpi-layout">
          <div class="kpi-grid">
            ${slide.kpis.map((k) => `
              <div class="kpi-card panel">
                <div class="kpi-name">${esc(k.name)}</div>
                <div class="kpi-value">${esc(k.value)}<small>${esc(k.unit)}</small></div>
                <div class="kpi-meta"><span>目标 ${esc(k.target)}｜${esc(k.nature)}</span><span class="badge">${esc(k.status)}</span></div>
              </div>
            `).join("")}
          </div>
          <div class="chart-card panel">
            <div>
              <div class="chart-title">${esc(slide.trendTitle)}</div>
              <div class="chart-subtitle">${esc(slide.trendUnit)}｜目标线0.113｜实际</div>
            </div>
            ${trendSvg(slide.trend, slide.trendTarget)}
            <div class="section-note">${esc(slide.period)}｜${esc(slide.meaning)}</div>
          </div>
        </div>
      `;
    },
    costChain(slide) {
      return `
        <div class="hero-strip">
          <div class="big-result">${esc(slide.hero)}<span class="unit">${esc(slide.heroUnit)}</span></div>
          <div class="hero-context">${esc(slide.period)}<br>${esc(slide.meaning)}</div>
        </div>
        <div class="chain">
          ${slide.steps.map((s) => `
            <div class="chain-step panel">
              <div class="step-label">${esc(s.label)}｜${esc(s.nature)}</div>
              <div class="step-value">${esc(s.value)}</div>
              <div class="step-sub">${esc(s.sub)}</div>
            </div>
          `).join("")}
        </div>
        <div class="note-band soft-panel">${esc(slide.notes)}</div>
      `;
    },
    volume(slide) {
      return `
        <div class="grid-main-side">
          <div class="chart-card panel">
            <div>
              <div class="chart-title">1-6月实际日均量与成本目标量组合图</div>
              <div class="chart-subtitle">${esc(slide.period)}｜数据性质：实际 / 目标 / 测算</div>
            </div>
            ${volumeSvg(slide)}
            <div class="section-note">${esc(slide.callouts.join("；"))}</div>
          </div>
          <div class="chart-card panel">
            <div class="big-result">${esc(slide.hero)}</div>
            <div class="chart-title">截至6月20日整体达成率</div>
            <div class="section-note">${esc(slide.meaning)}</div>
            <div class="note-band soft-panel">${esc(slide.notes)}</div>
          </div>
        </div>
      `;
    },
    machineStandard(slide) {
      return `
        <div class="machine-page">
          <div class="stat-row">
            ${slide.stats.map((s) => `
              <div class="stat-chip panel">
                <div class="stat-value">${esc(s.value)}</div>
                <div class="stat-label">${esc(s.label)}｜${esc(s.nature)}</div>
              </div>
            `).join("")}
          </div>
          <div class="split-panels">
            <div class="chart-card panel flow-panel">
              <div>
                <div class="chart-title">低风险机审分流</div>
                <div class="chart-subtitle">${esc(slide.timeline.join("｜"))}</div>
              </div>
              <div class="flow-nodes">
                ${slide.flow.map((n) => `<div class="flow-node soft-panel">${esc(n)}</div>`).join("")}
              </div>
              <div class="note-band soft-panel">${esc(slide.notes)}</div>
            </div>
            <div class="chart-card panel flow-panel">
              <div>
                <div class="chart-title">标准落地五步闭环</div>
                <div class="chart-subtitle">49条新增落地标准｜24次BBC标准更新</div>
              </div>
              <div class="loop">${slide.loop.map((n) => `<div class="loop-item">${esc(n)}</div>`).join("")}</div>
              <div class="note-band soft-panel">${esc(slide.meaning)}</div>
            </div>
          </div>
        </div>
      `;
    },
    measureOCR(slide) {
      const maxTime = Math.max(...slide.measure.map((d) => d.time));
      return `
        <div class="stack-page">
          <div class="hero-strip">
            <div class="big-result">${esc(slide.hero)}</div>
            <div class="hero-context">${esc(slide.period)}<br>${esc(slide.meaning)}</div>
          </div>
          <div class="grid-2">
            <div class="chart-card panel">
              <div>
                <div class="chart-title">量方耗时与效率对比</div>
                <div class="chart-subtitle">单位：秒/件、SKU/H｜数据性质：实际/基线</div>
              </div>
              <div class="ocr-bars">
                ${slide.measure.map((d) => `
                  <div class="bar-row" style="grid-template-columns:120px 1fr 140px">
                    <div class="bar-label">${esc(d.label)}</div>
                    <div class="bar-track"><div class="bar-fill" style="--w:${(d.time / maxTime) * 100}%"></div></div>
                    <div class="bar-value">${esc(d.timeLabel)}</div>
                  </div>
                  <div class="section-note">${esc(d.sample)}｜${esc(d.efficiency)}｜${esc(d.nature)}</div>
                `).join("")}
              </div>
            </div>
            <div class="chart-card panel">
              <div>
                <div class="chart-title">OCR三项识别率</div>
                <div class="chart-subtitle">单位：%｜当前单件单码识别率｜实际</div>
              </div>
              <div class="ocr-bars">
                ${slide.ocr.map((d) => `
                  <div class="bar-row">
                    <div class="bar-label">${esc(d.label)}</div>
                    <div class="bar-track"><div class="bar-fill" style="--w:${d.value}%"></div></div>
                    <div class="bar-value">${esc(d.value)}%</div>
                  </div>
                `).join("")}
              </div>
              <div class="note-band soft-panel">${esc(slide.notes)}</div>
            </div>
          </div>
        </div>
      `;
    },
    inspectionFlow(slide) {
      return `
        <div class="inspection-layout">
          <div class="inspection-figure panel">
            <img src="${esc(slide.image)}" alt="稽查旧流程与新流程结构对比示意图">
            <div class="process-label old">旧流程：取货、复核、还货往返完成</div>
            <div class="process-label new">新流程：辅助岗取还货，稽查员专注复核</div>
            <div class="result-pin">
              <div class="num">${esc(slide.result)}</div>
              <div class="unit">${esc(slide.resultUnit)}｜实际</div>
            </div>
          </div>
          <div class="timeline-docked">
            ${slide.timeline.map((t) => `
              <div class="timeline-card panel">
                <div class="timeline-month">${esc(t.month)}</div>
                <div class="timeline-text">${esc(t.text)}</div>
              </div>
            `).join("")}
          </div>
          <div class="inspection-meta soft-panel">${esc(slide.period)}｜覆盖进度：${esc(slide.coverage)}｜${esc(slide.notes)}</div>
        </div>
      `;
    },
    outsourcing(slide) {
      return `
        <div class="compare-layout">
          <div class="share-box panel">
            <div class="chart-title">外包占比对比</div>
            <div class="chart-subtitle">单位：%｜基线 / 实际或测算</div>
            <div class="big-result">${esc(String(slide.share[1].value))}<span class="unit">%</span></div>
            <div class="share-bars">
              ${slide.share.map((d) => `
                <div class="share-item">
                  <div class="share-head"><span>${esc(d.label)}</span><span>${esc(d.value)}%</span></div>
                  <div class="bar-track"><div class="bar-fill" style="--w:${d.value}%"></div></div>
                  <div class="section-note">${esc(d.nature)}</div>
                </div>
              `).join("")}
            </div>
            <div class="note-band soft-panel">${esc(slide.volume)}</div>
          </div>
          <div class="chart-card panel">
            <div>
              <div class="chart-title">稽查总体单价趋势</div>
              <div class="chart-subtitle">${esc(slide.period)}</div>
            </div>
            ${priceSvg(slide.prices)}
            <div class="note-band soft-panel">${esc(slide.notes)}｜${esc(slide.meaning)}</div>
          </div>
        </div>
      `;
    },
    afterTrace(slide) {
      return `
        <div class="stack-page">
          <div class="hero-strip">
            <div class="big-result">${esc(slide.hero)}</div>
            <div class="hero-context">${esc(slide.period)}<br>${esc(slide.meaning)}</div>
          </div>
          <div class="grid-main-side">
            <div class="chart-card panel">
              <div>
                <div class="chart-title">成功率-转换率-追诉单-金额价值链</div>
                <div class="chart-subtitle">单位：%、pp、万单、万元｜实际 / 基线 / 测算</div>
              </div>
              <div class="value-chain">
                ${slide.chain.map((n) => `
                  <div class="value-node soft-panel">
                    <div class="step-label">${esc(n.label)}｜${esc(n.nature)}</div>
                    <div class="value-main">${esc(n.value)}</div>
                    <div class="value-sub">${esc(n.sub)}</div>
                  </div>
                `).join("")}
              </div>
              <div class="note-band soft-panel">${esc(slide.notes)}</div>
            </div>
            <div class="chart-card panel">
              <div class="chart-title">1-5月趋势背景</div>
              <div class="chart-subtitle">蓝=追诉单量，橙=实扣+预扣金额｜实际</div>
              ${miniMonthlySvg(slide.monthly)}
              <div class="section-note">5月追诉单量86.4万单，实扣+预扣金额770.4万元。</div>
            </div>
          </div>
        </div>
      `;
    },
    afterAudit(slide) {
      return `
        <div class="grid-main-side">
          <div class="chart-card panel flow-panel">
            <div>
              <div class="chart-title">智能分流流程</div>
              <div class="chart-subtitle">${esc(slide.period)}｜同等业务量口径｜实际+测算</div>
            </div>
            <div class="big-result">${esc(slide.total)}</div>
            <div class="flow-nodes" style="grid-template-columns:1fr 1fr 1fr">
              <div class="flow-node soft-panel">总审单量</div>
              <div class="flow-node soft-panel">机审覆盖提升</div>
              <div class="flow-node soft-panel">人审压力下降</div>
            </div>
            <div class="note-band soft-panel">${esc(slide.notes)}</div>
          </div>
          <div class="chart-card panel flow-panel">
            <div class="chart-title">${esc(slide.hero)}</div>
            <div class="chart-subtitle">单位、周期、数据性质直接标注</div>
            <div class="metrics-grid">
              ${slide.metrics.map((m) => `
                <div class="metric-card soft-panel">
                  <div class="metric-label">${esc(m.label)}｜${esc(m.nature)}</div>
                  <div class="metric-change"><span class="metric-from">${esc(m.from)}</span><span>→</span><span class="metric-to">${esc(m.to)}</span></div>
                  <div class="metric-delta">${esc(m.delta)}</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      `;
    },
    roadmap(slide) {
      return `
        <div class="roadmap-page">
          <div class="hero-strip">
            <div class="big-result">${esc(slide.hero)}</div>
            <div class="hero-context">${esc(slide.period)}<br>${esc(slide.meaning)}</div>
          </div>
          <div class="roadmap">
            <div class="road-head"><div>路线</div><div>Q3动作</div><div>Q4交付</div><div>验收锚点</div></div>
            ${slide.lanes.map((lane) => `
              <div class="road-lane">
                <div class="road-name">${esc(lane.name)}</div>
                <div class="road-action panel">${esc(lane.q3)}</div>
                <div class="road-action panel">${esc(lane.q4)}</div>
                <div class="road-target panel">${esc(lane.target)}</div>
              </div>
            `).join("")}
          </div>
          <div class="note-band soft-panel">${esc(slide.notes)}</div>
        </div>
      `;
    },
    targets(slide) {
      return `
        <div class="targets-page">
          <div class="hero-strip">
            <div class="big-result">${esc(slide.hero)}</div>
            <div class="hero-context">${esc(slide.period)}<br>${esc(slide.meaning)}</div>
          </div>
          <div class="targets-grid">
            ${slide.targets.map((t) => `
              <div class="target-card panel">
                <div class="target-value">${esc(t.value)}</div>
                <div class="target-label">${esc(t.label)}</div>
                <div class="target-meta">${esc(t.period)}｜${esc(t.nature)}</div>
                <div class="target-meaning">${esc(t.meaning)}</div>
              </div>
            `).join("")}
          </div>
          <div class="note-band soft-panel">${esc(slide.notes)}</div>
        </div>
      `;
    }
  };

  function go(delta) {
    current = normalizeIndex(current + delta);
    renderSlide(data.slides[current]);
  }

  function goto(index) {
    current = normalizeIndex(index);
    renderSlide(data.slides[current]);
  }

  document.addEventListener("keydown", (event) => {
    const nextKeys = ["ArrowRight", "PageDown", " ", "Spacebar"];
    const prevKeys = ["ArrowLeft", "PageUp"];
    if (nextKeys.includes(event.key)) {
      event.preventDefault();
      go(1);
    } else if (prevKeys.includes(event.key)) {
      event.preventDefault();
      go(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      goto(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goto(total - 1);
    }
  });

  let touchStartX = null;
  deck.addEventListener("pointerdown", (event) => {
    touchStartX = event.clientX;
  });
  deck.addEventListener("pointerup", (event) => {
    if (touchStartX === null) return;
    const dx = event.clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(dx) > 60) {
      go(dx < 0 ? 1 : -1);
    } else if (event.clientX > window.innerWidth * 0.56) {
      go(1);
    } else if (event.clientX < window.innerWidth * 0.44) {
      go(-1);
    }
  });

  window.addEventListener("hashchange", () => {
    const n = getRequestedSlide();
    if (n !== current) goto(n);
  });

  renderSlide(data.slides[current]);
  window.__reportReady = true;
})();

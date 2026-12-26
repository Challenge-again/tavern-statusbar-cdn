function initPowerAuthority(host) {
    var PA_CSS = ".pa-header-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-full,9999px);background:linear-gradient(135deg,rgba(216,166,87,0.16) 0%,rgba(196,30,58,0.16) 100%);border:1px solid rgba(216,166,87,0.45);color:var(--color-gold-light,#e8c078);font-size:12px;font-weight:600;cursor:pointer;transition:all var(--transition-fast,150ms ease);white-space:nowrap;user-select:none}.pa-header-pill:hover{border-color:var(--color-gold,#d8a657);box-shadow:0 0 12px rgba(216,166,87,0.28);transform:translateY(-1px)}.pa-header-pill i{color:var(--color-gold,#d8a657);font-size:12px}.pa-header-pill .pa-pill-num{font-family:var(--font-mono,monospace);color:var(--color-text-primary,#f0f0f5);font-weight:700}.nav-item.nav-power-authority i{color:var(--color-gold,#d8a657)}.nav-item.nav-power-authority.active{background:linear-gradient(90deg,rgba(216,166,87,0.18) 0%,rgba(196,30,58,0.08) 100%);color:var(--color-gold-light,#e8c078);border-left-color:var(--color-gold,#d8a657)}.nav-item.nav-power-authority.active i{color:var(--color-gold-light,#e8c078)!important}.pa-view-root{display:none;flex-direction:column;gap:var(--spacing-lg,16px);width:100%;color:var(--color-text-primary,#f0f0f5);font-family:var(--font-sans,sans-serif)}.pa-view-root.pa-visible{display:flex}.pa-page-hd{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--spacing-sm,8px);padding-bottom:var(--spacing-sm,8px);border-bottom:1px solid var(--color-border,#242838)}.pa-page-title{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700;color:var(--color-gold-light,#e8c078);margin:0}.pa-page-sub{font-size:12px;color:var(--color-text-muted,#6a7088)}.pa-kpi-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--spacing-md,12px)}.pa-kpi{background:var(--color-bg-card,#161922);border:1px solid var(--color-border,#242838);border-radius:var(--radius-lg,12px);padding:12px 14px;display:flex;flex-direction:column;gap:4px}.pa-kpi.pa-kpi-gold{background:linear-gradient(135deg,rgba(216,166,87,0.12) 0%,rgba(22,25,34,0.95) 70%);border-color:rgba(216,166,87,0.4)}.pa-kpi-label{font-size:11px;color:var(--color-text-muted,#6a7088);display:flex;align-items:center;gap:6px}.pa-kpi-val{font-size:20px;font-weight:700;font-family:var(--font-mono,monospace);color:var(--color-text-primary,#f0f0f5);line-height:1.2}.pa-kpi.pa-kpi-gold .pa-kpi-val{color:var(--color-gold-light,#e8c078);font-size:24px}.pa-kpi-note{font-size:11px;color:var(--color-text-secondary,#a0a5b8)}.pa-card{background:var(--color-bg-card,#161922);border:1px solid var(--color-border,#242838);border-radius:var(--radius-lg,12px);overflow:hidden}.pa-card-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:rgba(30,33,44,0.6);border-bottom:1px solid var(--color-border,#242838);font-size:13px;font-weight:600;color:var(--color-text-primary,#f0f0f5)}.pa-card-hd i{color:var(--color-gold,#d8a657);margin-right:6px}.pa-card-bd{padding:14px}.pa-calc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:10px}.pa-field{display:flex;flex-direction:column;gap:5px}.pa-field label{font-size:11px;color:var(--color-text-secondary,#a0a5b8)}.pa-select,.pa-input{width:100%;box-sizing:border-box;background:var(--color-bg-elevated,#1e212c);color:var(--color-text-primary,#f0f0f5);border:1px solid var(--color-border-light,#2d3348);border-radius:var(--radius-md,8px);padding:7px 10px;font-size:12px;font-family:inherit;outline:none}.pa-select:focus,.pa-input:focus{border-color:var(--color-gold,#d8a657)}.pa-calc-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-top:10px;padding:10px 12px;background:var(--color-bg-elevated,#1e212c);border-radius:var(--radius-md,8px);border:1px solid var(--color-border-light,#2d3348)}.pa-cost-info{display:flex;flex-direction:column;gap:2px}.pa-cost-formula{font-size:12px;color:var(--color-text-secondary,#a0a5b8);font-family:var(--font-mono,monospace)}.pa-cost-total{font-size:14px;font-weight:700}.pa-cost-total.ok{color:var(--color-success,#4ac18e)}.pa-cost-total.lack{color:var(--color-danger,#ff6b6b)}.pa-btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:var(--radius-md,8px);border:1px solid rgba(216,166,87,0.5);background:linear-gradient(135deg,rgba(216,166,87,0.22) 0%,rgba(196,30,58,0.18) 100%);color:var(--color-gold-light,#e8c078);font-size:12px;font-weight:600;cursor:pointer;transition:all var(--transition-fast,150ms ease)}.pa-btn:hover{border-color:var(--color-gold-light,#e8c078);transform:translateY(-1px)}.pa-btn:active{transform:translateY(0)}.pa-two-col{display:grid;grid-template-columns:1.15fr 0.85fr;gap:var(--spacing-md,12px)}.pa-power-list{display:flex;flex-direction:column;gap:10px}.pa-power-item{padding:10px 12px;background:var(--color-bg-elevated,#1e212c);border:1px solid var(--color-border,#242838);border-radius:var(--radius-md,8px)}.pa-power-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:4px}.pa-power-name{font-size:13px;font-weight:700;color:var(--color-gold-light,#e8c078)}.pa-power-tag{font-size:11px;padding:1px 7px;border-radius:999px;background:rgba(196,30,58,0.18);color:var(--color-romance-light,#ff4d6d);border:1px solid rgba(196,30,58,0.35)}.pa-power-desc{font-size:12px;color:var(--color-text-secondary,#a0a5b8);line-height:1.55}.pa-rank-chips{display:flex;flex-wrap:wrap;gap:6px}.pa-rank-chip{font-size:11px;padding:4px 8px;border-radius:var(--radius-sm,4px);background:var(--color-bg-elevated,#1e212c);border:1px solid var(--color-border,#242838);color:var(--color-text-secondary,#a0a5b8)}.pa-rank-chip b{color:var(--color-gold-light,#e8c078);font-family:var(--font-mono,monospace);margin-left:4px}.pa-mile-rule{margin-top:10px;font-size:12px;color:var(--color-text-secondary,#a0a5b8);line-height:1.6;padding-top:10px;border-top:1px dashed var(--color-border,#242838)}.pa-log-list{display:flex;flex-direction:column;gap:6px}.pa-log-row{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 10px;background:var(--color-bg-elevated,#1e212c);border-radius:var(--radius-md,8px);font-size:12px}.pa-log-left{display:flex;align-items:center;gap:8px;min-width:0;flex:1}.pa-log-type{font-size:11px;padding:2px 6px;border-radius:4px;background:rgba(216,166,87,0.14);color:var(--color-gold-light,#e8c078);white-space:nowrap}.pa-log-desc{color:var(--color-text-primary,#f0f0f5);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.pa-log-delta{font-family:var(--font-mono,monospace);font-weight:700;white-space:nowrap}.pa-log-delta.pos{color:var(--color-success,#4ac18e)}.pa-log-delta.neg{color:var(--color-romance-light,#ff4d6d)}.pa-badge-list{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.pa-badge{font-size:11px;padding:3px 8px;border-radius:999px;background:rgba(74,193,142,0.12);border:1px solid rgba(74,193,142,0.3);color:var(--color-success,#4ac18e)}.pa-empty{font-size:12px;color:var(--color-text-muted,#6a7088);font-style:italic}.pa-preview-cmd{margin-top:8px;padding:7px 10px;border-radius:var(--radius-sm,4px);background:rgba(15,17,23,0.7);border:1px dashed var(--color-border-light,#2d3348);font-size:11px;font-family:var(--font-mono,monospace);color:var(--color-text-secondary,#a0a5b8);word-break:break-all}@media (max-width:720px){.pa-kpi-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.pa-calc-grid{grid-template-columns:1fr}.pa-two-col{grid-template-columns:1fr}}";
    if (!document.getElementById('pa-native-style')) {
      var st = document.createElement('style');
      st.id = 'pa-native-style';
      st.textContent = PA_CSS;
      (document.head || host || document.body).appendChild(st);
    }

    var RANK_LIST = [
      ['正国', 2000], ['副国', 1000],
      ['正部', 500], ['副部', 250],
      ['正厅', 100], ['副厅', 50],
      ['正处', 20], ['副处', 10],
      ['正科', 5], ['副科', 2],
      ['科员', 1], ['体制外', 1]
    ];
    var TIER_PRICES = { '轻度': 20, '中度': 100, '重度': 500 };
    var CLIMATE_MULT = { '狂飙年代': 0.8, '大考淬炼': 1.0, '雷霆震荡': 1.5, '存量博弈': 1.5 };

    var state = {
      isOpen: false,
      targetKey: '__manual__',
      manualRank: '正科',
      power: '隐秘探查',
      tier: '轻度',
      intent: '',
      copiedAt: 0
    };
    var paRoot = null;
    var paInitialized = false;
    var lastDataSig = '';
    var lastNpcOptsSig = '';
    var lastLogSig = '';
    var syncTimer = null;
    var refreshTimer = null;
    var copyTimer = null;

    function q(sel) {
      return (host && host.querySelector ? host.querySelector(sel) : null) || document.querySelector(sel);
    }
    function qa(sel) {
      return (host && host.querySelectorAll ? host.querySelectorAll(sel) : null) || document.querySelectorAll(sel);
    }
    function esc(s) {
      if (s == null) return '';
      return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function setTextIfChanged(el, txt) {
      if (!el) return;
      var s = String(txt);
      if (el.textContent !== s) el.textContent = s;
    }
    function getRankMult(levelStr) {
      var s = String(levelStr || '').trim();
      if (!s || s === '无') return 1;
      for (var i = 0; i < RANK_LIST.length; i++) {
        if (s.indexOf(RANK_LIST[i][0]) !== -1) return RANK_LIST[i][1];
      }
      if (s.indexOf('正师') !== -1 || s.indexOf('厅局') !== -1) return 100;
      if (s.indexOf('副师') !== -1) return 50;
      if (s.indexOf('正团') !== -1) return 20;
      if (s.indexOf('副团') !== -1 || s.indexOf('正营') !== -1) return 10;
      if (s.indexOf('副营') !== -1 || s.indexOf('讲师') !== -1) return 5;
      if (s.indexOf('正连') !== -1 || s.indexOf('副连') !== -1) return 2;
      if (s.indexOf('副教授') !== -1 || s.indexOf('副主任医师') !== -1) return 10;
      if (s.indexOf('教授') !== -1 || s.indexOf('主任医师') !== -1) return 20;
      return 1;
    }
    function getClimateMult(climateStr) {
      var s = String(climateStr || '').trim();
      return Object.prototype.hasOwnProperty.call(CLIMATE_MULT, s) ? CLIMATE_MULT[s] : 1.0;
    }
    function readStatData() {
      try {
        if (typeof getVariables === 'function' && typeof getCurrentMessageId === 'function') {
          var mv = getVariables({ type: 'message', message_id: getCurrentMessageId() });
          if (mv && mv.stat_data) return mv.stat_data;
        }
      } catch (e) {}
      try {
        if (typeof getAllVariables === 'function') {
          var av = getAllVariables();
          if (av && av.stat_data) return av.stat_data;
        }
      } catch (e) {}
      try {
        if (typeof getVariables === 'function') {
          var cv = getVariables({ type: 'chat' });
          if (cv && cv.stat_data) return cv.stat_data;
        }
      } catch (e) {}
      try {
        var mvu = (window.parent && window.parent !== window ? window.parent : window).Mvu || window.Mvu;
        if (mvu && typeof mvu.getMvuData === 'function' && typeof getCurrentMessageId === 'function') {
          var md = mvu.getMvuData({ type: 'message', message_id: getCurrentMessageId() });
          if (md && md.stat_data) return md.stat_data;
        }
      } catch (e) {}
      return {};
    }
    function isStartupMode() {
      return !!q('.app-header.startup-mode, .sidebar-nav.startup-mode');
    }
    function hideOriginalMainChildren() {
      var main = q('.main-content');
      if (!main) return;
      for (var i = 0; i < main.children.length; i++) {
        var ch = main.children[i];
        if (ch !== paRoot && ch.getAttribute('data-pa-hidden') !== '1') {
          ch.setAttribute('data-pa-hidden', '1');
          ch.style.display = 'none';
        }
      }
    }
    function closePaView() {
      state.isOpen = false;
      if (paRoot) paRoot.classList.remove('pa-visible');
      var navBtn = q('.nav-power-authority');
      if (navBtn) navBtn.classList.remove('active');
      var main = q('.main-content');
      if (main) {
        for (var i = 0; i < main.children.length; i++) {
          var ch = main.children[i];
          if (ch !== paRoot && ch.getAttribute('data-pa-hidden') === '1') {
            ch.style.display = '';
            ch.removeAttribute('data-pa-hidden');
          }
        }
      }
    }
    function openPaView() {
      if (isStartupMode()) return;
      state.isOpen = true;
      var navItems = qa('.sidebar-nav .nav-item');
      for (var i = 0; i < navItems.length; i++) navItems[i].classList.remove('active');
      var navBtn = q('.nav-power-authority');
      if (navBtn) navBtn.classList.add('active');
      hideOriginalMainChildren();
      if (paRoot) {
        paRoot.classList.add('pa-visible');
        ensurePaSkeleton();
        updatePaDynamicParts(true);
      }
    }
    function computeCost(stat) {
      var base = TIER_PRICES[state.tier] || 20;
      var npcs = (stat && stat.人物库 && typeof stat.人物库 === 'object') ? stat.人物库 : {};
      var selfLevel = (stat && stat.个人档案 && stat.个人档案.现任职务 && stat.个人档案.现任职务.级别) || '科员';
      var rankMult = getRankMult(state.manualRank);

      if (state.targetKey !== '__manual__' && npcs[state.targetKey]) {
        rankMult = getRankMult(npcs[state.targetKey].级别);
      } else if (state.power === '无痕遮蔽' && state.targetKey === '__self__') {
        rankMult = getRankMult(selfLevel);
      }

      var climate = (stat && stat.时空舆情 && stat.时空舆情.政治气候) || '大考淬炼';
      var cMult = state.power === '无痕遮蔽' ? getClimateMult(climate) : 1;
      var total = Math.round(base * rankMult * cMult);
      var formula = state.power === '无痕遮蔽'
        ? (base + ' × ' + rankMult + '(职级) × ' + cMult + '(' + climate + ') = ' + total)
        : (base + ' × ' + rankMult + '(职级) = ' + total);

      var targetNameForCmd = state.targetKey === '__manual__'
        ? ('[' + state.manualRank + '目标]')
        : (state.targetKey === '__self__' ? '自身' : state.targetKey);
      var intentTxt = (state.intent || '').trim() || (
        state.power === '隐秘探查' ? '探查其近期动向、私密软肋或贴身隐私' :
        (state.power === '指令操控' ? '按当前情景执行指定隐秘指令' : '通过现实巧合化解本次暴露危机')
      );
      var cmd = '【' + state.power + '|' + state.tier + '(消耗' + total + '点)：' + targetNameForCmd + ' ' + intentTxt + '】';
      return { total: total, formula: formula, cmd: cmd };
    }
    function renderHeaderPill(stat) {
      var pill = q('.pa-header-pill');
      if (!pill) return;
      var pa = (stat && stat.权欲权柄) || {};
      var pts = Number(pa.权欲点数 || 0);
      var numEl = pill.querySelector('.pa-pill-num');
      setTextIfChanged(numEl, pts.toLocaleString());
    }
    function ensurePaSkeleton() {
      if (!paRoot || paInitialized) return;
      paInitialized = true;

      var manualRankOpts = '';
      for (var r = 0; r < RANK_LIST.length; r++) {
        var rk = RANK_LIST[r][0], rm = RANK_LIST[r][1];
        manualRankOpts += '<option value="' + esc(rk) + '">' + esc(rk) + ' (×' + rm + ')</option>';
      }
      var rankChips = '';
      for (var k = RANK_LIST.length - 1; k >= 0; k--) {
        rankChips += '<span class="pa-rank-chip">' + esc(RANK_LIST[k][0]) + '<b>×' + RANK_LIST[k][1] + '</b></span>';
      }

      paRoot.innerHTML =
        '<div class="pa-page-hd"><div><h2 class="pa-page-title"><i class="fa-solid fa-crown"></i> 权欲权柄 · 暗黑金手指中枢</h2><div class="pa-page-sub">全知 · 全能 · 全隐｜一切结果以现实巧合与人性失控落地，事后保留完整记忆</div></div></div>' +
        '<div class="pa-kpi-grid">' +
          '<div class="pa-kpi pa-kpi-gold"><div class="pa-kpi-label"><i class="fa-solid fa-coins"></i> 当前权欲点数</div><div class="pa-kpi-val pa-val-pts">0</div><div class="pa-kpi-note">开局初始 100 × 职级系数</div></div>' +
          '<div class="pa-kpi"><div class="pa-kpi-label"><i class="fa-solid fa-user-tie"></i> 自身职级系数</div><div class="pa-kpi-val pa-val-self-mult">×1</div><div class="pa-kpi-note pa-note-self-level">当前级别：未定</div></div>' +
          '<div class="pa-kpi"><div class="pa-kpi-label"><i class="fa-solid fa-scale-balanced"></i> 遮蔽气候系数</div><div class="pa-kpi-val pa-val-climate-mult">×1</div><div class="pa-kpi-note pa-note-climate">政治气候：未定</div></div>' +
          '<div class="pa-kpi"><div class="pa-kpi-label"><i class="fa-solid fa-trophy"></i> 已解锁里程碑</div><div class="pa-kpi-val pa-val-miles">0</div><div class="pa-kpi-note">同人同项终身限领一次</div></div>' +
        '</div>' +
        '<div class="pa-card">' +
          '<div class="pa-card-hd"><span><i class="fa-solid fa-wand-magic-sparkles"></i> 权柄计价器与快捷发动指令生成</span><span class="pa-page-sub">生成后粘贴至输入框发送即可</span></div>' +
          '<div class="pa-card-bd">' +
            '<div class="pa-calc-grid">' +
              '<div class="pa-field"><label>选择权柄</label><select class="pa-select pa-in-power">' +
                '<option value="隐秘探查">① 隐秘探查（全知）</option>' +
                '<option value="指令操控">② 指令操控（全能·保记忆）</option>' +
                '<option value="无痕遮蔽">③ 无痕遮蔽（全隐·含气候）</option>' +
              '</select></div>' +
              '<div class="pa-field"><label>三档统一难度</label><select class="pa-select pa-in-tier">' +
                '<option value="轻度">轻度档（基础 20 点）</option>' +
                '<option value="中度">中度档（基础 100 点）</option>' +
                '<option value="重度">重度档（基础 500 点）</option>' +
              '</select></div>' +
              '<div class="pa-field"><label>作用目标 / 涉事最高层级</label><select class="pa-select pa-in-target"><option value="__manual__">手动指定职级 / 未入库目标</option></select></div>' +
            '</div>' +
            '<div class="pa-field pa-rank-wrap" style="margin-bottom:10px"><label>手动指定职级（严格按目标本人，体制外及家属选科员/体制外 ×1）</label><select class="pa-select pa-in-rank">' + manualRankOpts + '</select></div>' +
            '<div class="pa-field"><label>具体意图 / 探查内容 / 指令动作（自由发挥，无任何 XP 限制）</label><input class="pa-input pa-in-intent" type="text" placeholder="例：趁办公室反锁时跪下侍奉 / 走光看清今天穿的内衣 / 偶遇拍下受贿证据"/></div>' +
            '<div class="pa-calc-bar">' +
              '<div class="pa-cost-info"><span class="pa-cost-formula">公式：20 × 5(职级) = 100</span>' +
              '<span class="pa-cost-total ok">需消耗 100 点</span></div>' +
              '<button type="button" class="pa-btn pa-btn-copy"><i class="fa-regular fa-copy"></i> 复制发动指令</button>' +
            '</div>' +
            '<div class="pa-preview-cmd"></div>' +
          '</div>' +
        '</div>' +
        '<div class="pa-two-col">' +
          '<div class="pa-card"><div class="pa-card-hd"><span><i class="fa-solid fa-book-open"></i> 三项权柄与三档规则速查</span></div><div class="pa-card-bd"><div class="pa-power-list">' +
            '<div class="pa-power-item"><div class="pa-power-top"><span class="pa-power-name">① 隐秘探查</span><span class="pa-power-tag">20 / 100 / 500 × 职级</span></div><div class="pa-power-desc"><b>轻(20)</b> 贴身隐私/内衣样式/日常行程｜<b>中(100)</b> 靠山/缺口/一般违规｜<b>重(500)</b> 致命黑料/铁证。经走光、偶遇留证等现实路径递交。</div></div>' +
            '<div class="pa-power-item"><div class="pa-power-top"><span class="pa-power-name">② 指令操控</span><span class="pa-power-tag">20 / 100 / 500 × 职级</span></div><div class="pa-power-desc"><b>轻(20)</b> 日常使唤/制造独处｜<b>中(100)</b> 私密官能顺从/破格关照｜<b>重(500)</b> 极高危背德失态。<b>单次生效，事后恢复清醒且保留完整记忆</b>。</div></div>' +
            '<div class="pa-power-item"><div class="pa-power-top"><span class="pa-power-name">③ 无痕遮蔽</span><span class="pa-power-tag">20 / 100 / 500 × 职级 × 气候</span></div><div class="pa-power-desc"><b>轻(20)</b> 化解即时撞破｜<b>中(100)</b> 抹监控/压流言｜<b>重(500)</b> 转移巡视/纪检危机。狂飙×0.8、大考×1.0、雷霆与存量×1.5。</div></div>' +
          '</div></div></div>' +
          '<div class="pa-card"><div class="pa-card-hd"><span><i class="fa-solid fa-layer-group"></i> 职级系数表 & 里程碑收入</span></div><div class="pa-card-bd">' +
            '<div class="pa-rank-chips">' + rankChips + '</div>' +
            '<div class="pa-mile-rule"><b>· 严格本人制</b>：体制外、商人、领导夫人、下属母亲均按 <b>×1</b> 算，不共享亲属级别。<br/><b>· 仕途晋升</b>：<b>1000 × 新职级系数</b>（正式任命后结算一次）。<br/><b>· 人心突破</b>：<b>100 × 对方职级系数</b>（好感/信任/忠诚首次达 60 / 80 / 100）。<br/><b>· 权色突破</b>：<b>500 × 对方职级系数</b>（首次实质交合并内射入宫，终身一次）。</div>' +
          '</div></div>' +
        '</div>' +
        '<div class="pa-card"><div class="pa-card-hd"><span><i class="fa-solid fa-clock-rotate-left"></i> 近期点数流水与已领里程碑</span></div><div class="pa-card-bd"><div class="pa-log-list"></div><div class="pa-badge-list"></div></div></div>';

      var pEl = paRoot.querySelector('.pa-in-power');
      var tEl = paRoot.querySelector('.pa-in-tier');
      var gEl = paRoot.querySelector('.pa-in-target');
      var rEl = paRoot.querySelector('.pa-in-rank');
      var iEl = paRoot.querySelector('.pa-in-intent');
      var cBtn = paRoot.querySelector('.pa-btn-copy');

      pEl.value = state.power;
      tEl.value = state.tier;
      rEl.value = state.manualRank;
      iEl.value = state.intent;

      pEl.onchange = function (e) {
        state.power = e.target.value;
        if (state.power !== '无痕遮蔽' && state.targetKey === '__self__') state.targetKey = '__manual__';
        lastNpcOptsSig = '';
        updatePaDynamicParts(true);
      };
      tEl.onchange = function (e) {
        state.tier = e.target.value;
        updateCalculatorPreview(readStatData());
      };
      gEl.onchange = function (e) {
        state.targetKey = e.target.value;
        var rw = paRoot.querySelector('.pa-rank-wrap');
        if (rw) rw.style.display = (state.targetKey === '__manual__' ? '' : 'none');
        updateCalculatorPreview(readStatData());
      };
      rEl.onchange = function (e) {
        state.manualRank = e.target.value;
        updateCalculatorPreview(readStatData());
      };
      iEl.oninput = function (e) {
        state.intent = e.target.value;
        updateCalculatorPreview(readStatData());
      };
      cBtn.onclick = function () {
        var cmdText = computeCost(readStatData()).cmd;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(cmdText);
          } else {
            throw new Error('no-clipboard');
          }
        } catch (err) {
          var ta = document.createElement('textarea');
          ta.value = cmdText;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); } catch (e2) {}
          document.body.removeChild(ta);
        }
        cBtn.innerHTML = '<i class="fa-solid fa-check"></i> 已复制指令';
        if (copyTimer) clearTimeout(copyTimer);
        copyTimer = setTimeout(function () {
          if (cBtn) cBtn.innerHTML = '<i class="fa-regular fa-copy"></i> 复制发动指令';
        }, 1800);
      };
    }
    function updateCalculatorPreview(stat) {
      if (!paRoot || !paInitialized) return;
      var pa = (stat && stat.权欲权柄) || {};
      var pts = Number(pa.权欲点数 || 0);
      var calc = computeCost(stat);
      var enough = pts >= calc.total;

      setTextIfChanged(paRoot.querySelector('.pa-cost-formula'), '公式：' + calc.formula);
      var totEl = paRoot.querySelector('.pa-cost-total');
      if (totEl) {
        setTextIfChanged(totEl, '需消耗 ' + calc.total.toLocaleString() + ' 点（' + (enough ? '余额充足，可发动' : '当前余额不足') + '）');
        var nextCls = 'pa-cost-total ' + (enough ? 'ok' : 'lack');
        if (totEl.className !== nextCls) totEl.className = nextCls;
      }
      setTextIfChanged(paRoot.querySelector('.pa-preview-cmd'), calc.cmd);
    }
    function updatePaDynamicParts(force) {
      if (!paRoot || !paInitialized) return;
      var stat = readStatData();
      renderHeaderPill(stat);

      var pa = (stat && stat.权欲权柄) || {};
      var pts = Number(pa.权欲点数 || 0);
      var milestones = Array.isArray(pa.已领里程碑) ? pa.已领里程碑 : [];
      var logs = Array.isArray(pa.近期记录) ? pa.近期记录 : [];
      var selfLevel = (stat && stat.个人档案 && stat.个人档案.现任职务 && stat.个人档案.现任职务.级别) || '未定';
      var selfMult = getRankMult(selfLevel);
      var climate = (stat && stat.时空舆情 && stat.时空舆情.政治气候) || '未定';
      var climateMult = getClimateMult(climate);
      var npcs = (stat && stat.人物库 && typeof stat.人物库 === 'object') ? stat.人物库 : {};
      var npcNames = Object.keys(npcs).filter(function (n) { return n && n !== '无'; });

      var npcSigParts = [state.power, selfLevel];
      for (var i = 0; i < npcNames.length; i++) {
        var nm = npcNames[i];
        var p = npcs[nm] || {};
        npcSigParts.push(nm + '|' + (p.职务 || '') + '|' + (p.级别 || ''));
      }
      var npcOptsSig = npcSigParts.join(';;');
      var logSig = JSON.stringify(logs) + '::' + JSON.stringify(milestones);
      var fullSig = pts + '##' + selfLevel + '##' + climate + '##' + npcOptsSig + '##' + logSig;

      if (!force && fullSig === lastDataSig) return;
      lastDataSig = fullSig;

      setTextIfChanged(paRoot.querySelector('.pa-val-pts'), pts.toLocaleString());
      setTextIfChanged(paRoot.querySelector('.pa-val-self-mult'), '×' + selfMult);
      setTextIfChanged(paRoot.querySelector('.pa-note-self-level'), '当前级别：' + selfLevel);
      setTextIfChanged(paRoot.querySelector('.pa-val-climate-mult'), '×' + climateMult);
      setTextIfChanged(paRoot.querySelector('.pa-note-climate'), '政治气候：' + climate);
      setTextIfChanged(paRoot.querySelector('.pa-val-miles'), milestones.length);

      if (state.targetKey !== '__manual__' && state.targetKey !== '__self__' && !npcs[state.targetKey]) {
        state.targetKey = npcNames.length ? npcNames[0] : '__manual__';
      }

      var gEl = paRoot.querySelector('.pa-in-target');
      if (gEl && npcOptsSig !== lastNpcOptsSig && document.activeElement !== gEl) {
        lastNpcOptsSig = npcOptsSig;
        var targetOptions = '';
        if (state.power === '无痕遮蔽') {
          targetOptions += '<option value="__self__">按自身当前级别（' + esc(selfLevel) + ' ×' + selfMult + '）</option>';
        }
        for (var j = 0; j < npcNames.length; j++) {
          var nm2 = npcNames[j];
          var p2 = npcs[nm2] || {};
          var lv2 = p2.级别 && p2.级别 !== '无' ? p2.级别 : '体制外';
          var job2 = p2.职务 && p2.职务 !== '无' ? p2.职务 : '社会/家属';
          targetOptions += '<option value="' + esc(nm2) + '">' + esc(nm2) + ' · ' + esc(job2) + ' · ' + esc(lv2) + '(×' + getRankMult(lv2) + ')</option>';
        }
        targetOptions += '<option value="__manual__">手动指定职级 / 未入库目标</option>';
        gEl.innerHTML = targetOptions;
        gEl.value = state.targetKey;
      }

      var rw = paRoot.querySelector('.pa-rank-wrap');
      if (rw) rw.style.display = (state.targetKey === '__manual__' ? '' : 'none');

      updateCalculatorPreview(stat);

      if (logSig !== lastLogSig || force) {
        lastLogSig = logSig;
        var logBox = paRoot.querySelector('.pa-log-list');
        if (logBox) {
          var logsHtml = '';
          if (!logs.length) {
            logsHtml = '<div class="pa-empty">暂无权柄收支记录（开局初始化后将自动生成初始点数流水）</div>';
          } else {
            for (var l = logs.length - 1; l >= 0; l--) {
              var row = logs[l] || {};
              var delta = Number(row.变动 || 0);
              var cls = delta >= 0 ? 'pos' : 'neg';
              var sign = delta >= 0 ? '+' : '';
              logsHtml += '<div class="pa-log-row"><div class="pa-log-left"><span class="pa-log-type">' + esc(row.类型 || '记录') + '</span><span class="pa-log-desc">' + esc((row.目标 && row.目标 !== '无' ? row.目标 + ' · ' : '') + (row.摘要 || '')) + '</span></div><span class="pa-log-delta ' + cls + '">' + sign + delta + ' 点</span></div>';
            }
          }
          logBox.innerHTML = logsHtml;
        }
        var badgeBox = paRoot.querySelector('.pa-badge-list');
        if (badgeBox) {
          var mileHtml = '';
          for (var m = 0; m < milestones.length; m++) {
            mileHtml += '<span class="pa-badge"><i class="fa-solid fa-check"></i> ' + esc(milestones[m]) + '</span>';
          }
          badgeBox.innerHTML = mileHtml;
          badgeBox.style.display = milestones.length ? 'flex' : 'none';
        }
      }
    }

    function syncMount() {
      syncTimer = null;
      var headerRight = q('.app-header .header-right');
      var navList = q('.sidebar-nav .nav-list');
      var mainContent = q('.main-content');
      if (!navList || !mainContent) return;

      if (isStartupMode()) {
        closePaView();
        var oldPill = q('.pa-header-pill');
        if (oldPill) oldPill.remove();
        var oldNav = q('.nav-power-authority');
        if (oldNav) oldNav.remove();
        if (paRoot && paRoot.parentNode) paRoot.remove();
        paRoot = null;
        paInitialized = false;
        lastDataSig = '';
        lastNpcOptsSig = '';
        lastLogSig = '';
        return;
      }

      if (headerRight && !headerRight.querySelector('.pa-header-pill')) {
        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'pa-header-pill';
        pill.title = '打开权欲权柄面板';
        pill.innerHTML = '<i class="fa-solid fa-crown"></i><span>权欲</span><span class="pa-pill-num">0</span>';
        pill.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (state.isOpen) closePaView(); else openPaView();
        };
        headerRight.insertBefore(pill, headerRight.firstChild);
      }

      if (!navList.querySelector('.nav-power-authority')) {
        var a = document.createElement('a');
        a.href = 'javascript:void(0)';
        a.className = 'nav-item nav-power-authority';
        a.setAttribute('data-v-d784d7a6', '');
        a.title = '权欲权柄';
        a.innerHTML = '<i class="fa-solid fa-crown" data-v-d784d7a6></i>';
        a.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          openPaView();
        };
        var romanceNav = navList.querySelector('.nav-romance');
        if (romanceNav && romanceNav.nextSibling) {
          navList.insertBefore(a, romanceNav.nextSibling);
        } else {
          navList.appendChild(a);
        }
      }

      if (!navList.getAttribute('data-pa-bound')) {
        navList.setAttribute('data-pa-bound', '1');
        navList.addEventListener('click', function (ev) {
          var item = ev.target && ev.target.closest ? ev.target.closest('.nav-item') : null;
          if (item && !item.classList.contains('nav-power-authority')) {
            closePaView();
          }
        }, true);
      }

      if (!paRoot || paRoot.parentNode !== mainContent) {
        paRoot = document.createElement('div');
        paRoot.className = 'pa-view-root';
        paInitialized = false;
        mainContent.appendChild(paRoot);
      }

      renderHeaderPill(readStatData());
      if (state.isOpen) {
        hideOriginalMainChildren();
      }
    }

    function scheduleSync() {
      if (syncTimer) return;
      syncTimer = setTimeout(syncMount, 120);
    }

    function refreshData() {
      refreshTimer = null;
      var stat = readStatData();
      renderHeaderPill(stat);
      if (state.isOpen && paRoot && paInitialized) {
        updatePaDynamicParts(false);
      }
    }
    function scheduleRefresh() {
      if (refreshTimer) return;
      refreshTimer = setTimeout(refreshData, 120);
    }

    function isOwnNode(node) {
      if (!node || node.nodeType !== 1) return false;
      if (node.classList && (node.classList.contains('pa-view-root') || node.classList.contains('pa-header-pill') || node.classList.contains('nav-power-authority'))) return true;
      return !!(node.closest && (node.closest('.pa-view-root') || node.closest('.pa-header-pill') || node.closest('.nav-power-authority')));
    }

    var appEl = q('#app') || host || document.body;
    if (typeof MutationObserver !== 'undefined' && appEl) {
      var obs = new MutationObserver(function (mutations) {
        var relevant = false;
        for (var i = 0; i < mutations.length; i++) {
          var mut = mutations[i];
          var t = mut.target;
          if (isOwnNode(t)) continue;
          if (mut.type === 'childList') {
            var onlyOwn = true;
            var k;
            for (k = 0; k < mut.addedNodes.length; k++) {
              if (!isOwnNode(mut.addedNodes[k])) { onlyOwn = false; break; }
            }
            if (onlyOwn) {
              for (k = 0; k < mut.removedNodes.length; k++) {
                if (!isOwnNode(mut.removedNodes[k])) { onlyOwn = false; break; }
              }
            }
            if (onlyOwn) continue;
          }
          relevant = true;
          break;
        }
        if (relevant) scheduleSync();
      });
      obs.observe(appEl, { childList: true, subtree: true });
    }
    try {
      if (typeof eventOn === 'function') {
        var mvu = (window.parent && window.parent !== window ? window.parent : window).Mvu || window.Mvu;
        if (mvu && mvu.events) {
          if (mvu.events.VARIABLE_UPDATE_ENDED) eventOn(mvu.events.VARIABLE_UPDATE_ENDED, scheduleRefresh);
          if (mvu.events.SINGLE_VARIABLE_UPDATED) eventOn(mvu.events.SINGLE_VARIABLE_UPDATED, scheduleRefresh);
        }
        var sm = (window.parent && window.parent !== window ? window.parent : window).ScarletMvu || window.ScarletMvu;
        if (sm && sm.events && sm.events.VARIABLE_UPDATED) {
          eventOn(sm.events.VARIABLE_UPDATED, scheduleRefresh);
        }
      }
    } catch (e) {}
    scheduleSync();
    setTimeout(scheduleSync, 500);
    setTimeout(scheduleRefresh, 1500);
  }
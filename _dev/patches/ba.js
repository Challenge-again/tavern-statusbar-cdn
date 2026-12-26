function initBodyArchive(host) {
    var BA_CSS = ".ba-header-pill{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:var(--radius-full,9999px);background:linear-gradient(135deg,rgba(216,166,87,0.16) 0%,rgba(196,30,58,0.16) 100%);border:1px solid rgba(216,166,87,0.45);color:var(--color-gold-light,#e8c078);font-size:12px;font-weight:600;cursor:pointer;transition:all var(--transition-fast,150ms ease);white-space:nowrap;user-select:none}.ba-header-pill:hover{border-color:var(--color-gold,#d8a657);box-shadow:0 0 12px rgba(216,166,87,0.28);transform:translateY(-1px)}.ba-header-pill.ba-pill-active{border-color:#ff4d6d;box-shadow:0 0 14px rgba(255,77,109,0.35);background:linear-gradient(135deg,rgba(196,30,58,0.28) 0%,rgba(216,166,87,0.18) 100%)}.ba-header-pill i{color:var(--color-romance-light,#ff4d6d);font-size:12px}.ba-header-pill .ba-pill-num{font-family:var(--font-mono,monospace);color:var(--color-text-primary,#f0f0f5);font-weight:700}.nav-item.nav-body-archive i{color:var(--color-romance-light,#ff4d6d)}.nav-item.nav-body-archive.active{background:linear-gradient(90deg,rgba(196,30,58,0.18) 0%,rgba(216,166,87,0.08) 100%);color:var(--color-romance-light,#ff4d6d);border-left-color:var(--color-romance,#c41e3a)}.nav-item.nav-body-archive.active i{color:var(--color-romance-light,#ff4d6d)!important}.ba-view-root{display:none;flex-direction:column;gap:var(--spacing-md,12px);width:100%;color:var(--color-text-primary,#f0f0f5);font-family:var(--font-sans,sans-serif)}.ba-view-root.ba-visible{display:flex}.ba-page-hd{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:var(--spacing-sm,8px);padding-bottom:var(--spacing-sm,8px);border-bottom:1px solid var(--color-border,#242838)}.ba-page-title{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700;color:var(--color-gold-light,#e8c078);margin:0}.ba-page-sub{font-size:12px;color:var(--color-text-muted,#6a7088)}.ba-subtabs{display:inline-flex;gap:6px;background:var(--color-bg-elevated,#1e212c);padding:4px;border-radius:var(--radius-full,9999px);border:1px solid var(--color-border,#242838)}.ba-subtab{display:inline-flex;align-items:center;gap:6px;padding:5px 14px;border-radius:9999px;border:none;background:transparent;color:var(--color-text-secondary,#a0a5b8);font-size:12.5px;font-weight:600;cursor:pointer;transition:all 150ms ease}.ba-subtab.active{background:linear-gradient(135deg,rgba(196,30,58,0.28) 0%,rgba(216,166,87,0.22) 100%);color:var(--color-gold-light,#e8c078);box-shadow:0 0 10px rgba(196,30,58,0.2)}.ba-live-dot{width:7px;height:7px;border-radius:50%;background:#6a7088;display:inline-block}.ba-live-dot.on{background:#ff4d6d;box-shadow:0 0 8px #ff4d6d}.ba-tab-pane{display:none;flex-direction:column;gap:var(--spacing-md,12px)}.ba-tab-pane.active{display:flex}.ba-live-hero{background:linear-gradient(135deg,rgba(28,22,30,0.96) 0%,rgba(22,25,34,0.96) 100%);border:1px solid rgba(196,30,58,0.35);border-radius:var(--radius-lg,12px);padding:14px 16px;display:flex;flex-direction:column;gap:12px}.ba-live-top{display:flex;align-items:flex-start;justify-content:space-between;flex-wrap:wrap;gap:10px}.ba-live-who{display:flex;flex-direction:column;gap:3px}.ba-live-name-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.ba-live-name{font-size:16px;font-weight:700;color:var(--color-text-primary,#f0f0f5)}.ba-live-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap}.ba-live-readout{display:flex;align-items:baseline;justify-content:space-between;flex-wrap:wrap;gap:8px;padding:10px 12px;border-radius:var(--radius-md,8px);background:rgba(12,14,20,0.55);border:1px solid var(--color-border,#242838)}.ba-live-stage-main{font-size:17px;font-weight:700;color:#ff85a1;font-family:var(--font-mono,monospace)}.ba-live-stage-main b{color:var(--color-gold-light,#e8c078);font-size:20px}.ba-live-chips{display:flex;flex-wrap:wrap;gap:6px}.ba-chip{font-size:11px;padding:3px 9px;border-radius:6px;background:var(--color-bg-elevated,#1e212c);border:1px solid var(--color-border-light,#2d3348);color:var(--color-text-secondary,#a0a5b8)}.ba-chip b{color:var(--color-text-primary,#f0f0f5);font-family:var(--font-mono,monospace)}.ba-chip.gold{border-color:rgba(216,166,87,0.45);background:rgba(216,166,87,0.12);color:var(--color-gold-light,#e8c078)}.ba-chip.warn{border-color:rgba(255,77,109,0.5);background:rgba(255,77,109,0.15);color:#ff85a1}.ba-chip.pulse{border-color:rgba(255,77,109,0.75);background:linear-gradient(135deg,rgba(196,30,58,0.28) 0%,rgba(216,166,87,0.18) 100%);color:#ffd166;box-shadow:0 0 10px rgba(255,77,109,0.28)}.ba-rail-wrap{padding:10px 12px 14px;border-radius:var(--radius-md,8px);background:rgba(13,15,22,0.75);border:1px solid var(--color-border,#242838)}.ba-rail{position:relative;width:100%;height:112px;user-select:none}.ba-rail svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}.ba-rail-track{fill:none;stroke:#2b3145;stroke-width:3;stroke-linecap:round}.ba-rail-fill{fill:none;stroke:url(#baRailGrad);stroke-width:3.5;stroke-linecap:round;transition:clip-path 320ms ease}.ba-rail-branch{fill:none;stroke:#2b3145;stroke-width:2;stroke-dasharray:4 4;opacity:0.7;transition:stroke 250ms ease,opacity 250ms ease}.ba-rail-branch.is-lit{stroke:#ff85a1;stroke-dasharray:none;opacity:1}.ba-rail-tip{fill:#3b425c;transition:fill 250ms ease}.ba-rail-tip.is-lit{fill:#ff4d6d}.ba-rail-branch-lbl{position:absolute;font-size:10px;color:var(--color-text-muted,#6a7088);white-space:nowrap;transform:translate(-50%,-50%);pointer-events:none}.ba-rail-branch-lbl.is-lit{color:#ff85a1;font-weight:700}.ba-rail-node{position:absolute;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;pointer-events:none}.ba-rail-dot{width:10px;height:10px;border-radius:50%;background:#1e212c;border:2px solid #454d69;transition:all 250ms ease}.ba-rail-ring{position:absolute;top:-5px;width:20px;height:20px;border-radius:50%;border:1.5px dashed rgba(216,166,87,0.75);pointer-events:none}.ba-rail-node.is-passed .ba-rail-dot{background:#d8a657;border-color:#e8c078}.ba-rail-node.is-current .ba-rail-dot{background:#ff4d6d;border-color:#ffd1dc;box-shadow:0 0 10px rgba(255,77,109,0.85);transform:scale(1.2)}.ba-rail-node-lbl{position:absolute;top:16px;font-size:10.5px;color:var(--color-text-muted,#6a7088);white-space:nowrap}.ba-rail-node.is-passed .ba-rail-node-lbl{color:var(--color-gold-light,#e8c078)}.ba-rail-node.is-current .ba-rail-node-lbl{color:#ff85a1;font-weight:700}.ba-rail-orb{position:absolute;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle,#fff 0%,#ff4d6d 55%,#c41e3a 100%);box-shadow:0 0 14px rgba(255,77,109,0.95),0 0 24px rgba(216,166,87,0.5);transform:translate(-50%,-50%);transition:left 320ms ease,top 320ms ease;pointer-events:none;z-index:3}.ba-rail-orb.is-cervix{background:radial-gradient(circle,#fff 0%,#f7c96e 50%,#ff4d6d 100%);box-shadow:0 0 16px rgba(247,201,110,0.95),0 0 26px rgba(255,77,109,0.75)}.ba-gauges-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--spacing-md,12px)}.ba-gauge-card{background:var(--color-bg-card,#161922);border:1px solid var(--color-border,#242838);border-radius:var(--radius-lg,12px);padding:12px 14px;display:flex;flex-direction:column;gap:8px}.ba-gauge-hd{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:600}.ba-gauge-val{font-family:var(--font-mono,monospace);font-size:13px;color:var(--color-text-primary,#f0f0f5)}.ba-gauge-track{position:relative;height:9px;border-radius:999px;background:var(--color-bg-elevated,#1e212c);border:1px solid var(--color-border,#242838);overflow:hidden}.ba-gauge-fill{height:100%;border-radius:999px;transition:width 280ms ease}.ba-gauge-fill.male{background:linear-gradient(90deg,#4a90d9,#d8a657)}.ba-gauge-fill.female{background:linear-gradient(90deg,#c41e3a,#ff758f)}.ba-gauge-tick{position:absolute;top:0;bottom:0;left:40%;width:1.5px;background:rgba(255,255,255,0.38);pointer-events:none}.ba-kpi-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--spacing-md,12px)}.ba-kpi{background:var(--color-bg-card,#161922);border:1px solid var(--color-border,#242838);border-radius:var(--radius-lg,12px);padding:12px 14px;display:flex;flex-direction:column;gap:4px}.ba-kpi.ba-kpi-gold{background:linear-gradient(135deg,rgba(216,166,87,0.12) 0%,rgba(22,25,34,0.95) 70%);border-color:rgba(216,166,87,0.4)}.ba-kpi-label{font-size:11px;color:var(--color-text-muted,#6a7088);display:flex;align-items:center;gap:6px}.ba-kpi-val{font-size:18px;font-weight:700;font-family:var(--font-mono,monospace);color:var(--color-text-primary,#f0f0f5);line-height:1.25}.ba-kpi.ba-kpi-gold .ba-kpi-val{color:var(--color-gold-light,#e8c078);font-size:21px}.ba-kpi-note{font-size:11px;color:var(--color-text-secondary,#a0a5b8);line-height:1.4}.ba-tip-strip{padding:9px 12px;border-radius:var(--radius-md,8px);background:rgba(196,30,58,0.08);border:1px solid rgba(196,30,58,0.25);font-size:12px;color:var(--color-text-secondary,#a0a5b8);line-height:1.55}.ba-tip-strip b{color:var(--color-gold-light,#e8c078)}.ba-filter-bar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}.ba-filter-group{display:inline-flex;gap:6px}.ba-filter-btn{padding:5px 12px;border-radius:var(--radius-full,9999px);border:1px solid var(--color-border-light,#2d3348);background:var(--color-bg-card,#161922);color:var(--color-text-secondary,#a0a5b8);font-size:12px;font-weight:600;cursor:pointer;transition:all 150ms ease}.ba-filter-btn.active{background:rgba(196,30,58,0.2);border-color:var(--color-romance-light,#ff4d6d);color:var(--color-text-primary,#f0f0f5)}.ba-card-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:var(--spacing-md,12px)}.ba-card{background:var(--color-bg-card,#161922);border:1px solid var(--color-border,#242838);border-radius:var(--radius-lg,12px);overflow:hidden;display:flex;flex-direction:column}.ba-card-top-split{display:flex;align-items:flex-start;gap:12px}.ba-card-top-right{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}.ba-card-top-right .ba-card-womb-row{display:block;padding:8px 10px}.ba-card-top-right .ba-row-k{width:62px}.ba-row-k.ba-row-k-womb{display:flex;flex-direction:column;align-items:center;gap:5px;text-align:center}.ba-womb-unit{display:flex;flex-direction:column;align-items:center;gap:4px;flex:none}.ba-womb-cap{font-size:10px;font-weight:700;line-height:1.25;text-align:center;color:var(--color-text-muted,#8b92a8);white-space:nowrap}.ba-womb-cap.gold{color:var(--color-gold-light,#e8c078)}.ba-womb-cap.crimson{color:#ff85a1}.ba-womb-cap-sub{display:block;font-size:9px;font-weight:600;color:#7aa2f7;margin-top:1px}.ba-card-portrait{position:relative;width:162px;aspect-ratio:3/4;flex:none;align-self:flex-start;border-radius:10px;background:linear-gradient(155deg,rgba(196,30,58,0.28) 0%,rgba(22,25,34,0.96) 65%,rgba(216,166,87,0.16) 100%);border:1px solid rgba(216,166,87,0.34);overflow:hidden;cursor:pointer}.ba-card-portrait.r-2-3{width:152px;aspect-ratio:2/3}.ba-card-portrait.r-9-16{width:138px;aspect-ratio:9/16}.ba-card-portrait.r-1-1{width:162px;aspect-ratio:1/1}.ba-card-portrait.r-4-3{width:172px;aspect-ratio:4/3}.ba-card-portrait img{width:100%;height:100%;object-fit:cover;display:block}.ba-portrait-empty{width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:8px;text-align:center;color:var(--color-text-muted,#6a7088)}.ba-portrait-glyph{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:rgba(196,30,58,0.18);border:1px solid rgba(216,166,87,0.35);color:var(--color-gold-light,#e8c078);font-size:17px;font-weight:700}.ba-portrait-hint{font-size:10.5px;color:var(--color-text-secondary,#a0a5b8)}.ba-portrait-scrim{position:absolute;inset:auto 0 0 0;padding:18px 8px 7px;background:linear-gradient(to top,rgba(12,14,20,0.92) 0%,rgba(12,14,20,0.55) 60%,transparent 100%);pointer-events:none}.ba-portrait-sname{font-size:12px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ba-portrait-smeta{font-size:10px;color:var(--color-gold-light,#e8c078);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ba-portrait-edit-btn{position:absolute;top:6px;right:6px;z-index:2;padding:3px 7px;border-radius:999px;border:1px solid rgba(216,166,87,0.5);background:rgba(15,17,24,0.82);color:var(--color-gold-light,#e8c078);font-size:10px;font-weight:600;cursor:pointer;opacity:0.28;transition:opacity 150ms ease,border-color 150ms ease;display:inline-flex;align-items:center;gap:3px}.ba-card-portrait:hover .ba-portrait-edit-btn,.ba-card-portrait.is-empty .ba-portrait-edit-btn,.ba-live-portrait-slot:hover .ba-portrait-edit-btn,.ba-live-portrait-slot.is-empty .ba-portrait-edit-btn{opacity:0.98}.ba-live-left{display:flex;align-items:center;gap:12px;min-width:0;flex:1}.ba-live-portrait-slot{position:relative;width:76px;height:76px;flex:none;border-radius:50%;overflow:hidden;border:2px solid rgba(216,166,87,0.58);background:linear-gradient(155deg,rgba(196,30,58,0.28) 0%,rgba(22,25,34,0.96) 75%);cursor:pointer}.ba-live-portrait-slot.is-live{border-color:#ff4d6d;box-shadow:0 0 14px rgba(255,77,109,0.45)}.ba-live-portrait-slot img{width:100%;height:100%;object-fit:cover;display:block;border-radius:50%}.ba-live-portrait-slot .ba-portrait-empty{gap:2px;padding:4px}.ba-live-portrait-slot .ba-portrait-glyph{width:30px;height:30px;font-size:14px}.ba-live-portrait-slot .ba-portrait-hint{font-size:9.5px}.ba-avatar-hover{position:absolute;inset:0;border-radius:50%;background:rgba(12,14,20,0.62);color:var(--color-gold-light,#e8c078);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10px;font-weight:600;opacity:0;transition:opacity 150ms ease;pointer-events:none}.ba-live-portrait-slot:hover .ba-avatar-hover{opacity:1}.ba-av-host{position:relative!important}.ba-synced-av-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border-radius:50%;z-index:1;pointer-events:none;display:block}.header-avatar .avatar-upload-overlay{z-index:2!important}.ba-drawer-av-btn{margin-left:auto;margin-right:6px}.ba-portrait-viewer{position:fixed;inset:0;z-index:9999;background:rgba(6,8,14,0.88);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:18px}.ba-pv-box{max-width:min(92vw,760px);max-height:92vh;display:flex;flex-direction:column;align-items:center;gap:10px;color:var(--color-text-primary,#f0f0f5)}.ba-pv-bar{width:100%;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:4px 2px}.ba-pv-title{display:flex;align-items:baseline;gap:8px;min-width:0}.ba-pv-name{font-size:16px;font-weight:700;color:var(--color-gold-light,#e8c078);white-space:nowrap}.ba-pv-meta{font-size:12px;color:var(--color-text-secondary,#a0a5b8);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ba-pv-actions{display:flex;align-items:center;gap:8px;flex-shrink:0}.ba-pv-img{display:block;max-width:min(90vw,720px);max-height:80vh;width:auto;height:auto;object-fit:contain;border-radius:12px;border:1px solid rgba(216,166,87,0.42);box-shadow:0 20px 60px rgba(0,0,0,0.72);cursor:zoom-out}.ba-portrait-modal{position:fixed;inset:0;z-index:9999;background:rgba(8,10,16,0.78);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px}.ba-pm-box{width:95vw;max-width:470px;background:var(--color-bg-card,#161922);border:1px solid rgba(216,166,87,0.45);border-radius:14px;padding:14px 16px;display:flex;flex-direction:column;gap:10px;color:var(--color-text-primary,#f0f0f5);box-shadow:0 18px 48px rgba(0,0,0,0.6)}.ba-pm-hd{display:flex;align-items:center;justify-content:space-between;font-size:14px;font-weight:700;color:var(--color-gold-light,#e8c078)}.ba-pm-close{background:transparent;border:none;color:var(--color-text-muted,#6a7088);font-size:16px;cursor:pointer;padding:2px 6px}.ba-crop-stage{position:relative;width:100%;height:286px;border-radius:10px;overflow:hidden;border:1px solid var(--color-border-light,#2d3348);background:#0d0f16;cursor:grab;user-select:none;touch-action:none;display:flex;align-items:center;justify-content:center}.ba-crop-stage.is-dragging{cursor:grabbing}.ba-crop-stage.is-empty{cursor:pointer}.ba-crop-img{position:absolute;top:0;left:0;max-width:none;max-height:none;pointer-events:none;user-select:none;transform-origin:0 0;will-change:transform}.ba-crop-frame{position:absolute;border:2px solid #e8c078;border-radius:6px;box-shadow:0 0 0 9999px rgba(8,10,16,0.62);pointer-events:none;background-image:linear-gradient(to right,transparent 33.2%,rgba(232,192,120,0.22) 33.3%,rgba(232,192,120,0.22) 33.8%,transparent 34%,transparent 66.2%,rgba(232,192,120,0.22) 66.3%,rgba(232,192,120,0.22) 66.8%,transparent 67%),linear-gradient(to bottom,transparent 33.2%,rgba(232,192,120,0.22) 33.3%,rgba(232,192,120,0.22) 33.8%,transparent 34%,transparent 66.2%,rgba(232,192,120,0.22) 66.3%,rgba(232,192,120,0.22) 66.8%,transparent 67%)}.ba-crop-frame.is-circle{border-radius:50%}.ba-crop-tools{display:flex;flex-direction:column;gap:8px;padding:10px 11px;border-radius:9px;background:rgba(16,19,28,0.75);border:1px solid var(--color-border,#242838)}.ba-crop-zoom-row{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--color-text-secondary,#a0a5b8)}.ba-crop-zoom{flex:1;accent-color:#e8c078;cursor:pointer}.ba-crop-zoom-val{min-width:42px;text-align:right;font-weight:700;color:var(--color-gold-light,#e8c078);font-variant-numeric:tabular-nums}.ba-pm-row{display:flex;gap:6px;flex-wrap:wrap;align-items:center}.ba-pm-btn{padding:5px 10px;border-radius:7px;border:1px solid var(--color-border-light,#2d3348);background:var(--color-bg-elevated,#1e212c);color:var(--color-text-primary,#f0f0f5);font-size:11.5px;font-weight:600;cursor:pointer}.ba-pm-btn.gold{border-color:rgba(216,166,87,0.55);background:rgba(216,166,87,0.16);color:var(--color-gold-light,#e8c078)}.ba-pm-btn.active{border-color:#ff4d6d;background:rgba(196,30,58,0.25);color:#ff9ebb}.ba-pm-input{flex:1;min-width:0;box-sizing:border-box;padding:6px 8px;border-radius:7px;border:1px solid var(--color-border-light,#2d3348);background:#10131c;color:#f0f0f5;font-size:11.5px}.ba-pm-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:4px;border-top:1px solid var(--color-border,#242838)}.ba-card-portrait.is-dragover,.ba-live-portrait-slot.is-dragover,.ba-crop-stage.is-dragover,.ba-pm-box.is-dragover{outline:2px dashed #ffd166;outline-offset:-3px;box-shadow:0 0 18px rgba(216,166,87,0.55)}.ba-pm-drop-tip{font-size:11px;color:var(--color-text-muted,#6a7088);line-height:1.4}.ba-drawer-phys,.ba-profile-phys{background:linear-gradient(135deg,rgba(28,22,30,0.72) 0%,rgba(22,25,34,0.88) 100%);border:1px solid rgba(216,166,87,0.34);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;margin-bottom:12px;font-size:12px}.ba-drawer-phys-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:12.5px;font-weight:700;color:var(--color-gold-light,#e8c078);padding-bottom:5px;border-bottom:1px solid rgba(216,166,87,0.18)}.ba-drawer-jump{padding:2px 8px;border-radius:999px;border:1px solid rgba(255,77,109,0.5);background:rgba(196,30,58,0.2);color:#ff9ebb;font-size:11px;cursor:pointer}.ba-profile-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ba-profile-cell{background:rgba(12,14,20,0.5);border:1px solid var(--color-border,#242838);border-radius:7px;padding:6px 8px}.ba-profile-k{font-size:10px;color:var(--color-text-muted,#6a7088)}.ba-profile-v{font-size:12px;font-weight:600;color:var(--color-text-primary,#f0f0f5);margin-top:2px}.ba-card-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;background:rgba(30,33,44,0.65);border-bottom:1px solid var(--color-border,#242838)}.ba-npc-title{display:flex;align-items:center;gap:8px;min-width:0}.ba-npc-name{font-size:14px;font-weight:700;color:var(--color-text-primary,#f0f0f5);white-space:nowrap;flex-shrink:0}.ba-npc-meta{font-size:11px;color:var(--color-text-muted,#6a7088);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ba-pill{font-size:11px;padding:2px 8px;border-radius:999px;font-weight:600;white-space:nowrap;border:1px solid var(--color-border-light,#2d3348);background:var(--color-bg-elevated,#1e212c);color:var(--color-text-secondary,#a0a5b8)}.ba-pill.preg{border-color:rgba(255,77,109,0.5);background:rgba(255,77,109,0.14);color:#ff85a1}.ba-pill.trait{border-color:rgba(216,166,87,0.5);background:rgba(216,166,87,0.15);color:var(--color-gold-light,#e8c078)}.ba-pill.trait-unknown{border-style:dashed;opacity:0.78;color:var(--color-text-muted,#6a7088)}.ba-pill.squirt{border-color:rgba(96,211,245,0.58);background:rgba(56,189,248,0.16);color:#7dd3fc}.ba-pill.male{border-color:rgba(122,162,247,0.45);background:rgba(122,162,247,0.12);color:#7aa2f7}.ba-pill.live{border-color:rgba(255,77,109,0.65);background:rgba(196,30,58,0.22);color:#ff9ebb}.ba-card-bd{padding:12px 14px;display:flex;flex-direction:column;gap:8px;font-size:12px}.ba-row{display:flex;gap:8px;line-height:1.5}.ba-row-k{width:68px;flex-shrink:0;color:var(--color-text-muted,#6a7088)}.ba-row-v{flex:1;color:var(--color-text-secondary,#a0a5b8);word-break:break-word}.ba-row-v b{color:var(--color-text-primary,#f0f0f5)}.ba-cervix-bar{display:flex;align-items:center;gap:6px}.ba-segs{display:inline-flex;gap:3px}.ba-seg{width:14px;height:6px;border-radius:2px;background:var(--color-bg-elevated,#1e212c);border:1px solid var(--color-border-light,#2d3348)}.ba-seg.on{background:linear-gradient(90deg,#c41e3a,#ff4d6d);border-color:#ff4d6d}.ba-docs-box{margin-top:4px;padding:8px 10px;border-radius:var(--radius-md,8px);background:var(--color-bg-elevated,#1e212c);border:1px solid var(--color-border,#242838)}.ba-docs-hd{font-size:11px;font-weight:600;color:var(--color-gold-light,#e8c078);margin-bottom:5px;display:flex;align-items:center;gap:5px}.ba-doc-list{margin:0;padding-left:16px;color:var(--color-text-secondary,#a0a5b8);font-size:11.5px;line-height:1.55;max-height:150px;overflow-y:auto}.ba-male-bar{height:7px;border-radius:999px;background:var(--color-bg-elevated,#1e212c);border:1px solid var(--color-border,#242838);overflow:hidden;flex:1}.ba-male-fill{height:100%;border-radius:999px;background:linear-gradient(90deg,#4a90d9,#7aa2f7)}.ba-empty{font-size:12px;color:var(--color-text-muted,#6a7088);font-style:italic;padding:12px 0}.ba-live-stage-wrap{display:grid;grid-template-columns:82px minmax(0,1fr);gap:12px;align-items:center}.ba-womb-vessel{width:78px;height:84px;border-radius:10px;background:rgba(13,15,22,0.88);border:1px solid rgba(196,30,58,0.35);display:grid;place-items:center;position:relative;overflow:hidden;flex:none;box-shadow:inset 0 0 14px rgba(196,30,58,0.12)}.ba-womb-vessel.is-mini{width:54px;height:58px;border-radius:9px}.ba-womb-vessel.is-pouring{border-color:rgba(232,192,120,0.68);box-shadow:0 0 12px rgba(216,166,87,0.28),inset 0 0 14px rgba(216,166,87,0.16)}.ba-womb-vessel svg{display:block;width:100%;height:100%}.ba-womb-wave-back{animation:baWombFlowB 5.2s linear infinite}.ba-womb-wave-front{animation:baWombFlowF 3.6s linear infinite}.ba-womb-vessel.is-pouring .ba-womb-wave-front{animation-duration:2.2s}.ba-womb-drip{animation:baWombDrip 2.6s ease-in infinite}@keyframes baWombFlowF{from{transform:translateX(0)}to{transform:translateX(-60px)}}@keyframes baWombFlowB{from{transform:translateX(-60px)}to{transform:translateX(0)}}@keyframes baWombDrip{0%{transform:translateY(0) scale(0.6);opacity:0}25%{transform:translateY(2px) scale(1);opacity:0.92}80%{transform:translateY(11px) scale(0.9);opacity:0.8}100%{transform:translateY(15px) scale(0.5);opacity:0}}.ba-card-womb-row{display:flex;align-items:center;gap:11px;padding:7px 9px;border-radius:var(--radius-md,8px);background:rgba(13,15,22,0.52);border:1px solid var(--color-border,#242838)}.ba-card-womb-meta{flex:1;min-width:0;display:flex;flex-direction:column;gap:5px}@media (max-width:960px){.ba-card-grid{grid-template-columns:1fr}}@media (max-width:720px){.ba-kpi-grid,.ba-profile-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.ba-card-grid,.ba-gauges-grid{grid-template-columns:1fr}.ba-card-top-split{flex-direction:column;align-items:center}.ba-card-top-right{width:100%}.ba-card-portrait{width:176px;max-width:100%}.ba-live-stage-wrap{grid-template-columns:68px minmax(0,1fr);gap:10px}.ba-womb-vessel{width:68px;height:74px}}.ba-lv-row{display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px}.ba-lv-num{font-size:13px;font-weight:800;color:#f3f4f6;letter-spacing:.3px}.ba-lv-bonus{font-size:11px;font-weight:700;color:#6ee7b7}.ba-lv-tag{display:inline-flex;align-items:center;padding:1px 7px;border-radius:99px;font-size:10px;font-weight:600;background:rgba(148,163,184,.16);color:#cbd5e1;border:1px solid rgba(148,163,184,.28)}.ba-lv-tag.is-over{background:rgba(251,191,36,.16);color:#fcd34d;border-color:rgba(251,191,36,.42)}.ba-lv-tag.is-decay{background:rgba(248,113,113,.14);color:#fca5a5;border-color:rgba(248,113,113,.38)}.ba-lv-tag.is-out{background:rgba(96,165,250,.14);color:#93c5fd;border-color:rgba(96,165,250,.35)}.ba-exp-wrap{display:flex;align-items:center;gap:6px;margin:2px 0 6px}.ba-exp-track{position:relative;flex:1;height:6px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;border:1px solid rgba(255,255,255,.06)}.ba-exp-gain{position:absolute;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#fb7185,#fda4af);box-shadow:0 0 8px rgba(251,113,133,.65);transition:width .35s ease,left .35s ease}.ba-exp-gain.has-base{border-left:1px solid rgba(255,255,255,.65);border-top-left-radius:0;border-bottom-left-radius:0}.ability-card.ba-radar-replaced{display:flex!important;flex-direction:column!important;overflow:hidden!important;padding:12px!important}.ability-card.ba-radar-replaced > :not(.ba-upgrade-log){display:none!important}.ba-upgrade-log{display:flex;flex-direction:column;height:100%;min-height:0;gap:8px;width:100%}.ba-ulog-hd{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding-bottom:6px;border-bottom:1px solid rgba(216,166,87,.22);flex:none}.ba-ulog-title{font-size:12.5px;font-weight:700;color:#e8c078;display:flex;align-items:center;gap:6px}.ba-ulog-tabs{display:flex;gap:4px}.ba-ulog-tab{font-size:10.5px;padding:2px 7px;border-radius:99px;border:1px solid rgba(148,163,184,.28);background:rgba(15,23,42,.5);color:#cbd5e1;cursor:pointer}.ba-ulog-tab.active{color:#fef3c7;border-color:rgba(216,166,87,.7);background:rgba(216,166,87,.2)}.ba-ulog-list{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:6px;padding-right:2px;max-height:300px}.ba-ulog-item{background:rgba(15,23,42,.58);border:1px solid rgba(255,255,255,.08);border-left:3px solid #e8c078;border-radius:8px;padding:7px 9px;display:flex;flex-direction:column;gap:3px}.ba-ulog-item.is-protag{border-left-color:#38bdf8}.ba-ulog-item.is-break{border-left-color:#fb7185;background:rgba(225,29,72,.1)}.ba-ulog-top{display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:11px}.ba-ulog-who{font-weight:700;color:#f1f5f9}.ba-ulog-meta{font-size:10px;color:#94a3b8;font-variant-numeric:tabular-nums}.ba-ulog-diff{display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:11px;color:#cbd5e1;font-variant-numeric:tabular-nums}.ba-ulog-extra{font-size:10px;color:#6ee7b7;font-weight:600}.ba-ulog-reason{font-size:10.5px;color:#94a3b8;line-height:1.4;word-break:break-word}.ba-ulog-empty{font-size:11.5px;color:#64748b;text-align:center;padding:28px 10px;line-height:1.6}.ba-exp-delta{font-size:10px;font-weight:800;color:#fda4af;background:rgba(251,113,133,.16);border:1px solid rgba(251,113,133,.4);border-radius:99px;padding:0 5px;line-height:1.45;margin-left:3px}.ba-lv-break{display:inline-flex;align-items:center;padding:1px 7px;border-radius:99px;font-size:10px;font-weight:800;color:#fecdd3;background:rgba(225,29,72,.28);border:1px solid rgba(251,113,133,.65);box-shadow:0 0 8px rgba(225,29,72,.28)}.ba-exp-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,#b8893c,#f0c975);transition:width .3s ease}.ba-exp-txt{font-size:10px;color:var(--color-text-muted,#94a3b8);font-variant-numeric:tabular-nums;white-space:nowrap}.ba-rel-pills{display:flex;gap:4px;flex-wrap:wrap;align-items:center}.ba-rel-pill{font-size:10px;padding:1px 6px;border-radius:99px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:#e2e8f0;white-space:nowrap}.ba-rel-pill b{color:#f8fafc}.ba-tattoo-line{font-size:11px;color:#e8c078;background:rgba(232,192,120,.08);border:1px solid rgba(232,192,120,.22);border-radius:6px;padding:3px 7px;margin-top:4px;line-height:1.4}.ba-stat-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-top:6px}.ba-stat-box{background:rgba(15,23,42,.52);border:1px solid rgba(255,255,255,.08);border-radius:8px;padding:6px 8px;display:flex;flex-direction:column;gap:2px;min-width:0}.ba-stat-box.is-wide{grid-column:1 / -1;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:6px}.ba-stat-k{font-size:10px;color:var(--color-text-muted,#94a3b8);display:flex;justify-content:space-between;align-items:center;gap:4px}.ba-stat-mult{font-size:10px;font-weight:700;color:#fcd34d}.ba-stat-v{font-size:12px;font-weight:700;color:#f1f5f9;display:flex;align-items:center;gap:4px;flex-wrap:wrap}.ba-stars{display:inline-flex;align-items:center;gap:1px;color:#f0c36d;font-size:11px}.ba-stars .fa-regular{color:rgba(240,195,109,.28)}.ba-star-num{font-size:11px;font-weight:700;color:#f8fafc;margin-left:3px}.ba-star-bonus{font-size:10px;font-weight:700;color:#6ee7b7}.ba-talent-row{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.ba-talent-chip{display:inline-flex;align-items:center;gap:4px;font-size:10px;padding:2px 7px;border-radius:6px;background:rgba(139,92,246,.14);border:1px solid rgba(167,139,250,.35);color:#ddd6fe;line-height:1.3}.ba-mile-chip{display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 7px;border-radius:99px;background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.32);color:#fde68a}.ba-eq-sec{margin-top:7px}.ba-eq-hd{font-size:10px;color:var(--color-text-muted,#94a3b8);margin-bottom:4px;display:flex;align-items:center;gap:5px}.ba-eq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}.ba-eq-slot{border-radius:7px;padding:5px 7px;border:1px solid rgba(148,163,184,.28);background:rgba(15,23,42,.55);display:flex;flex-direction:column;gap:2px;min-width:0}.ba-eq-slot.eq-t0{border-color:rgba(148,163,184,.36);background:rgba(148,163,184,.08)}.ba-eq-slot.eq-t1{border-color:rgba(52,211,153,.45);background:rgba(16,185,129,.10)}.ba-eq-slot.eq-t2{border-color:rgba(96,165,250,.50);background:rgba(59,130,246,.11)}.ba-eq-slot.eq-t3{border-color:rgba(192,132,252,.55);background:rgba(168,85,247,.12)}.ba-eq-slot.eq-t4{border-color:rgba(251,191,36,.72);background:linear-gradient(135deg,rgba(245,158,11,.18),rgba(217,70,239,.08));box-shadow:0 0 8px rgba(251,191,36,.15)}.ba-eq-top{display:flex;align-items:center;justify-content:space-between;gap:4px;font-size:9px}.ba-eq-slot-lbl{color:#94a3b8;font-weight:600}.ba-eq-tier{padding:0 5px;border-radius:4px;font-weight:700;font-size:9px}.eq-t0 .ba-eq-tier{background:rgba(148,163,184,.22);color:#e2e8f0}.eq-t1 .ba-eq-tier{background:rgba(16,185,129,.25);color:#6ee7b7}.eq-t2 .ba-eq-tier{background:rgba(59,130,246,.28);color:#93c5fd}.eq-t3 .ba-eq-tier{background:rgba(168,85,247,.30);color:#d8b4fe}.eq-t4 .ba-eq-tier{background:rgba(251,191,36,.28);color:#fde68a}.ba-eq-name{font-size:11px;font-weight:600;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ba-eq-fx{font-size:9.5px;color:#6ee7b7;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.ba-stamina-dots{display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap;vertical-align:middle}.ba-stamina-dot{width:10px;height:10px;border-radius:50%;display:inline-block;transition:transform .2s}.ba-stamina-dot.is-full{background:radial-gradient(circle at 35% 35%,#fffef9,#ece5d8 68%,#c7bda8);box-shadow:0 0 6px rgba(248,244,235,.65)}.ba-stamina-dot.is-empty{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2)}.ba-stamina-warn{font-size:10px;font-weight:700;color:#fda4af;margin-left:4px}.ba-ach-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:8px}.ba-ach-card{background:rgba(15,23,42,.55);border:1px solid rgba(255,255,255,.09);border-radius:8px;padding:6px 8px}.ba-ach-card.is-done{border-color:rgba(251,191,36,.6);background:rgba(251,191,36,.10)}.ba-ach-hd{display:flex;justify-content:space-between;align-items:center;font-size:11px;font-weight:700;color:#e2e8f0;gap:4px}.ba-ach-card.is-done .ba-ach-hd{color:#fde68a}.ba-ach-prog{font-size:10px;color:#94a3b8;font-variant-numeric:tabular-nums}.ba-ach-bar{height:4px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden;margin-top:4px}.ba-ach-bar-fill{height:100%;background:linear-gradient(90deg,#60a5fa,#f0c36d);border-radius:99px}.ba-ach-card.is-done .ba-ach-bar-fill{background:#fbbf24}.ba-ach-desc{font-size:9px;color:#94a3b8;margin-top:3px;line-height:1.25}.ba-coop-card{background:rgba(15,23,42,.55);border:1px solid rgba(255,255,255,.09);border-radius:10px;padding:8px 10px;margin-bottom:8px;display:flex;flex-direction:column;gap:5px}.ba-coop-hd{display:flex;justify-content:space-between;align-items:center;font-size:11.5px;font-weight:700;color:#f1f5f9;gap:8px;flex-wrap:wrap}.ba-coop-track{position:relative;height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}.ba-coop-gain{position:absolute;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#fb7185,#fda4af);box-shadow:0 0 8px rgba(251,113,133,.55)}.ba-coop-loss{position:absolute;top:0;bottom:0;border-radius:99px;background:repeating-linear-gradient(45deg,rgba(239,68,68,.65),rgba(239,68,68,.65) 4px,rgba(127,29,29,.55) 4px,rgba(127,29,29,.55) 8px);border:1px solid rgba(248,113,113,.65)}.ba-coop-delta{display:inline-flex;align-items:center;gap:4px;padding:1px 7px;border-radius:99px;font-size:10.5px;font-weight:800;margin-left:4px}.ba-coop-delta.is-up{color:#fecdd3;background:rgba(251,113,133,.2);border:1px solid rgba(251,113,133,.55)}.ba-coop-delta.is-down{color:#fca5a5;background:rgba(220,38,38,.25);border:1px solid rgba(248,113,113,.6)}.ba-coop-reason{font-size:11px;color:#fda4af;line-height:1.4;margin-top:1px}.ba-coop-reason.is-down{color:#fca5a5}.ba-coop-fill{height:100%;border-radius:99px;transition:width .3s ease}.ba-coop-fill.t-max{background:linear-gradient(90deg,#10b981,#fbbf24)}.ba-coop-fill.t-good{background:linear-gradient(90deg,#38bdf8,#34d399)}.ba-coop-fill.t-mid{background:linear-gradient(90deg,#f59e0b,#fbbf24)}.ba-coop-fill.t-danger{background:linear-gradient(90deg,#ef4444,#be123c)}.ba-clash-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11px;color:#cbd5e1}.ba-settle-bar{display:flex;gap:8px;flex-wrap:wrap;margin-top:2px}.ba-settle-pill{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;border-radius:7px;font-size:11px;font-weight:700;background:rgba(251,191,36,.14);border:1px solid rgba(251,191,36,.42);color:#fde68a}.ba-settle-pill.exp{background:rgba(52,211,153,.13);border-color:rgba(52,211,153,.4);color:#6ee7b7}.ba-profile-grow{font-size:10.5px;color:#fcd34d;margin-top:2px}@media (max-width:720px){.ba-eq-grid,.ba-ach-grid,.ba-stat-grid{grid-template-columns:1fr}}.ba-calc-preview{display:flex;flex-wrap:wrap;gap:5px;align-items:center;padding:5px 8px;border-radius:8px;background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.26);font-size:10.5px;color:#d1fae5;margin-top:3px}.ba-calc-preview b{color:#fef08a}.ba-calc-preview .ba-dom-tag{padding:1px 6px;border-radius:99px;font-size:10px;font-weight:700;background:rgba(244,63,94,.16);border:1px solid rgba(244,63,94,.36);color:#fda4af}.ba-fav-reason{font-size:10px;color:#fcd34d;background:rgba(251,191,36,.12);border:1px solid rgba(251,191,36,.28);border-radius:99px;padding:1px 6px;max-width:190px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ba-rel-delta{font-size:9.5px;font-weight:700;padding:0 4px;border-radius:99px;margin-left:3px}.ba-rel-delta.up{background:rgba(52,211,153,.2);color:#6ee7b7}.ba-rel-delta.dn{background:rgba(248,113,113,.2);color:#fca5a5}.ba-edit-btn{background:rgba(56,189,248,.14);border:1px solid rgba(56,189,248,.38);color:#bae6fd;font-size:10px;font-weight:600;padding:2px 8px;border-radius:6px;cursor:pointer;white-space:nowrap}.ba-edit-btn:hover{background:rgba(56,189,248,.26)}.ba-ed-modal{position:fixed;inset:0;z-index:10050;background:rgba(7,9,14,.82);backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:14px}.ba-ed-box{width:96vw;max-width:680px;max-height:88vh;display:flex;flex-direction:column;background:#141824;border:1px solid rgba(148,163,184,.28);border-radius:14px;box-shadow:0 24px 64px rgba(0,0,0,.72);overflow:hidden;color:#e2e8f0}.ba-ed-hd{display:flex;justify-content:space-between;align-items:center;padding:12px 16px;border-bottom:1px solid rgba(148,163,184,.18);background:rgba(30,41,59,.65)}.ba-ed-hd h3{margin:0;font-size:14px;font-weight:700;color:#f8fafc}.ba-ed-bd{padding:14px 16px;overflow-y:auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ba-ed-fld{display:flex;flex-direction:column;gap:4px}.ba-ed-fld.is-wide{grid-column:1/-1}.ba-ed-fld label{font-size:11px;color:#94a3b8;font-weight:600}.ba-ed-fld input,.ba-ed-fld select,.ba-ed-fld textarea{background:#0f172a;border:1px solid rgba(148,163,184,.28);border-radius:7px;color:#f1f5f9;font-size:12px;padding:6px 8px;outline:none;width:100%;box-sizing:border-box}.ba-ed-fld input:focus,.ba-ed-fld select:focus{border-color:rgba(56,189,248,.68)}.ba-ed-eq-row{display:grid;grid-template-columns:92px 1fr;gap:6px}.ba-ed-ft{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;gap:8px;border-top:1px solid rgba(148,163,184,.18);background:rgba(15,23,42,.8)}.ba-ed-tip{font-size:10.5px;color:#94a3b8}.ba-ed-btn{padding:6px 14px;border-radius:8px;font-size:12px;font-weight:700;cursor:pointer;border:1px solid rgba(148,163,184,.3);background:rgba(51,65,85,.7);color:#e2e8f0}.ba-ed-btn.primary{background:linear-gradient(135deg,#0284c7,#2563eb);border-color:rgba(56,189,248,.55);color:#fff}.ba-startup-panel{margin:14px auto;max-width:960px;width:calc(100% - 24px);box-sizing:border-box;background:rgba(15,23,42,.92);border:1px solid rgba(251,191,36,.32);border-radius:14px;padding:14px 16px;color:#e2e8f0}.ba-startup-hd{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px}.ba-startup-hd h3{margin:0;font-size:14px;color:#fde68a;display:flex;align-items:center;gap:6px}.ba-startup-presets{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.ba-startup-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:8px}.ba-startup-item{background:rgba(30,41,59,.62);border:1px solid rgba(148,163,184,.2);border-radius:9px;padding:8px 10px;display:flex;justify-content:space-between;align-items:center;gap:8px}.ba-startup-item-meta{font-size:11px;color:#cbd5e1;line-height:1.35;min-width:0;overflow:hidden}.ba-startup-item-meta b{color:#f8fafc;font-size:12px}.ba-toast{position:fixed;bottom:22px;left:50%;transform:translateX(-50%);z-index:10099;background:#0f172a;border:1px solid rgba(52,211,153,.6);color:#6ee7b7;padding:7px 14px;border-radius:99px;font-size:12px;font-weight:700;box-shadow:0 10px 30px rgba(0,0,0,.6)}@media (max-width:640px){.ba-ed-bd{grid-template-columns:1fr}}";
    if (!document.getElementById('ba-native-style')) {
      var st = document.createElement('style');
      st.id = 'ba-native-style';
      st.textContent = BA_CSS;
      (document.head || host || document.body).appendChild(st);
    }

    var RAIL_STAGES = [
      ['未进入', '未插入'],
      ['破处', '破处'],
      ['通道内', '插入'],
      ['抵触宫颈', '抵颈'],
      ['开拓宫颈', '扩颈'],
      ['初入宫腔', '入宫'],
      ['宫环锁合', '环锁']
    ];
    var CERVIX_IDX = 3;
    var RAIL = { viewW: 1000, mid: 46, amp: 10, pad: 0.09 };
    var BRANCHES = {
      '前穹窿错位': { label: '前穹窿', forkT: 0.4, ctrl: [[12, -4], [20, -28]], tip: [24, -44], labelSide: 'left' },
      '后穹窿错位': { label: '后穹窿', forkT: 0.47, ctrl: [[6, 10], [10, 22]], tip: [26, 24], labelSide: 'below' }
    };
    var STAGE_TEXT = {
      '未进入': '还没进去',
      '破处': '破处',
      '通道内': '插在小穴里',
      '前穹窿错位': '龟头顶到了前穹窿',
      '后穹窿错位': '龟头滑进了后穹窿',
      '抵触宫颈': '抵住宫颈',
      '开拓宫颈': '龟头正在扩开宫颈',
      '初入宫腔': '龟头开始进入子宫',
      '宫环锁合': '宫环锁住了冠状沟，龟头无法拔出',
      '宫内写入': '宫内无漏写入',
      '宫内射精': '内射',
      '退出闭合': '已退闭合'
    };
    var STAGE_TO_IDX = {
      '未进入': 0,
      '破处': 1,
      '通道内': 2,
      '抵触宫颈': 3,
      '开拓宫颈': 4,
      '初入宫腔': 5,
      '宫环锁合': 6,
      '宫内写入': 6,
      '宫内射精': 6,
      '退出闭合': 0
    };

    function railT(i) {
      return RAIL.pad + i * (1 - 2 * RAIL.pad) / (RAIL_STAGES.length - 1);
    }
    function railY(t) {
      return RAIL.mid + RAIL.amp * Math.sin(2 * Math.PI * t * 1.1 - 0.9);
    }

    var state = {
      isOpen: false,
      tab: 'archive',
      filter: 'all',
      lastLiveFlag: null
    };
    var PORTRAIT_KEY = 'ba_npc_portraits_v1';
    var SHARED_AVATAR_KEY = 'scarlet_avatars';
    var portraitVer = 0;
    var baRoot = null;
    var baInitialized = false;
    var lastDataSig = '';
    var syncTimer = null;
    var refreshTimer = null;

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
    function getChatArray() {
      var win = null;
      try { win = (window.parent && window.parent !== window) ? window.parent : window; } catch (e) { win = window; }
      var cands = [
        function () { return win && win.SillyTavern && Array.isArray(win.SillyTavern.chat) ? win.SillyTavern.chat : null; },
        function () { var ctx = win && win.SillyTavern && typeof win.SillyTavern.getContext === 'function' ? win.SillyTavern.getContext() : null; return ctx && Array.isArray(ctx.chat) ? ctx.chat : null; },
        function () { return win && Array.isArray(win.chat) ? win.chat : null; },
        function () { return (typeof SillyTavern !== 'undefined' && Array.isArray(SillyTavern.chat)) ? SillyTavern.chat : null; },
        function () { var ctx = (typeof SillyTavern !== 'undefined' && typeof SillyTavern.getContext === 'function') ? SillyTavern.getContext() : null; return ctx && Array.isArray(ctx.chat) ? ctx.chat : null; }
      ];
      for (var i = 0; i < cands.length; i++) {
        try {
          var arr = cands[i]();
          if (arr && arr.length) return arr;
        } catch (e) {}
      }
      return null;
    }
    function resolveCurrentMid(chat) {
      var v;
      try { if (typeof getCurrentMessageId === 'function') { v = Number(getCurrentMessageId()); if (Number.isFinite(v) && v >= 0) return v; } } catch (e) {}
      try { if (typeof getLastMessageId === 'function') { v = Number(getLastMessageId()); if (Number.isFinite(v) && v >= 0) return v; } } catch (e) {}
      try {
        var win = (window.parent && window.parent !== window) ? window.parent : window;
        var sm = (win && win.ScarletMvu) || (typeof ScarletMvu !== 'undefined' ? ScarletMvu : null);
        if (sm && typeof sm.getCurrentMessageId === 'function') {
          v = Number(sm.getCurrentMessageId());
          if (Number.isFinite(v) && v >= 0) return v;
        }
      } catch (e) {}
      return (chat && chat.length > 0) ? (chat.length - 1) : -1;
    }
    function readChatStatHistory(maxTurns) {
      var limit = Math.max(2, Number(maxTurns || 24));
      var chat = getChatArray();
      var curMid = resolveCurrentMid(chat);
      var out = [];
      if (chat && chat.length) {
        var end = curMid >= 0 ? Math.min(curMid, chat.length - 1) : (chat.length - 1);
        for (var i = 0; i <= end; i++) {
          var m = chat[i];
          if (!m || m.is_user === true) continue;
          var sid = m.swipe_id != null ? m.swipe_id : 0;
          var v = (m.variables && (m.variables[sid] || m.variables[0])) || null;
          if (v && v.stat_data) out.push({ mid: i, stat: v.stat_data });
        }
        return out.length > limit ? out.slice(out.length - limit) : out;
      }
      if (curMid >= 0) {
        var lastKey = '';
        var start = Math.max(0, curMid - 20);
        for (var id = start; id <= curMid; id++) {
          var sd = null;
          try {
            if (typeof getVariables === 'function') {
              var mv = getVariables({ type: 'message', message_id: id });
              if (mv && mv.stat_data) sd = mv.stat_data;
            }
          } catch (e) {}
          if (!sd) {
            try {
              var mvu = (window.parent && window.parent !== window ? window.parent : window).Mvu || window.Mvu;
              if (mvu && typeof mvu.getMvuData === 'function') {
                var md = mvu.getMvuData({ type: 'message', message_id: id });
                if (md && md.stat_data) sd = md.stat_data;
              }
            } catch (e) {}
          }
          if (!sd) continue;
          var key = JSON.stringify([sd.时空舆情 && sd.时空舆情.当前时间, sd.个人档案 && sd.个人档案.笔杆体征 && sd.个人档案.笔杆体征.肉棒火候, sd.个人档案 && sd.个人档案.笔杆体征 && sd.个人档案.笔杆体征.火候经验, sd.当前协作 && sd.当前协作.蕴养结算, sd.当前协作 && sd.当前协作.临场配合度]);
          if (key === lastKey) continue;
          lastKey = key;
          out.push({ mid: id, stat: sd });
        }
        return out.length > limit ? out.slice(out.length - limit) : out;
      }
      return out;
    }
    function readPrevStatData() {
      var hist = readChatStatHistory(6);
      if (hist.length >= 2) return hist[hist.length - 2].stat;
      return null;
    }
    function isStartupMode() {
      return !!q('.app-header.startup-mode, .sidebar-nav.startup-mode');
    }
    function hideOriginalMainChildren() {
      var main = q('.main-content');
      if (!main) return;
      for (var i = 0; i < main.children.length; i++) {
        var ch = main.children[i];
        if (ch !== baRoot && ch.getAttribute('data-ba-hidden') !== '1') {
          ch.setAttribute('data-ba-hidden', '1');
          ch.style.display = 'none';
        }
      }
    }
    function closeBaView() {
      state.isOpen = false;
      if (baRoot) baRoot.classList.remove('ba-visible');
      var navBtn = q('.nav-body-archive');
      if (navBtn) navBtn.classList.remove('active');
      var main = q('.main-content');
      if (main) {
        for (var i = 0; i < main.children.length; i++) {
          var ch = main.children[i];
          if (ch !== baRoot && ch.getAttribute('data-ba-hidden') === '1') {
            ch.style.display = '';
            ch.removeAttribute('data-ba-hidden');
          }
        }
      }
    }
    function openBaView() {
      if (isStartupMode()) return;
      state.isOpen = true;
      var stat = readStatData();
      var collab = (stat && stat.当前协作) || {};
      if (!baInitialized) {
        state.tab = collab.进行中 ? 'live' : 'archive';
        state.lastLiveFlag = !!collab.进行中;
      }
      var navItems = qa('.sidebar-nav .nav-item');
      for (var i = 0; i < navItems.length; i++) navItems[i].classList.remove('active');
      var navBtn = q('.nav-body-archive');
      if (navBtn) navBtn.classList.add('active');
      hideOriginalMainChildren();
      if (baRoot) {
        baRoot.classList.add('ba-visible');
        ensureBaSkeleton();
        updateBaDynamicParts(true);
      }
    }
    function renderHeaderPill(stat) {
      var pill = q('.ba-header-pill');
      if (!pill) return;
      var pr = resolveProtagRpg(stat);
      var collab = (stat && stat.当前协作) || {};
      var isLive = !!collab.进行中;
      pill.classList.toggle('ba-pill-active', isLive);
      if (isLive && collab.对象 && collab.对象 !== '无') {
        var st = collab.当前阶段 || '通道内';
        var dp = Number(collab.进入深度cm || 0);
        var cp = collab.临场配合度 != null ? (' · 配合' + Math.round(Number(collab.临场配合度)) + '%') : '';
        setTextIfChanged(pill.querySelector('.ba-pill-num'), collab.对象 + ' · ' + st + (dp > 0 ? ' ' + dp + 'cm' : '') + cp);
        return;
      }
      setTextIfChanged(pill.querySelector('.ba-pill-num'), pr.len + '×' + pr.wid + ' · ' + pr.tag.text + ' · 精元 ' + pr.cur + '/' + pr.cap);
    }
    function drawRailSkeleton(railEl) {
      if (!railEl) return;
      var ns = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 ' + RAIL.viewW + ' 100');
      svg.setAttribute('preserveAspectRatio', 'none');

      var defs = document.createElementNS(ns, 'defs');
      var grad = document.createElementNS(ns, 'linearGradient');
      grad.id = 'baRailGrad';
      grad.setAttribute('x1', '0%');
      grad.setAttribute('y1', '0%');
      grad.setAttribute('x2', '100%');
      grad.setAttribute('y2', '0%');
      var s1 = document.createElementNS(ns, 'stop');
      s1.setAttribute('offset', '0%');
      s1.setAttribute('stop-color', '#d8a657');
      var s2 = document.createElementNS(ns, 'stop');
      s2.setAttribute('offset', '55%');
      s2.setAttribute('stop-color', '#ff4d6d');
      var s3 = document.createElementNS(ns, 'stop');
      s3.setAttribute('offset', '100%');
      s3.setAttribute('stop-color', '#ffd166');
      grad.appendChild(s1);
      grad.appendChild(s2);
      grad.appendChild(s3);
      defs.appendChild(grad);
      svg.appendChild(defs);

      var d = '';
      var steps = 90;
      for (var i = 0; i <= steps; i++) {
        var t = i / steps;
        var x = t * RAIL.viewW;
        var y = railY(t);
        d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(2) + ' ';
      }

      var track = document.createElementNS(ns, 'path');
      track.setAttribute('class', 'ba-rail-track');
      track.setAttribute('vector-effect', 'non-scaling-stroke');
      track.setAttribute('d', d);
      svg.appendChild(track);

      var fill = document.createElementNS(ns, 'path');
      fill.setAttribute('class', 'ba-rail-fill');
      fill.setAttribute('vector-effect', 'non-scaling-stroke');
      fill.setAttribute('d', d);
      fill.style.clipPath = 'inset(0 100% 0 0)';
      svg.appendChild(fill);

      var branchKeys = Object.keys(BRANCHES);
      for (var b = 0; b < branchKeys.length; b++) {
        var key = branchKeys[b];
        var br = BRANCHES[key];
        var fx = br.forkT * RAIL.viewW;
        var fy = railY(br.forkT);
        var c1x = fx + br.ctrl[0][0] * 3.2;
        var c1y = fy + br.ctrl[0][1];
        var c2x = fx + br.ctrl[1][0] * 3.2;
        var c2y = fy + br.ctrl[1][1];
        var tx = fx + br.tip[0] * 3.2;
        var ty = fy + br.tip[1];

        var bPath = document.createElementNS(ns, 'path');
        bPath.setAttribute('class', 'ba-rail-branch');
        bPath.setAttribute('data-branch', key);
        bPath.setAttribute('vector-effect', 'non-scaling-stroke');
        bPath.setAttribute('d', 'M' + fx.toFixed(1) + ',' + fy.toFixed(2) + ' C' + c1x.toFixed(1) + ',' + c1y.toFixed(2) + ' ' + c2x.toFixed(1) + ',' + c2y.toFixed(2) + ' ' + tx.toFixed(1) + ',' + ty.toFixed(2));
        svg.appendChild(bPath);

        var tipDot = document.createElementNS(ns, 'circle');
        tipDot.setAttribute('class', 'ba-rail-tip');
        tipDot.setAttribute('data-branch', key);
        tipDot.setAttribute('cx', tx.toFixed(1));
        tipDot.setAttribute('cy', ty.toFixed(2));
        tipDot.setAttribute('r', '4.2');
        svg.appendChild(tipDot);

        var lbl = document.createElement('span');
        lbl.className = 'ba-rail-branch-lbl';
        lbl.setAttribute('data-branch', key);
        lbl.textContent = br.label;
        var lblX = (tx / RAIL.viewW) * 100 + (br.labelSide === 'left' ? -4.5 : 0);
        var lblY = ty + (br.labelSide === 'below' ? 14 : -1);
        lbl.style.left = lblX.toFixed(2) + '%';
        lbl.style.top = lblY.toFixed(2) + '%';
        railEl.appendChild(lbl);
      }

      railEl.appendChild(svg);

      for (var j = 0; j < RAIL_STAGES.length; j++) {
        var nt = railT(j);
        var ny = railY(nt);
        var node = document.createElement('div');
        node.className = 'ba-rail-node';
        node.setAttribute('data-idx', String(j));
        node.style.left = (nt * 100).toFixed(2) + '%';
        node.style.top = ny.toFixed(2) + '%';
        var inner = '<span class="ba-rail-dot"></span><span class="ba-rail-node-lbl">' + RAIL_STAGES[j][1] + '</span>';
        if (j === CERVIX_IDX) inner = '<span class="ba-rail-ring"></span>' + inner;
        node.innerHTML = inner;
        railEl.appendChild(node);
      }

      var orb = document.createElement('span');
      orb.className = 'ba-rail-orb';
      orb.style.left = (railT(0) * 100).toFixed(2) + '%';
      orb.style.top = railY(railT(0)).toFixed(2) + '%';
      railEl.appendChild(orb);
    }
    function ensureBaSkeleton() {
      if (!baRoot || baInitialized) return;
      baInitialized = true;

      baRoot.innerHTML =
        '<div class="ba-page-hd">' +
          '<div><h2 class="ba-page-title"><i class="fa-solid fa-droplet"></i> 体征与宫档 · RPG 2.5 图鉴总览</h2><div class="ba-page-sub">肉棒火候 · 穴内榨力 · 自然官纹 · 温养倒膜 · 五阶功能装备</div></div>' +
          '<div class="ba-subtabs">' +
            '<button type="button" class="ba-subtab" data-tab="live"><span class="ba-live-dot"></span><span>当前协作</span></button>' +
            '<button type="button" class="ba-subtab" data-tab="archive"><i class="fa-solid fa-folder-open"></i><span>全员宫档</span></button>' +
          '</div>' +
        '</div>' +
        '<div class="ba-tab-pane" data-pane="live">' +
          '<div class="ba-live-hero">' +
            '<div class="ba-live-top">' +
              '<div class="ba-live-left">' +
                '<div class="ba-live-portrait-slot is-empty"></div>' +
                '<div class="ba-live-who">' +
                  '<div class="ba-live-name-row"><span class="ba-live-name">暂无进行中协作</span><span class="ba-pill ba-live-status">待命中</span><span class="ba-pill trait-unknown ba-live-trait">名器 · 待绑定对象</span><span class="ba-pill squirt ba-live-squirt" style="display:none"><i class="fa-solid fa-water"></i> 潮吹满溢</span></div>' +
                  '<div class="ba-page-sub ba-live-meta">进入写文、汇报、测尺或破宫取证后实时追踪进入深度、穹窿偏斜与开宫阶段</div>' +
                '</div>' +
              '</div>' +
              '<div class="ba-live-badges">' +
                '<span class="ba-chip ba-chip-window">宫口窗：闭合紧韧</span>' +
                '<span class="ba-chip ba-chip-afterglow">余韵态：常态</span>' +
                '<span class="ba-chip ba-chip-edge">寸止：女 0/4 · 男 0/4</span>' +
                '<span class="ba-chip ba-chip-lock">审计路径：正常经环</span>' +
                '<span class="ba-chip ba-chip-gene">遗传夹带：纯公务编码</span>' +
              '</div>' +
            '</div>' +
            '<div class="ba-coop-card"></div><div class="ba-live-stage-wrap">' +
              '<div class="ba-live-womb-slot"></div>' +
              '<div class="ba-live-readout">' +
                '<div class="ba-live-stage-main"><b>0 / 18 cm</b> · 还没进去</div>' +
                '<div class="ba-live-chips ba-live-metrics"></div>' +
              '</div>' +
            '</div>' +
            '<div class="ba-rail-wrap"><div class="ba-rail"></div></div>' +
          '</div>' +
          '<div class="ba-gauges-grid">' +
            '<div class="ba-gauge-card">' +
              '<div class="ba-gauge-hd"><span><i class="fa-solid fa-pen-nib" style="color:#7aa2f7"></i> 主角构思蓄积与续航</span><span class="ba-gauge-val ba-male-val">0% · 高潮 0 次</span></div>' +
              '<div class="ba-gauge-track"><div class="ba-gauge-fill male" style="width:0%"></div><span class="ba-gauge-tick"></span></div>' +
              '<div class="ba-page-sub ba-male-note">18 × 4.8 cm · 极浓海量·可双夹带·不疲连发</div>' +
            '</div>' +
            '<div class="ba-gauge-card">' +
              '<div class="ba-gauge-hd"><span><i class="fa-solid fa-fire" style="color:#ff4d6d"></i> 协作者高潮与润色刺激</span><span class="ba-gauge-val ba-female-val">0% · 高潮 0 次</span></div>' +
              '<div class="ba-gauge-track"><div class="ba-gauge-fill female" style="width:0%"></div><span class="ba-gauge-tick"></span></div>' +
              '<div class="ba-page-sub ba-female-note">超过 40% 门槛激发子宫裹吸并提升润色；高潮后 15秒–2分钟开启宫口微张黄金窗</div>' +
            '</div>' +
          '</div>' +
          '<div class="ba-live-target-box"></div>' +
        '</div>' +
        '<div class="ba-tab-pane" data-pane="archive">' +
          '<div class="ba-kpi-grid">' +
            '<div class="ba-kpi ba-kpi-gold"><div class="ba-kpi-label"><i class="fa-solid fa-ruler-horizontal"></i> 主角圣笔规格</div><div class="ba-kpi-val ba-val-size">15.5 × 4.2 cm</div><div class="ba-kpi-note ba-val-lv-note">Lv.32（科员·越阶正科）</div></div>' +
            '<div class="ba-kpi"><div class="ba-kpi-label"><i class="fa-solid fa-droplet"></i> 日内精元槽</div><div class="ba-kpi-val" style="font-size:13px"><span class="ba-val-stamina">4/4</span></div><div class="ba-kpi-note">每跨大阶上限+1｜空槽降档×0.70</div></div>' +
            '<div class="ba-kpi"><div class="ba-kpi-label"><i class="fa-solid fa-shield-heart"></i> 温养倒膜</div><div class="ba-kpi-val" style="font-size:12px"><span class="ba-val-mold">医用透明柔硅倒膜</span></div><div class="ba-kpi-note ba-val-mold-note">无需锁套·裸戴自稳</div></div>' +
            '<div class="ba-kpi"><div class="ba-kpi-label"><i class="fa-solid fa-folder-open"></i> 已收录女性宫档</div><div class="ba-kpi-val ba-val-count">0</div><div class="ba-kpi-note ba-note-split">已探名器 0 · 已育/孕中/产后 0</div></div>' +
          '</div>' +
          '<div class="ba-tip-strip"><b>RPG 2.5 法则：</b>① 剪刀差成稿+跨阶封顶（最高裸级+20/多P+25，封顶100）；② 仅后庭肛塞与敏感体饰按品阶计加成；③ 倒膜倍率纯由原模女官阶位品阶决定（×1.05~×1.32）；④ 单轨好感度+四态孕期，全变量支持三重持久化编辑。</div>' +
          '<div class="ba-filter-bar">' +
            '<div class="ba-filter-group">' +
              '<button type="button" class="ba-filter-btn active" data-filter="all">全部女性宫档</button>' +
              '<button type="button" class="ba-filter-btn" data-filter="opened">已开宫/熟口</button>' +
              '<button type="button" class="ba-filter-btn" data-filter="trait">名器已探明</button>' +
              '<button type="button" class="ba-filter-btn" data-filter="preg">已育/孕中/产后</button>' +
            '</div>' +
            '<span class="ba-page-sub">点击或直接拖图至立绘框换图（男性体征见个人/人物档案）</span>' +
          '</div>' +
          '<div class="ba-card-grid"></div>' +
        '</div>';

      drawRailSkeleton(baRoot.querySelector('.ba-rail'));

      var tabBtns = baRoot.querySelectorAll('.ba-subtab');
      for (var t = 0; t < tabBtns.length; t++) {
        tabBtns[t].onclick = function (e) {
          state.tab = e.currentTarget.getAttribute('data-tab') || 'archive';
          updateBaDynamicParts(true);
        };
      }

      var btns = baRoot.querySelectorAll('.ba-filter-btn');
      for (var i = 0; i < btns.length; i++) {
        btns[i].onclick = function (e) {
          var f = e.currentTarget.getAttribute('data-filter') || 'all';
          state.filter = f;
          for (var j = 0; j < btns.length; j++) {
            btns[j].classList.toggle('active', btns[j].getAttribute('data-filter') === f);
          }
          updateBaDynamicParts(true);
        };
      }
      baRoot.addEventListener('click', function (ev) {
        var editBtn = ev.target && ev.target.closest ? ev.target.closest('[data-portrait-action="edit"]') : null;
        var box = ev.target && ev.target.closest ? ev.target.closest('[data-portrait-npc]') : null;
        if (box) {
          ev.preventDefault();
          ev.stopPropagation();
          var targetNm = box.getAttribute('data-portrait-npc');
          var mode = box.getAttribute('data-portrait-mode') || 'portrait';
          if (!targetNm) return;
          if (!editBtn && mode === 'portrait') {
            var pMap = loadPortraits();
            if (pMap[targetNm] && pMap[targetNm].src) {
              openPortraitViewer(targetNm, box.getAttribute('data-portrait-meta') || '');
              return;
            }
          }
          openPortraitModal(targetNm, '', mode);
        }
      });
      baRoot.addEventListener('dragover', function (ev) {
        var box = ev.target && ev.target.closest ? ev.target.closest('[data-portrait-npc]') : null;
        if (!box) return;
        ev.preventDefault();
        ev.stopPropagation();
        if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'copy';
        box.classList.add('is-dragover');
      });
      baRoot.addEventListener('dragleave', function (ev) {
        var box = ev.target && ev.target.closest ? ev.target.closest('[data-portrait-npc]') : null;
        if (!box) return;
        if (ev.relatedTarget && box.contains(ev.relatedTarget)) return;
        box.classList.remove('is-dragover');
      });
      baRoot.addEventListener('drop', function (ev) {
        var box = ev.target && ev.target.closest ? ev.target.closest('[data-portrait-npc]') : null;
        if (!box) return;
        ev.preventDefault();
        ev.stopPropagation();
        box.classList.remove('is-dragover');
        var targetNm = box.getAttribute('data-portrait-npc');
        var mode = box.getAttribute('data-portrait-mode') || 'portrait';
        if (!targetNm) return;
        extractDroppedImage(ev.dataTransfer, function (imgSrc) {
          if (imgSrc) openPortraitModal(targetNm, imgSrc, mode);
        }, true);
      });
    }
    function getPortraitStorage() {
      try { if (window.parent && window.parent !== window && window.parent.localStorage) return window.parent.localStorage; } catch (e) {}
      try { return window.localStorage; } catch (e) {}
      return null;
    }
    function loadPortraits() {
      try {
        var st = getPortraitStorage();
        var raw = st ? st.getItem(PORTRAIT_KEY) : '';
        var obj = raw ? JSON.parse(raw) : {};
        return obj && typeof obj === 'object' ? obj : {};
      } catch (e) { return {}; }
    }
    function savePortraits(map) {
      try {
        var st = getPortraitStorage();
        if (st) st.setItem(PORTRAIT_KEY, JSON.stringify(map || {}));
        portraitVer += 1;
        return true;
      } catch (e) {
        try { if (typeof toastr !== 'undefined') toastr.error('立绘存储空间不足，请改用图片链接或清理部分立绘'); } catch (_) {}
        return false;
      }
    }
    function getSharedAvatarStorage() {
      try { if (window.localStorage) return window.localStorage; } catch (e) {}
      try { if (window.parent && window.parent !== window && window.parent.localStorage) return window.parent.localStorage; } catch (e) {}
      return null;
    }
    function loadSharedAvatars() {
      var out = {};
      try {
        if (window.parent && window.parent !== window && window.parent.localStorage) {
          var pRaw = window.parent.localStorage.getItem(SHARED_AVATAR_KEY);
          var pObj = pRaw ? JSON.parse(pRaw) : null;
          if (pObj && typeof pObj === 'object') {
            for (var pk in pObj) {
              if (Object.prototype.hasOwnProperty.call(pObj, pk) && pObj[pk]) out[pk] = pObj[pk];
            }
          }
        }
      } catch (_pe) {}
      try {
        var st = getSharedAvatarStorage();
        var raw = st ? st.getItem(SHARED_AVATAR_KEY) : '';
        var obj = raw ? JSON.parse(raw) : null;
        if (obj && typeof obj === 'object') {
          for (var lk in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, lk) && obj[lk]) out[lk] = obj[lk];
          }
        }
      } catch (e) {}
      return out;
    }
    function getSharedAvatar(nm) {
      if (!nm) return '';
      var map = loadSharedAvatars();
      var v = map[nm];
      if (!v) return '';
      return typeof v === 'string' ? v : (v && v.src ? String(v.src) : '');
    }
    function saveSharedAvatar(nm, dataUrl) {
      if (!nm) return false;
      try {
        var map = loadSharedAvatars();
        if (dataUrl) map[nm] = String(dataUrl); else delete map[nm];
        var serialized = JSON.stringify(map);
        var st = getSharedAvatarStorage();
        if (st) st.setItem(SHARED_AVATAR_KEY, serialized);
        try {
          if (window.parent && window.parent !== window && window.parent.localStorage && window.parent.localStorage !== st) {
            window.parent.localStorage.setItem(SHARED_AVATAR_KEY, serialized);
          }
        } catch (_pe) {}
        portraitVer += 1;
        return true;
      } catch (e) {
        try { if (typeof toastr !== 'undefined') toastr.error('头像存储空间不足，请清理部分头像缓存'); } catch (_) {}
        return false;
      }
    }
    function autoCropPortraitToAvatar(srcEl, w, h, fallbackSrc) {
      var iw = Math.max(0, Number(w || 0));
      var ih = Math.max(0, Number(h || 0));
      if (!srcEl || !(iw > 0) || !(ih > 0)) {
        return { dataUrl: fallbackSrc || '', avatarCrop: { fromPortrait: true, cx: 0.5, cy: 0.35, scale: 1 } };
      }
      var side = Math.min(iw, ih);
      var asx, asy;
      if (ih > iw) {
        asx = 0;
        asy = Math.round(Math.min(ih - side, ih * 0.04));
      } else {
        asx = Math.round((iw - side) / 2);
        asy = 0;
      }
      var meta = {
        fromPortrait: true,
        cx: Number(((asx + side / 2) / iw).toFixed(4)),
        cy: Number(((asy + side / 2) / ih).toFixed(4)),
        scale: 1
      };
      try {
        var acv = document.createElement('canvas');
        acv.width = 360;
        acv.height = 360;
        acv.getContext('2d').drawImage(srcEl, asx, asy, side, side, 0, 0, 360, 360);
        return { dataUrl: acv.toDataURL('image/jpeg', 0.85), avatarCrop: meta };
      } catch (_acErr) {
        return { dataUrl: fallbackSrc || '', avatarCrop: meta };
      }
    }
    var avatarBackfillDone = false;
    function autoSyncMissingAvatarsFromPortraits() {
      if (avatarBackfillDone) return;
      avatarBackfillDone = true;
      var pMap = loadPortraits();
      var names = Object.keys(pMap || {});
      var pending = [];
      for (var i = 0; i < names.length; i++) {
        var nm = names[i];
        var item = pMap[nm];
        if (!item || !item.src) continue;
        if (item.avatarCrop && item.avatarCrop.fromPortrait === false) continue;
        if (getSharedAvatar(nm)) continue;
        pending.push({ nm: nm, src: item.src });
      }
      if (!pending.length) return;
      pending.forEach(function (entry) {
        var triedNoCors = false;
        function begin(useCors) {
          var img = new Image();
          if (useCors && /^https?:/i.test(entry.src)) img.crossOrigin = 'anonymous';
          img.onload = function () {
            var nw = img.naturalWidth || img.width || 0;
            var nh = img.naturalHeight || img.height || 0;
            var res = autoCropPortraitToAvatar(img, nw, nh, entry.src);
            if (res && res.dataUrl && saveSharedAvatar(entry.nm, res.dataUrl)) {
              var curMap = loadPortraits();
              if (curMap[entry.nm] && !curMap[entry.nm].avatarCrop) {
                curMap[entry.nm].avatarCrop = res.avatarCrop;
                savePortraits(curMap);
              }
              syncVueAvatars(readStatData());
              if (state.isOpen && baRoot && baInitialized) updateBaDynamicParts(true);
            }
          };
          img.onerror = function () {
            if (useCors && !triedNoCors && /^https?:/i.test(entry.src)) {
              triedNoCors = true;
              begin(false);
            }
          };
          img.src = entry.src;
        }
        begin(true);
      });
    }
    function applyAvatarOverlay(hostEl, src) {
      if (!hostEl) return;
      if (hostEl.classList && !hostEl.classList.contains('ba-av-host')) hostEl.classList.add('ba-av-host');
      var img = null;
      var ch = hostEl.children || [];
      for (var i = 0; i < ch.length; i++) {
        if (ch[i] && ch[i].classList && ch[i].classList.contains('ba-synced-av-img')) { img = ch[i]; break; }
      }
      if (src) {
        if (!img) {
          img = document.createElement('img');
          img.className = 'ba-synced-av-img';
          img.alt = '';
          hostEl.appendChild(img);
        }
        if (img.getAttribute('src') !== src) img.setAttribute('src', src);
      } else if (img && img.parentNode) {
        img.parentNode.removeChild(img);
      }
    }
    function syncVueAvatars(stat) {
      var avMap = loadSharedAvatars();
      var npcs = (stat && stat.人物库 && typeof stat.人物库 === 'object') ? stat.人物库 : {};
      var cardAvs = qa('.card-avatar');
      if (cardAvs && cardAvs.length) {
        for (var i = 0; i < cardAvs.length; i++) {
          var avEl = cardAvs[i];
          var card = avEl.parentElement;
          var nmEl = null;
          for (var up = 0; up < 3 && card; up++) {
            nmEl = card.querySelector ? card.querySelector('.card-name') : null;
            if (nmEl) break;
            card = card.parentElement;
          }
          var nm = nmEl ? String(nmEl.textContent || '').trim() : '';
          var src = nm ? (avMap[nm] || '') : '';
          var srcStr = typeof src === 'string' ? src : (src && src.src ? String(src.src) : '');
          applyAvatarOverlay(avEl, srcStr);
        }
      }
      var hdr = q('.drawer-container .drawer-header');
      var hdrAv = hdr && hdr.querySelector ? hdr.querySelector('.header-avatar') : null;
      if (hdr && hdrAv) {
        var hTxt = hdr.textContent || '';
        var matched = '';
        var keys = Object.keys(npcs);
        for (var j = 0; j < keys.length; j++) {
          var k = keys[j];
          if (k && k !== '无' && hTxt.indexOf(k) >= 0 && k.length > matched.length) matched = k;
        }
        var dSrc = matched ? (avMap[matched] || '') : '';
        var dSrcStr = typeof dSrc === 'string' ? dSrc : (dSrc && dSrc.src ? String(dSrc.src) : '');
        applyAvatarOverlay(hdrAv, dSrcStr);
        hdrAv.setAttribute('data-ba-av-npc', matched || '');
        if (!hdrAv.getAttribute('data-ba-av-bound')) {
          hdrAv.setAttribute('data-ba-av-bound', '1');
          hdrAv.addEventListener('click', function (ev) {
            var targetNpc = hdrAv.getAttribute('data-ba-av-npc') || '';
            if (!targetNpc) return;
            ev.preventDefault();
            ev.stopPropagation();
            openPortraitModal(targetNpc, '', 'avatar');
          }, true);
        }
      }
    }
    function buildLiveAvatarHtml(nm) {
      var src = getSharedAvatar(nm);
      var initial = nm ? String(nm).slice(0, 1) : '宫';
      if (src) {
        return '<img src="' + esc(src) + '" alt="' + esc(nm) + '"><div class="ba-avatar-hover"><i class="fa-solid fa-camera"></i><span>换头像</span></div>';
      }
      return '<div class="ba-portrait-empty"><div class="ba-portrait-glyph">' + esc(initial) + '</div><div class="ba-portrait-hint">' + (nm ? '拖入/设头像' : '待绑定') + '</div></div>' +
        (nm ? '<div class="ba-avatar-hover"><i class="fa-solid fa-camera"></i><span>设头像</span></div>' : '');
    }
    function posToCss(pos) {
      if (pos && /^\d+% \d+%$/.test(String(pos))) return String(pos);
      return pos === 'center' ? '50% 50%' : (pos === 'bottom' ? '50% 82%' : '50% 18%');
    }
    function readRawImageFile(file, cb) {
      if (!file || (file.type && file.type.indexOf('image/') !== 0)) return;
      var rd = new FileReader();
      rd.onload = function (ev) {
        var res = ev.target && ev.target.result;
        if (res) cb(res);
      };
      rd.readAsDataURL(file);
    }
    function compressImageFile(file, cb) {
      if (!file || !file.type || file.type.indexOf('image/') !== 0) return;
      var rd = new FileReader();
      rd.onload = function (ev) {
        var img = new Image();
        img.onload = function () {
          var maxW = 540, maxH = 720;
          var r = Math.min(1, maxW / (img.width || 1), maxH / (img.height || 1));
          var w = Math.max(1, Math.round(img.width * r));
          var h = Math.max(1, Math.round(img.height * r));
          var cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          cb(cv.toDataURL('image/jpeg', 0.84));
        };
        img.src = ev.target && ev.target.result;
      };
      rd.readAsDataURL(file);
    }
    function extractDroppedImage(dt, cb, rawMode) {
      if (!dt) return;
      var files = dt.files;
      if (files && files.length) {
        for (var i = 0; i < files.length; i++) {
          if (files[i] && (!files[i].type || files[i].type.indexOf('image/') === 0)) {
            if (rawMode) readRawImageFile(files[i], cb); else compressImageFile(files[i], cb);
            return;
          }
        }
      }
      var uri = '';
      try { uri = dt.getData('text/uri-list') || dt.getData('text/plain') || ''; } catch (_e) {}
      uri = String(uri || '').split(/\r?\n/)[0].trim();
      if (/^(https?:\/\/|data:image\/)/i.test(uri)) cb(uri);
    }
    function buildPortraitBoxHtml(nm, meta, compact) {
      var map = loadPortraits();
      var item = nm ? map[nm] : null;
      var src = item && item.src ? String(item.src) : '';
      var pos = item && item.pos ? item.pos : 'top';
      var ratio = item && item.ratio ? String(item.ratio) : '3:4';
      var ratioCls = ratio === '2:3' ? ' r-2-3' : (ratio === '9:16' ? ' r-9-16' : (ratio === '1:1' ? ' r-1-1' : (ratio === '4:3' ? ' r-4-3' : '')));
      var zoom = Number(item && item.zoom || 1);
      var posCss = posToCss(pos);
      var imgStyle = 'object-position:' + posCss + (zoom > 1.01 ? ';transform:scale(' + zoom + ');transform-origin:' + posCss : '');
      var initial = nm ? String(nm).slice(0, 1) : '宫';
      var btnHtml = nm ? '<button type="button" class="ba-portrait-edit-btn" data-portrait-npc="' + esc(nm) + '" data-portrait-action="edit" title="更换或裁剪立绘"><i class="fa-solid fa-image"></i>' + (compact ? '' : ' 换立绘') + '</button>' : '';
      var inner = src
        ? '<img src="' + esc(src) + '" alt="' + esc(nm) + '" style="' + imgStyle + '">'
        : '<div class="ba-portrait-empty"><div class="ba-portrait-glyph">' + esc(initial) + '</div><div class="ba-portrait-hint">' + (nm ? (compact ? '拖入/设立绘' : '点击或拖入立绘') : '待绑定') + '</div></div>';
      if (compact) return inner + btnHtml;
      return '<div class="ba-card-portrait' + ratioCls + (src ? '' : ' is-empty') + '" data-portrait-npc="' + esc(nm) + '" data-portrait-meta="' + esc(meta || '') + '">' + inner + btnHtml + '</div>';
    }
    var CROP_RATIOS = {
      '3:4': { r: 0.75, label: '3:4 立绘', outW: 600, outH: 800 },
      '2:3': { r: 2 / 3, label: '2:3 修长', outW: 534, outH: 800 },
      '9:16': { r: 9 / 16, label: '9:16 全身', outW: 450, outH: 800 },
      '1:1': { r: 1, label: '1:1 方形', outW: 680, outH: 680 },
      '4:3': { r: 4 / 3, label: '4:3 宽幅', outW: 800, outH: 600 }
    };
    function openPortraitViewer(nm, meta) {
      var map = loadPortraits();
      var item = nm ? map[nm] : null;
      if (!item || !item.src) { openPortraitModal(nm, '', 'portrait'); return; }
      var oldV = document.querySelector('.ba-portrait-viewer');
      if (oldV) oldV.remove();
      var oldM = document.querySelector('.ba-portrait-modal');
      if (oldM) {
        var oldClose = oldM.querySelector('.ba-pm-close');
        if (oldClose) oldClose.click(); else oldM.remove();
      }
      var vw = document.createElement('div');
      vw.className = 'ba-portrait-viewer';
      vw.innerHTML =
        '<div class="ba-pv-box">' +
          '<div class="ba-pv-bar">' +
            '<div class="ba-pv-title"><span class="ba-pv-name">' + esc(nm) + '</span>' + (meta ? '<span class="ba-pv-meta">' + esc(meta) + '</span>' : '') + '</div>' +
            '<div class="ba-pv-actions">' +
              '<button type="button" class="ba-pm-btn ba-pv-avatar"><i class="fa-solid fa-circle-user"></i> 调整头像</button>' +
              '<button type="button" class="ba-pm-btn gold ba-pv-edit"><i class="fa-solid fa-crop"></i> 换图/裁剪</button>' +
              '<button type="button" class="ba-pm-close ba-pv-close" title="关闭">✕</button>' +
            '</div>' +
          '</div>' +
          '<img class="ba-pv-img" src="' + esc(item.src) + '" alt="' + esc(nm) + '" title="点击关闭大图">' +
        '</div>';
      document.body.appendChild(vw);
      function onKey(ev) {
        if (ev.key === 'Escape') closeViewer();
      }
      function closeViewer() {
        document.removeEventListener('keydown', onKey);
        vw.remove();
      }
      document.addEventListener('keydown', onKey);
      vw.onclick = function (e) {
        e.stopPropagation();
        if (e.target === vw || (e.target && e.target.classList && e.target.classList.contains('ba-pv-img'))) closeViewer();
      };
      vw.querySelector('.ba-pv-close').onclick = closeViewer;
      vw.querySelector('.ba-pv-avatar').onclick = function (e) {
        e.stopPropagation();
        closeViewer();
        openPortraitModal(nm, '', 'avatar');
      };
      vw.querySelector('.ba-pv-edit').onclick = function (e) {
        e.stopPropagation();
        closeViewer();
        openPortraitModal(nm, '', 'portrait');
      };
      vw.addEventListener('dragover', function (e) {
        e.preventDefault(); e.stopPropagation();
        if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
      });
      vw.addEventListener('drop', function (e) {
        e.preventDefault(); e.stopPropagation();
        extractDroppedImage(e.dataTransfer, function (imgSrc) {
          if (imgSrc) { closeViewer(); openPortraitModal(nm, imgSrc, 'portrait'); }
        }, true);
      });
    }
    function openPortraitModal(nm, initialSrc, mode) {
      var isAvatar = mode === 'avatar';
      var old = document.querySelector('.ba-portrait-modal');
      if (old) {
        var oldClose = old.querySelector('.ba-pm-close');
        if (oldClose) oldClose.click(); else old.remove();
      }
      var map = loadPortraits();
      var pItem = map[nm] || null;
      var curAv = isAvatar ? getSharedAvatar(nm) : '';
      var canUsePortrait = !!(pItem && pItem.src);
      var usePortraitInit = isAvatar && !initialSrc && canUsePortrait && (!curAv || !pItem.avatarCrop || pItem.avatarCrop.fromPortrait !== false);
      var usingPortraitSrc = usePortraitInit;
      var cur = isAvatar ? { src: (usePortraitInit ? pItem.src : curAv), pos: 'center', ratio: '1:1' } : (pItem || { src: '', pos: 'top' });
      var workingSrc = initialSrc || cur.src || '';
      var cropRatio = isAvatar ? '1:1' : ((cur.ratio && CROP_RATIOS[cur.ratio]) ? cur.ratio : '3:4');
      var zoom = 1, ox = 0, oy = 0, natW = 0, natH = 0, loadedImg = null;
      var dirtyCrop = !!(initialSrc || usePortraitInit);

      var ratioBtnsHtml = '';
      var rKeys = ['3:4', '2:3', '9:16', '1:1', '4:3'];
      for (var ri = 0; ri < rKeys.length; ri++) {
        var rk = rKeys[ri];
        ratioBtnsHtml += '<button type="button" class="ba-pm-btn ba-crop-ratio' + (rk === cropRatio ? ' active' : '') + '" data-ratio="' + rk + '">' + CROP_RATIOS[rk].label + '</button>';
      }
      var ratioRowHtml = isAvatar
        ? '<div class="ba-pm-row"><span style="color:var(--color-text-muted);font-size:11.5px">裁剪窗口:</span><span class="ba-pill trait" style="font-size:11px">1:1 圆形头像 · 与人物/个人档案共用</span></div>'
        : '<div class="ba-pm-row"><span style="color:var(--color-text-muted);font-size:11.5px">裁剪窗口:</span>' + ratioBtnsHtml + '</div>';

      var modal = document.createElement('div');
      modal.className = 'ba-portrait-modal';
      modal.innerHTML =
        '<div class="ba-pm-box">' +
          '<div class="ba-pm-hd"><span><i class="fa-solid fa-crop"></i> ' + (isAvatar ? ('圆形头像裁剪（与档案共用） · ' + esc(nm)) : ('立绘裁剪与设置 · ' + esc(nm))) + '</span><button type="button" class="ba-pm-close" title="关闭">✕</button></div>' +
          '<div class="ba-crop-stage' + (workingSrc ? '' : ' is-empty') + '">' +
            '<img class="ba-crop-img" style="display:none" alt="">' +
            '<div class="ba-crop-frame' + (isAvatar ? ' is-circle' : '') + '" style="display:none"></div>' +
            '<div class="ba-portrait-empty ba-crop-empty"><div class="ba-portrait-glyph">' + esc(nm.slice(0, 1)) + '</div><div class="ba-portrait-hint">点击上传、直接拖入图片，或 Ctrl+V 粘贴截图</div></div>' +
          '</div>' +
          '<div class="ba-crop-tools">' +
            '<div class="ba-crop-zoom-row"><span>缩放(滚轮)</span><button type="button" class="ba-pm-btn ba-crop-zout">-</button><input type="range" class="ba-crop-zoom" min="100" max="400" step="1" value="100"><button type="button" class="ba-pm-btn ba-crop-zin">+</button><span class="ba-crop-zoom-val">100%</span></div>' +
            ratioRowHtml +
            '<div class="ba-pm-row"><span style="color:var(--color-text-muted);font-size:11.5px">快速定位:</span><button type="button" class="ba-pm-btn ba-crop-align" data-align="top">居上(护脸)</button><button type="button" class="ba-pm-btn ba-crop-align" data-align="center">居中</button><button type="button" class="ba-pm-btn ba-crop-align" data-align="bottom">居下</button><button type="button" class="ba-pm-btn ba-crop-align" data-align="reset">重置视图</button>' + (isAvatar && canUsePortrait ? '<button type="button" class="ba-pm-btn gold ba-crop-from-portrait"><i class="fa-solid fa-image"></i> 从立绘重裁</button>' : '') + '</div>' +
          '</div>' +
          '<div class="ba-pm-row">' +
            '<label class="ba-pm-btn gold" style="cursor:pointer"><i class="fa-solid fa-upload"></i> 本地上传<input type="file" accept="image/*" style="display:none" class="ba-pm-file"></label>' +
            '<input type="text" class="ba-pm-input ba-pm-url" placeholder="或粘贴 https:// 图片直链" value="' + (/^https?:/i.test(workingSrc) ? esc(workingSrc) : '') + '">' +
            '<button type="button" class="ba-pm-btn ba-pm-apply">载入外链</button>' +
          '</div>' +
          '<div class="ba-pm-foot">' +
            '<div style="display:flex;align-items:center;gap:8px"><button type="button" class="ba-pm-btn ba-pm-reset">' + (isAvatar ? '清除头像' : '清除立绘') + '</button><span class="ba-pm-drop-tip">拖动画面调整取景 · 滚轮缩放</span></div>' +
            '<div style="display:flex;align-items:center;gap:6px"><button type="button" class="ba-pm-btn ba-pm-cancel">取消</button><button type="button" class="ba-pm-btn gold ba-pm-confirm"><i class="fa-solid fa-crop"></i> 确认裁剪</button></div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modal);

      var stageEl = modal.querySelector('.ba-crop-stage');
      var cropImg = modal.querySelector('.ba-crop-img');
      var cropFrame = modal.querySelector('.ba-crop-frame');
      var cropEmpty = modal.querySelector('.ba-crop-empty');
      var zoomSlider = modal.querySelector('.ba-crop-zoom');
      var zoomValEl = modal.querySelector('.ba-crop-zoom-val');

      function getMetrics() {
        var cfg = CROP_RATIOS[cropRatio] || CROP_RATIOS['3:4'];
        var stageW = stageEl.clientWidth || 380;
        var stageH = stageEl.clientHeight || 286;
        var pad = 16;
        var fh = Math.min(stageH - pad * 2, (stageW - pad * 2) / cfg.r);
        var fw = fh * cfg.r;
        var fx0 = (stageW - fw) / 2;
        var fy0 = (stageH - fh) / 2;
        var baseScale = (natW > 0 && natH > 0) ? Math.max(fw / natW, fh / natH) : 1;
        var effScale = baseScale * zoom;
        var dispW = natW * effScale;
        var dispH = natH * effScale;
        return { cfg: cfg, stageW: stageW, stageH: stageH, fw: fw, fh: fh, fx0: fx0, fy0: fy0, baseScale: baseScale, effScale: effScale, dispW: dispW, dispH: dispH };
      }

      function clampAndDraw() {
        var rBtns = modal.querySelectorAll('.ba-crop-ratio');
        for (var i = 0; i < rBtns.length; i++) rBtns[i].classList.toggle('active', rBtns[i].getAttribute('data-ratio') === cropRatio);
        zoomSlider.value = String(Math.round(zoom * 100));
        zoomValEl.textContent = Math.round(zoom * 100) + '%';
        if (!loadedImg || natW <= 0 || natH <= 0) return;
        var m = getMetrics();
        cropFrame.style.left = m.fx0.toFixed(1) + 'px';
        cropFrame.style.top = m.fy0.toFixed(1) + 'px';
        cropFrame.style.width = m.fw.toFixed(1) + 'px';
        cropFrame.style.height = m.fh.toFixed(1) + 'px';
        var maxOX = Math.max(0, (m.dispW - m.fw) / 2);
        var maxOY = Math.max(0, (m.dispH - m.fh) / 2);
        if (ox > maxOX) ox = maxOX;
        if (ox < -maxOX) ox = -maxOX;
        if (oy > maxOY) oy = maxOY;
        if (oy < -maxOY) oy = -maxOY;
        var imgLeft = (m.stageW - m.dispW) / 2 + ox;
        var imgTop = (m.stageH - m.dispH) / 2 + oy;
        cropImg.style.width = natW + 'px';
        cropImg.style.height = natH + 'px';
        cropImg.style.transform = 'translate(' + imgLeft.toFixed(1) + 'px,' + imgTop.toFixed(1) + 'px) scale(' + m.effScale.toFixed(5) + ')';
      }

      function setZoom(nextZoom) {
        var nz = Math.max(1, Math.min(4, Number(nextZoom) || 1));
        if (zoom > 0) {
          var factor = nz / zoom;
          ox *= factor;
          oy *= factor;
        }
        zoom = nz;
        dirtyCrop = true;
        clampAndDraw();
      }

      function alignPreset(preset) {
        if (!loadedImg) return;
        if (preset === 'reset') { zoom = 1; ox = 0; oy = 0; dirtyCrop = true; clampAndDraw(); return; }
        var m = getMetrics();
        var maxOY = Math.max(0, (m.dispH - m.fh) / 2);
        ox = 0;
        if (preset === 'top') oy = maxOY;
        else if (preset === 'bottom') oy = -maxOY;
        else oy = 0;
        dirtyCrop = true;
        clampAndDraw();
      }

      function loadStageImage(src, defaultTop, savedCrop) {
        workingSrc = src || '';
        if (!workingSrc) {
          loadedImg = null; natW = 0; natH = 0;
          cropImg.style.display = 'none';
          cropFrame.style.display = 'none';
          cropEmpty.style.display = '';
          stageEl.classList.add('is-empty');
          return;
        }
        stageEl.classList.remove('is-empty');
        var triedNoCors = false;
        function beginLoad(useCors) {
          var img = new Image();
          if (useCors && /^https?:/i.test(workingSrc)) img.crossOrigin = 'anonymous';
          img.onload = function () {
            loadedImg = img;
            natW = img.naturalWidth || img.width || 0;
            natH = img.naturalHeight || img.height || 0;
            cropImg.src = workingSrc;
            cropImg.style.display = 'block';
            cropFrame.style.display = 'block';
            cropEmpty.style.display = 'none';
            zoom = 1; ox = 0; oy = 0;
            if (isAvatar && savedCrop && savedCrop.fromPortrait && savedCrop.cx != null && savedCrop.cy != null) {
              zoom = Math.max(1, Math.min(4, Number(savedCrop.scale || 1)));
              var sm = getMetrics();
              ox = sm.dispW * (0.5 - Number(savedCrop.cx));
              oy = sm.dispH * (0.5 - Number(savedCrop.cy));
            } else {
              var m = getMetrics();
              if (defaultTop) oy = Math.max(0, (m.dispH - m.fh) / 2);
            }
            clampAndDraw();
          };
          img.onerror = function () {
            if (useCors && !triedNoCors && /^https?:/i.test(workingSrc)) {
              triedNoCors = true;
              beginLoad(false);
            } else {
              try { if (typeof toastr !== 'undefined') toastr.warning('图片加载失败，请检查链接或更换本地图片'); } catch (_) {}
            }
          };
          img.src = workingSrc;
        }
        beginLoad(true);
      }

      function confirmCrop() {
        if (isAvatar) {
          if (!workingSrc) {
            if (saveSharedAvatar(nm, '')) {
              var clrMap = loadPortraits();
              if (clrMap[nm]) { clrMap[nm].avatarCrop = { fromPortrait: false }; savePortraits(clrMap); }
              syncVueAvatars(readStatData());
              updateBaDynamicParts(true);
              closeModal();
            }
            return;
          }
          var outAvatar = workingSrc;
          var newAvCrop = { fromPortrait: false };
          if (loadedImg && natW > 0 && natH > 0 && dirtyCrop) {
            var am = getMetrics();
            var aLeft = (am.stageW - am.dispW) / 2 + ox;
            var aTop = (am.stageH - am.dispH) / 2 + oy;
            var asx = Math.max(0, Math.min(natW - 1, (am.fx0 - aLeft) / am.effScale));
            var asy = Math.max(0, Math.min(natH - 1, (am.fy0 - aTop) / am.effScale));
            var asw = Math.max(1, Math.min(natW - asx, am.fw / am.effScale));
            var ash = Math.max(1, Math.min(natH - asy, am.fh / am.effScale));
            if (usingPortraitSrc) {
              newAvCrop = {
                fromPortrait: true,
                cx: Number(((asx + asw / 2) / natW).toFixed(4)),
                cy: Number(((asy + ash / 2) / natH).toFixed(4)),
                scale: Number(zoom.toFixed(3))
              };
            }
            try {
              var acv = document.createElement('canvas');
              acv.width = 360;
              acv.height = 360;
              acv.getContext('2d').drawImage(loadedImg, asx, asy, asw, ash, 0, 0, 360, 360);
              outAvatar = acv.toDataURL('image/jpeg', 0.85);
            } catch (_acErr) {
              outAvatar = workingSrc;
            }
          } else if (usingPortraitSrc && pItem && pItem.avatarCrop) {
            newAvCrop = pItem.avatarCrop;
          }
          if (saveSharedAvatar(nm, outAvatar)) {
            var pMapAv = loadPortraits();
            if (pMapAv[nm]) {
              pMapAv[nm].avatarCrop = newAvCrop;
              savePortraits(pMapAv);
            }
            syncVueAvatars(readStatData());
            updateBaDynamicParts(true);
            closeModal();
          }
          return;
        }
        var next = loadPortraits();
        if (!workingSrc) {
          delete next[nm];
          if (savePortraits(next)) { updateBaDynamicParts(true); closeModal(); }
          return;
        }
        var autoAvRes = null;
        if (loadedImg && natW > 0 && natH > 0 && (dirtyCrop || cropRatio !== (cur.ratio || '3:4'))) {
          var m = getMetrics();
          var imgLeft = (m.stageW - m.dispW) / 2 + ox;
          var imgTop = (m.stageH - m.dispH) / 2 + oy;
          var sx = Math.max(0, Math.min(natW - 1, (m.fx0 - imgLeft) / m.effScale));
          var sy = Math.max(0, Math.min(natH - 1, (m.fy0 - imgTop) / m.effScale));
          var sw = Math.max(1, Math.min(natW - sx, m.fw / m.effScale));
          var sh = Math.max(1, Math.min(natH - sy, m.fh / m.effScale));
          try {
            var cv = document.createElement('canvas');
            cv.width = m.cfg.outW;
            cv.height = m.cfg.outH;
            cv.getContext('2d').drawImage(loadedImg, sx, sy, sw, sh, 0, 0, m.cfg.outW, m.cfg.outH);
            var outData = cv.toDataURL('image/jpeg', 0.86);
            autoAvRes = autoCropPortraitToAvatar(cv, m.cfg.outW, m.cfg.outH, outData);
            next[nm] = { src: outData, pos: 'center', ratio: cropRatio, avatarCrop: autoAvRes.avatarCrop };
          } catch (_corsErr) {
            var cxPct = Math.max(0, Math.min(100, Math.round(((sx + sw / 2) / natW) * 100)));
            var cyPct = Math.max(0, Math.min(100, Math.round(((sy + sh / 2) / natH) * 100)));
            autoAvRes = autoCropPortraitToAvatar(loadedImg, natW, natH, workingSrc);
            next[nm] = { src: workingSrc, pos: cxPct + '% ' + cyPct + '%', zoom: Number(zoom.toFixed(2)), ratio: cropRatio, avatarCrop: autoAvRes.avatarCrop };
          }
        } else {
          if (loadedImg && natW > 0 && natH > 0) {
            autoAvRes = autoCropPortraitToAvatar(loadedImg, natW, natH, workingSrc);
          } else {
            autoAvRes = { dataUrl: workingSrc, avatarCrop: { fromPortrait: true, cx: 0.5, cy: 0.35, scale: 1 } };
          }
          next[nm] = { src: workingSrc, pos: cur.pos || 'top', zoom: cur.zoom || 1, ratio: cropRatio, avatarCrop: autoAvRes.avatarCrop };
        }
        if (savePortraits(next)) {
          if (autoAvRes && autoAvRes.dataUrl) saveSharedAvatar(nm, autoAvRes.dataUrl);
          syncVueAvatars(readStatData());
          updateBaDynamicParts(true);
          closeModal();
          try { if (typeof toastr !== 'undefined') toastr.success('已保存立绘并同步裁剪头像'); } catch (_) {}
        }
      }

      var dragging = false, startX = 0, startY = 0, startOX = 0, startOY = 0;
      function onMouseDown(e) {
        if (!workingSrc) {
          var fIn = modal.querySelector('.ba-pm-file');
          if (fIn) fIn.click();
          return;
        }
        if (!loadedImg || e.button !== 0) return;
        e.preventDefault();
        dragging = true;
        startX = e.clientX; startY = e.clientY;
        startOX = ox; startOY = oy;
        stageEl.classList.add('is-dragging');
      }
      function onMouseMove(e) {
        if (!dragging) return;
        ox = startOX + (e.clientX - startX);
        oy = startOY + (e.clientY - startY);
        dirtyCrop = true;
        clampAndDraw();
      }
      function onMouseUp() {
        if (!dragging) return;
        dragging = false;
        stageEl.classList.remove('is-dragging');
      }
      function onTouchStart(e) {
        if (!loadedImg || !e.touches || !e.touches.length) return;
        dragging = true;
        startX = e.touches[0].clientX; startY = e.touches[0].clientY;
        startOX = ox; startOY = oy;
      }
      function onTouchMove(e) {
        if (!dragging || !e.touches || !e.touches.length) return;
        e.preventDefault();
        ox = startOX + (e.touches[0].clientX - startX);
        oy = startOY + (e.touches[0].clientY - startY);
        dirtyCrop = true;
        clampAndDraw();
      }
      function onTouchEnd() { dragging = false; }
      function onPaste(ev) {
        if (!modal.isConnected) return;
        var active = document.activeElement;
        if (active && active.classList && active.classList.contains('ba-pm-url')) return;
        var cd = ev.clipboardData;
        if (!cd) return;
        var items = cd.items || [];
        for (var i = 0; i < items.length; i++) {
          if (items[i] && items[i].type && items[i].type.indexOf('image/') === 0) {
            var blob = items[i].getAsFile();
            if (blob) {
              ev.preventDefault();
              readRawImageFile(blob, function (d) { usingPortraitSrc = false; dirtyCrop = true; loadStageImage(d, true); });
              return;
            }
          }
        }
      }
      function onKeyDown(ev) {
        if (ev.key === 'Escape') closeModal();
      }
      function closeModal() {
        document.removeEventListener('paste', onPaste);
        document.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseup', onMouseUp);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('touchend', onTouchEnd);
        modal.remove();
      }

      stageEl.addEventListener('mousedown', onMouseDown);
      stageEl.addEventListener('touchstart', onTouchStart, { passive: true });
      stageEl.addEventListener('wheel', function (e) {
        if (!loadedImg) return;
        e.preventDefault();
        setZoom(zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1));
      }, { passive: false });
      window.addEventListener('mousemove', onMouseMove);
      window.addEventListener('mouseup', onMouseUp);
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('touchend', onTouchEnd);
      document.addEventListener('paste', onPaste);
      document.addEventListener('keydown', onKeyDown);

      var boxEl = modal.querySelector('.ba-pm-box');
      if (boxEl) {
        boxEl.addEventListener('dragover', function (e) {
          e.preventDefault(); e.stopPropagation();
          if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
          boxEl.classList.add('is-dragover');
        });
        boxEl.addEventListener('dragleave', function (e) {
          if (e.relatedTarget && boxEl.contains(e.relatedTarget)) return;
          boxEl.classList.remove('is-dragover');
        });
        boxEl.addEventListener('drop', function (e) {
          e.preventDefault(); e.stopPropagation();
          boxEl.classList.remove('is-dragover');
          extractDroppedImage(e.dataTransfer, function (imgSrc) {
            if (imgSrc) { usingPortraitSrc = false; dirtyCrop = true; loadStageImage(imgSrc, true); }
          }, true);
        });
      }

      loadStageImage(workingSrc, !!(initialSrc || (usePortraitInit && !(pItem && pItem.avatarCrop)) || !cur.pos || cur.pos === 'top'), usePortraitInit ? (pItem && pItem.avatarCrop) : null);
      modal.onclick = function (e) { e.stopPropagation(); if (e.target === modal) closeModal(); };
      modal.querySelector('.ba-pm-close').onclick = closeModal;
      modal.querySelector('.ba-pm-cancel').onclick = closeModal;
      modal.querySelector('.ba-pm-confirm').onclick = confirmCrop;
      zoomSlider.oninput = function () { setZoom(Number(zoomSlider.value) / 100); };
      modal.querySelector('.ba-crop-zout').onclick = function () { setZoom(zoom - 0.15); };
      modal.querySelector('.ba-crop-zin').onclick = function () { setZoom(zoom + 0.15); };
      var rBtns = modal.querySelectorAll('.ba-crop-ratio');
      for (var rbi = 0; rbi < rBtns.length; rbi++) {
        rBtns[rbi].onclick = function (e) {
          var nr = e.currentTarget.getAttribute('data-ratio');
          if (nr && CROP_RATIOS[nr]) { cropRatio = nr; dirtyCrop = true; clampAndDraw(); }
        };
      }
      var aBtns = modal.querySelectorAll('.ba-crop-align');
      for (var abi = 0; abi < aBtns.length; abi++) {
        aBtns[abi].onclick = function (e) { alignPreset(e.currentTarget.getAttribute('data-align') || 'center'); };
      }
      modal.querySelector('.ba-pm-file').onchange = function (e) {
        var f = e.target && e.target.files && e.target.files[0];
        if (f) readRawImageFile(f, function (dataUrl) { usingPortraitSrc = false; dirtyCrop = true; loadStageImage(dataUrl, true); });
      };
      modal.querySelector('.ba-pm-apply').onclick = function () {
        var val = (modal.querySelector('.ba-pm-url').value || '').trim();
        if (val) { usingPortraitSrc = false; dirtyCrop = true; loadStageImage(val, true); }
      };
      var fpBtn = modal.querySelector('.ba-crop-from-portrait');
      if (fpBtn && pItem && pItem.src) {
        fpBtn.onclick = function () {
          usingPortraitSrc = true;
          dirtyCrop = true;
          loadStageImage(pItem.src, true, null);
        };
      }
      modal.querySelector('.ba-pm-reset').onclick = function () {
        modal.querySelector('.ba-pm-url').value = '';
        usingPortraitSrc = false;
        dirtyCrop = false;
        loadStageImage('', false);
        if (isAvatar) {
          if (saveSharedAvatar(nm, '')) {
            var rmMap = loadPortraits();
            if (rmMap[nm]) { rmMap[nm].avatarCrop = { fromPortrait: false }; savePortraits(rmMap); }
            syncVueAvatars(readStatData());
            updateBaDynamicParts(true);
          }
          return;
        }
        var next = loadPortraits();
        delete next[nm];
        if (savePortraits(next)) updateBaDynamicParts(true);
      };
    }

    var TIER_NAMES = ['初阶', '科员', '副科', '正科', '副处', '正处', '副厅', '正厅', '副部', '正部+'];
    var ACH_DEFS = [
      ['破宫常客', '0/10', '破宫经验+10%'],
      ['破绞反杀', '0/1', '低配合反制稳度提升'],
      ['多宫会签', '0/1', '多P副端系数0.25→0.30'],
      ['车轮通关', '0/3', '精元上限永久+1发'],
      ['品乳淬笔', '0/5', '直饮名乳经验×1.25'],
      ['印纹宠臣', '0/1', '获高阶女大佬印纹倒膜']
    ];
    var EQ_TIERS = [
      { key: '素雅', cls: 'eq-t0', lbl: '素雅' },
      { key: '轻奢', cls: 'eq-t1', lbl: '轻奢' },
      { key: '奢华', cls: 'eq-t2', lbl: '奢华' },
      { key: '孤品', cls: 'eq-t3', lbl: '孤品' },
      { key: '御制', cls: 'eq-t4', lbl: '御制' }
    ];


    var MOLD_TIER_MULTS = [1.05, 1.10, 1.18, 1.25, 1.32];
    var EQ_TIER_PLUG_LV = [1, 2, 4, 6, 8];
    var EQ_TIER_STAR = [0.2, 0.4, 0.6, 0.8, 1.0];
    var PREG_OPTIONS = ['未育未孕', '已育未孕', '孕中（12周）', '产后恢复'];
    var FEMALE_EQ_SLOTS_IN = ['长袍大氅', '监控双环', '丝袜高跟', '敏感体饰', '前穴道具', '后庭肛塞'];

    function normalizePregState(raw) {
      var s = String(raw == null ? '' : raw).trim();
      if (!s || s === '无' || s === '未孕') return '未育未孕';
      if (s === '孕后') return '已育未孕';
      return s;
    }
    function isNonEmptyPreg(raw) {
      var s = normalizePregState(raw);
      return s !== '未育未孕';
    }
    function isCurrentlyPreg(raw) {
      return normalizePregState(raw).indexOf('孕中') === 0;
    }
    function parseMoldTier(raw) {
      var s = String(raw || '').trim();
      var tierIdx = 0;
      for (var i = 0; i < EQ_TIERS.length; i++) {
        if (s.indexOf('[' + EQ_TIERS[i].key + ']') >= 0) {
          tierIdx = i;
          s = s.replace('[' + EQ_TIERS[i].key + ']', '').trim();
          break;
        }
      }
      if (s === String(raw || '').trim()) {
        for (var j = EQ_TIERS.length - 1; j >= 0; j--) {
          if (s.indexOf(EQ_TIERS[j].key) >= 0) { tierIdx = j; break; }
        }
      }
      var name = String(s.split('|')[0] || '').trim() || '普通温养倒膜';
      var mult = MOLD_TIER_MULTS[tierIdx] || 1.05;
      return {
        tierIdx: tierIdx,
        tier: EQ_TIERS[tierIdx],
        mult: mult,
        name: name,
        fx: '品阶吸收 ×' + mult.toFixed(2)
      };
    }
    function computeRpg25DocPreview(opts) {
      opts = opts || {};
      var maleLv = Math.max(0, Number(opts.maleLv || 0));
      var femaleLv = Math.max(0, Number(opts.femaleLv || 0));
      var subLvs = Array.isArray(opts.subLevels) ? opts.subLevels : [];
      var subBare = Array.isArray(opts.subBareLevels) ? opts.subBareLevels : subLvs;
      var mode = opts.mode || 'breach';
      var dMap = { solo: 0.35, shallow: 0.65, tip: 0.90, breach: 1.30 };
      var depthM = dMap[mode] != null ? dMap[mode] : 1.30;
      var subSum = 0;
      for (var i = 0; i < subLvs.length; i++) subSum += Math.max(0, Number(subLvs[i] || 0)) * 0.2;
      var effFemale = Math.min(100, femaleLv + subSum);
      var baseAvg = mode === 'solo' ? effFemale : ((maleLv + effFemale) / 2);
      var climax = Math.max(0, Number(opts.climax || 0));
      var orgM = Math.min(1.35, 1 + 0.04 * climax + (opts.hasMeiki ? 0.05 : 0) + (opts.hasSquirt ? 0.08 : 0));
      var raw = baseAvg * depthM * orgM * (opts.emptySlot ? 0.75 : 1);
      var maxBare = Math.max(mode === 'solo' ? 0 : maleLv, Number(opts.femaleBareLv != null ? opts.femaleBareLv : femaleLv));
      for (var j = 0; j < subBare.length; j++) {
        if (Number(subBare[j] || 0) > maxBare) maxBare = Number(subBare[j] || 0);
      }
      var isMulti = subLvs.length >= 2 || (opts.isMulti === true);
      var cap = Math.min(100, Math.round(maxBare + (isMulti ? 25 : 20)));
      var score = Math.round(Math.min(raw, cap, 100));
      return { score: score, raw: Number(raw.toFixed(1)), cap: cap, tierLabel: tierNameOf(score), orgMult: Number(orgM.toFixed(2)) };
    }
    function computeRpg25ExpPreview(opts) {
      opts = opts || {};
      var mode = opts.mode || 'breach';
      var dMap = { solo: 0.20, shallow: 0.65, tip: 1.00, breach: 1.35 };
      var depthM = dMap[mode] != null ? dMap[mode] : 1.35;
      var climax = Math.max(0, Number(opts.climax || 0));
      var qual = 1 + (opts.shallowWomb ? 0.15 : 0) + (opts.hasMeiki ? 0.15 : 0) + (opts.hasSquirt ? 0.35 : 0) + (opts.overflow ? 0.40 : 0);
      var base = 10 * depthM * (1 + 0.25 * climax) * qual;
      var moldM = Number(opts.moldMult || 1.10);
      return { femaleExp: Math.round(base), maleExp: Math.round(base * moldM), base: Number(base.toFixed(2)), qual: Number(qual.toFixed(2)) };
    }
    function showBaToast(msg) {
      try {
        var old = document.querySelector('.ba-toast');
        if (old) old.remove();
        var el = document.createElement('div');
        el.className = 'ba-toast';
        el.textContent = String(msg || '已保存');
        document.body.appendChild(el);
        setTimeout(function () { if (el.parentNode) el.remove(); }, 2400);
      } catch (e) {}
    }
    function getHostWin() {
      try { return (window.parent && window.parent !== window) ? window.parent : window; } catch (e) { return window; }
    }
    function getLastAiMessageId() {
      var chat = getChatArray();
      if (chat && chat.length) {
        for (var i = chat.length - 1; i >= 0; i--) {
          if (chat[i] && chat[i].is_user !== true) return i;
        }
        return chat.length - 1;
      }
      var cur = resolveCurrentMid(null);
      return cur >= 0 ? cur : 0;
    }
    function cloneJson(obj) {
      try { return JSON.parse(JSON.stringify(obj || {})); } catch (e) { return {}; }
    }
    function persistStatData(mutatorFn, targetMidOverride) {
      var win = getHostWin();
      var mvu = (win && win.Mvu) || (typeof window !== 'undefined' && window.Mvu) || null;
      var curMid = resolveCurrentMid(getChatArray());
      var lastAiMid = getLastAiMessageId();
      var targetMid = (targetMidOverride != null && Number.isFinite(Number(targetMidOverride)))
        ? Number(targetMidOverride)
        : (isStartupMode() ? 0 : lastAiMid);
      if (targetMid < 0) targetMid = 0;

      var wrap = null;
      try {
        if (mvu && typeof mvu.getMvuData === 'function') {
          var md = mvu.getMvuData({ type: 'message', message_id: targetMid });
          if (md && md.stat_data) wrap = cloneJson(md);
        }
      } catch (e) {}
      if (!wrap) {
        try {
          if (typeof getVariables === 'function') {
            var mv = getVariables({ type: 'message', message_id: targetMid });
            if (mv && mv.stat_data) wrap = cloneJson(mv);
          }
        } catch (e) {}
      }
      if (!wrap) {
        try {
          if (typeof getVariables === 'function') {
            var cv = getVariables({ type: 'chat' });
            if (cv && cv.stat_data) wrap = cloneJson(cv);
          }
        } catch (e) {}
      }
      if (!wrap || !wrap.stat_data) wrap = { stat_data: cloneJson(readStatData()) };
      if (typeof mutatorFn === 'function') mutatorFn(wrap.stat_data);

      var written = [];
      var writeMsg = function (mid) {
        if (mid == null || mid < 0) return;
        try {
          if (mvu && typeof mvu.replaceMvuData === 'function') {
            mvu.replaceMvuData(cloneJson(wrap), { type: 'message', message_id: mid });
            written.push('mvu:' + mid);
            return;
          }
        } catch (e) {}
        try {
          if (typeof replaceVariables === 'function') {
            replaceVariables(cloneJson(wrap), { type: 'message', message_id: mid });
            written.push('msg:' + mid);
          }
        } catch (e) {}
      };
      // 1) target floor (startup=0, live=latest AI floor)
      writeMsg(targetMid);
      // 2) chat variables
      try {
        if (typeof replaceVariables === 'function') {
          replaceVariables(cloneJson(wrap), { type: 'chat' });
          written.push('chat');
        }
      } catch (e) {}
      // 3) sync curMid if distinct from targetMid
      if (curMid >= 0 && curMid !== targetMid) writeMsg(curMid);
      // 4) lorebook sync + MVU event + saveChat
      try {
        var syncObj = (typeof window !== 'undefined' && window.__npcLorebookAutosync) || (win && win.__npcLorebookAutosync);
        if (syncObj && typeof syncObj.syncNow === 'function') { syncObj.syncNow(); written.push('lorebook'); }
      } catch (e) {}
      try {
        var evName = mvu && mvu.events && mvu.events.SINGLE_VARIABLE_UPDATED;
        if (evName && typeof eventEmit === 'function') { eventEmit(evName, wrap.stat_data); written.push('event'); }
      } catch (e) {}
      try {
        var st = (win && win.SillyTavern) || (typeof SillyTavern !== 'undefined' ? SillyTavern : null);
        if (st && typeof st.saveChat === 'function') { st.saveChat(); written.push('saveChat'); }
        else if (st && typeof st.getContext === 'function') {
          var ctx = st.getContext();
          if (ctx && typeof ctx.saveChat === 'function') { ctx.saveChat(); written.push('ctx.saveChat'); }
        }
      } catch (e) {}

      lastDataSig = '';
      var fresh = wrap.stat_data;
      var prevS = readPrevStatData();
      try { renderHeaderPill(fresh); } catch (e) {}
      try { syncDrawerPhys(fresh, prevS); } catch (e) {}
      try { syncProfilePhys(fresh, prevS); } catch (e) {}
      try { if (state.isOpen && baRoot && baInitialized) updateBaDynamicParts(true); } catch (e) {}
      try { if (isStartupMode()) syncStartupPanel(fresh); } catch (e) {}
      return { ok: written.length > 0, written: written, targetMid: targetMid, stat: fresh };
    }
    function buildTierSelectHtml(cls, curRaw) {
      var s = String(curRaw || '');
      var curIdx = -1;
      for (var i = 0; i < EQ_TIERS.length; i++) {
        if (s.indexOf('[' + EQ_TIERS[i].key + ']') >= 0) { curIdx = i; break; }
      }
      var h = '<select class="' + cls + '"><option value="">未装配</option>';
      for (var j = 0; j < EQ_TIERS.length; j++) {
        h += '<option value="' + EQ_TIERS[j].key + '"' + (curIdx === j ? ' selected' : '') + '>' + EQ_TIERS[j].lbl + '</option>';
      }
      return h + '</select>';
    }
    function splitEqTierName(raw) {
      var s = String(raw || '').trim();
      if (!s || s === '无') return { tier: '', name: '' };
      for (var i = 0; i < EQ_TIERS.length; i++) {
        if (s.indexOf('[' + EQ_TIERS[i].key + ']') >= 0) {
          return { tier: EQ_TIERS[i].key, name: s.replace('[' + EQ_TIERS[i].key + ']', '').split('|')[0].trim() };
        }
      }
      return { tier: '素雅', name: s.split('|')[0].trim() };
    }
    function openStatEditorModal(mode, npcName, midOverride) {
      var old = document.querySelector('.ba-ed-modal');
      if (old) old.remove();
      var stat = readStatData();
      var title = mode === 'protag' ? '编辑主角体征（RPG 2.5 持久化）' : ('编辑人物变量 · ' + npcName);
      var fieldsHtml = '';
      if (mode === 'protag') {
        var sp = (stat.个人档案 && stat.个人档案.笔杆体征) || {};
        var md = splitEqTierName(sp.温养倒膜 || '[轻奢] 医用透明柔硅裸戴温养倒膜');
        var rb = splitEqTierName(sp.长袍外衣 || '[素雅] 藏青呢绒敞襟长袍');
        fieldsHtml =
          '<div class="ba-ed-fld"><label>肉棒火候 (Lv.0–100)</label><input type="number" data-k="肉棒火候" value="' + esc(sp.肉棒火候 != null ? sp.肉棒火候 : 32) + '"></div>' +
          '<div class="ba-ed-fld"><label>火候经验 (0–99)</label><input type="number" data-k="火候经验" value="' + esc(sp.火候经验 != null ? sp.火候经验 : 0) + '"></div>' +
          '<div class="ba-ed-fld"><label>勃起长度 (cm)</label><input type="number" step="0.1" data-k="勃起长度cm" value="' + esc(sp.勃起长度cm != null ? sp.勃起长度cm : 15.5) + '"></div>' +
          '<div class="ba-ed-fld"><label>勃起粗度 (cm)</label><input type="number" step="0.1" data-k="勃起粗度cm" value="' + esc(sp.勃起粗度cm != null ? sp.勃起粗度cm : 4.2) + '"></div>' +
          '<div class="ba-ed-fld"><label>日内精元 (当前)</label><input type="number" data-k="日内精元" value="' + esc(sp.日内精元 != null ? sp.日内精元 : 4) + '"></div>' +
          '<div class="ba-ed-fld"><label>精元上限</label><input type="number" data-k="精元上限" value="' + esc(sp.精元上限 != null ? sp.精元上限 : 4) + '"></div>' +
          '<div class="ba-ed-fld is-wide"><label>温养倒膜（品阶由原模女性阶位决定，倍率×1.05~×1.32）</label><div class="ba-ed-eq-row">' + buildTierSelectHtml('ba-ed-mold-t', md.tier ? '[' + md.tier + ']' : '') + '<input type="text" class="ba-ed-mold-n" value="' + esc(md.name) + '"></div></div>' +
          '<div class="ba-ed-fld is-wide"><label>长袍外衣</label><div class="ba-ed-eq-row">' + buildTierSelectHtml('ba-ed-robe-t', rb.tier ? '[' + rb.tier + ']' : '') + '<input type="text" class="ba-ed-robe-n" value="' + esc(rb.name) + '"></div></div>' +
          '<div class="ba-ed-fld"><label>精液品质</label><input type="text" data-k="精液品质" value="' + esc(sp.精液品质 || '浓醇滚烫·可双夹带') + '"></div>' +
          '<div class="ba-ed-fld"><label>对外印象</label><input type="text" data-k="对外印象" value="' + esc(sp.对外印象 || '') + '"></div>';
      } else {
        var npcs = (stat.人物库 && typeof stat.人物库 === 'object') ? stat.人物库 : {};
        var p = npcs[npcName] || {};
        var b = p.体液档案 || {};
        fieldsHtml =
          '<div class="ba-ed-fld"><label>行政级别</label><input type="text" data-p="级别" value="' + esc(p.级别 || '') + '"></div>' +
          '<div class="ba-ed-fld"><label>好感度 (0–100 单轨)</label><input type="number" data-p="好感度" value="' + esc(p.好感度 != null ? p.好感度 : 50) + '"></div>' +
          '<div class="ba-ed-fld is-wide"><label>好感变化原因 (≤15字)</label><input type="text" data-p="好感变化原因" value="' + esc(p.好感变化原因 || '无') + '"></div>';
        if (mode === 'male') {
          var mm = splitEqTierName(b.温养倒膜 || '');
          fieldsHtml +=
            '<div class="ba-ed-fld"><label>肉棒火候 (Lv.)</label><input type="number" data-k="肉棒火候" value="' + esc(b.肉棒火候 != null ? b.肉棒火候 : 20) + '"></div>' +
            '<div class="ba-ed-fld"><label>火候经验 (0–99)</label><input type="number" data-k="火候经验" value="' + esc(b.火候经验 != null ? b.火候经验 : 0) + '"></div>' +
            '<div class="ba-ed-fld"><label>勃起长度 (cm)</label><input type="number" step="0.1" data-k="勃起长度cm" value="' + esc(b.勃起长度cm != null ? b.勃起长度cm : 9.5) + '"></div>' +
            '<div class="ba-ed-fld"><label>勃起粗度 (cm)</label><input type="number" step="0.1" data-k="勃起粗度cm" value="' + esc(b.勃起粗度cm != null ? b.勃起粗度cm : 3.2) + '"></div>' +
            '<div class="ba-ed-fld is-wide"><label>温养倒膜</label><div class="ba-ed-eq-row">' + buildTierSelectHtml('ba-ed-mold-t', mm.tier ? '[' + mm.tier + ']' : '') + '<input type="text" class="ba-ed-mold-n" value="' + esc(mm.name) + '"></div></div>' +
            '<div class="ba-ed-fld"><label>长袍外衣</label><input type="text" data-k="长袍外衣" value="' + esc(b.长袍外衣 || '') + '"></div>' +
            '<div class="ba-ed-fld"><label>体能状态</label><input type="text" data-k="体能状态" value="' + esc(b.体能状态 || '') + '"></div>';
        } else {
          var pNow = normalizePregState(b.孕期状态);
          var pOpts = PREG_OPTIONS.indexOf(pNow) >= 0 ? PREG_OPTIONS : [pNow].concat(PREG_OPTIONS);
          var pSel = '<select class="ba-ed-preg-sel">';
          for (var pi = 0; pi < pOpts.length; pi++) pSel += '<option value="' + esc(pOpts[pi]) + '"' + (pOpts[pi] === pNow ? ' selected' : '') + '>' + esc(pOpts[pi]) + '</option>';
          pSel += '</select>';
          var eqObj = (b.装备栏 && typeof b.装备栏 === 'object') ? b.装备栏 : {};
          var eqRows = '';
          for (var ei = 0; ei < FEMALE_EQ_SLOTS_IN.length; ei++) {
            var sl = FEMALE_EQ_SLOTS_IN[ei];
            var ep = splitEqTierName(eqObj[sl] || '');
            var hint = sl === '后庭肛塞' ? '（品阶加紧致+榨力）' : (sl === '敏感体饰' ? '（品阶加敏感）' : '（纯展示）');
            eqRows += '<div class="ba-ed-fld is-wide"><label>' + esc(sl + hint) + '</label><div class="ba-ed-eq-row" data-slot="' + esc(sl) + '">' + buildTierSelectHtml('ba-ed-eq-t', ep.tier ? '[' + ep.tier + ']' : '') + '<input type="text" class="ba-ed-eq-n" value="' + esc(ep.name) + '" placeholder="名称，留空=无"></div></div>';
          }
          fieldsHtml +=
            '<div class="ba-ed-fld"><label>穴内榨力 (Lv.)</label><input type="number" data-k="穴内榨力" value="' + esc(b.穴内榨力 != null ? b.穴内榨力 : 30) + '"></div>' +
            '<div class="ba-ed-fld"><label>榨力经验 (0–99)</label><input type="number" data-k="榨力经验" value="' + esc(b.榨力经验 != null ? b.榨力经验 : 0) + '"></div>' +
            '<div class="ba-ed-fld"><label>罩杯</label><input type="text" data-k="罩杯" value="' + esc(b.罩杯 || 'C') + '"></div>' +
            '<div class="ba-ed-fld"><label>孕期状态 (四态)</label>' + pSel + '</div>' +
            '<div class="ba-ed-fld"><label>基础穴长 (cm)</label><input type="number" step="0.1" data-k="基础穴长cm" value="' + esc(b.基础穴长cm != null ? b.基础穴长cm : 8.0) + '"></div>' +
            '<div class="ba-ed-fld"><label>宫位</label><select data-k="宫位"><option' + (b.宫位==='正对'?' selected':'') + '>正对</option><option' + (b.宫位==='前倾'?' selected':'') + '>前倾</option><option' + (b.宫位==='后倾'?' selected':'') + '>后倾</option></select></div>' +
            '<div class="ba-ed-fld"><label>开宫指数 (1–5)</label><input type="number" min="1" max="5" data-k="开宫指数" value="' + esc(b.开宫指数 != null ? b.开宫指数 : 5) + '"></div>' +
            '<div class="ba-ed-fld"><label>连高耐受上限</label><input type="number" min="2" max="15" data-k="连高耐受" value="' + esc(b.连高耐受 != null ? b.连高耐受 : 5) + '"></div>' +
            '<div class="ba-ed-fld"><label>紧致度 (★)</label><input type="number" step="0.1" data-k="紧致度" value="' + esc(b.紧致度 != null ? b.紧致度 : 3.0) + '"></div>' +
            '<div class="ba-ed-fld"><label>敏感度 (★)</label><input type="number" step="0.1" data-k="敏感度" value="' + esc(b.敏感度 != null ? b.敏感度 : 3.0) + '"></div>' +
            '<div class="ba-ed-fld"><label>名器特质</label><input type="text" data-k="名器特质" value="' + esc(b.名器特质 || '未探明') + '"></div>' +
            '<div class="ba-ed-fld"><label>潮吹体质</label><input type="text" data-k="潮吹体质" value="' + esc(b.潮吹体质 || '无') + '"></div>' +
            '<div class="ba-ed-fld is-wide"><label>自然官纹</label><input type="text" data-k="自然官纹" value="' + esc(b.自然官纹 || '无') + '"></div>' +
            '<div class="ba-ed-fld"><label>审计环状态</label><input type="text" data-k="审计环状态" value="' + esc(b.审计环状态 || '监控乳环/宫口环正常') + '"></div>' +
            '<div class="ba-ed-fld"><label>宫内状态</label><input type="text" data-k="宫内状态" value="' + esc(b.宫内状态 || '未开闭合') + '"></div>' +
            eqRows;
        }
      }

      var modal = document.createElement('div');
      modal.className = 'ba-ed-modal';
      modal.innerHTML =
        '<div class="ba-ed-box">' +
          '<div class="ba-ed-hd"><h3>' + esc(title) + '</h3><button type="button" class="ba-ed-btn ba-ed-close">取消</button></div>' +
          '<div class="ba-ed-bd">' + fieldsHtml + '</div>' +
          '<div class="ba-ed-ft"><span class="ba-ed-tip">三重持久化：当前楼层 + 聊天变量 + 人物世界书 + 存盘（下回合不回弹）</span><div style="display:flex;gap:8px"><button type="button" class="ba-ed-btn ba-ed-close">取消</button><button type="button" class="ba-ed-btn primary ba-ed-save">保存并持久化</button></div></div>' +
        '</div>';
      document.body.appendChild(modal);

      var closes = modal.querySelectorAll('.ba-ed-close');
      for (var ci = 0; ci < closes.length; ci++) closes[ci].onclick = function () { modal.remove(); };
      modal.onclick = function (ev) { if (ev.target === modal) modal.remove(); };
      var saveBtn = modal.querySelector('.ba-ed-save');
      saveBtn.onclick = function () {
        var res = persistStatData(function (sd) {
          var numKeys = { '肉棒火候':1,'火候经验':1,'勃起长度cm':1,'勃起粗度cm':1,'日内精元':1,'精元上限':1,'穴内榨力':1,'榨力经验':1,'基础穴长cm':1,'开宫指数':1,'连高耐受':1,'紧致度':1,'敏感度':1,'好感度':1 };
          if (mode === 'protag') {
            if (!sd.个人档案) sd.个人档案 = {};
            if (!sd.个人档案.笔杆体征) sd.个人档案.笔杆体征 = {};
            var sp = sd.个人档案.笔杆体征;
            var ins = modal.querySelectorAll('[data-k]');
            for (var i = 0; i < ins.length; i++) {
              var k = ins[i].getAttribute('data-k');
              sp[k] = numKeys[k] ? Number(ins[i].value || 0) : ins[i].value;
            }
            var mt = modal.querySelector('.ba-ed-mold-t').value;
            var mn = modal.querySelector('.ba-ed-mold-n').value.trim();
            sp.温养倒膜 = mn ? ((mt ? '[' + mt + '] ' : '') + mn) : '无';
            var rt = modal.querySelector('.ba-ed-robe-t').value;
            var rn = modal.querySelector('.ba-ed-robe-n').value.trim();
            sp.长袍外衣 = rn ? ((rt ? '[' + rt + '] ' : '') + rn) : '无';
          } else {
            if (!sd.人物库) sd.人物库 = {};
            if (!sd.人物库[npcName]) sd.人物库[npcName] = { 姓名: npcName };
            var p = sd.人物库[npcName];
            if (!p.体液档案) p.体液档案 = {};
            var b = p.体液档案;
            var ps = modal.querySelectorAll('[data-p]');
            for (var j = 0; j < ps.length; j++) {
              var pk = ps[j].getAttribute('data-p');
              p[pk] = numKeys[pk] ? Number(ps[j].value || 0) : ps[j].value;
            }
            var ks = modal.querySelectorAll('[data-k]');
            for (var m = 0; m < ks.length; m++) {
              var bk = ks[m].getAttribute('data-k');
              b[bk] = numKeys[bk] ? Number(ks[m].value || 0) : ks[m].value;
            }
            if (mode === 'male') {
              var mmt = modal.querySelector('.ba-ed-mold-t').value;
              var mmn = modal.querySelector('.ba-ed-mold-n').value.trim();
              b.温养倒膜 = mmn ? ((mmt ? '[' + mmt + '] ' : '') + mmn) : '无';
            } else {
              var prSel = modal.querySelector('.ba-ed-preg-sel');
              if (prSel) b.孕期状态 = normalizePregState(prSel.value);
              if (!b.装备栏 || typeof b.装备栏 !== 'object') b.装备栏 = {};
              var eqEls = modal.querySelectorAll('.ba-ed-eq-row[data-slot]');
              for (var qx = 0; qx < eqEls.length; qx++) {
                var sl = eqEls[qx].getAttribute('data-slot');
                var et = eqEls[qx].querySelector('.ba-ed-eq-t').value;
                var en = eqEls[qx].querySelector('.ba-ed-eq-n').value.trim();
                b.装备栏[sl] = en ? ((et ? '[' + et + '] ' : '') + en) : '无';
              }
            }
          }
        }, midOverride);
        modal.remove();
        showBaToast(res.ok ? ('已持久化写入 (' + res.written.join('/') + ')') : '已更新当前内存（未检测到存盘API）');
      };
    }
    function syncStartupPanel(stat) {
      var main = q('.main-content');
      if (!main) return;
      var old = main.querySelector('.ba-startup-panel');
      if (!isStartupMode()) {
        if (old) old.remove();
        return;
      }
      var pr = resolveProtagRpg(stat);
      var npcs = (stat && stat.人物库 && typeof stat.人物库 === 'object') ? stat.人物库 : {};
      var names = Object.keys(npcs).filter(function (n) { return n && n !== '无' && npcs[n]; });
      var sig = JSON.stringify([pr.lv, pr.len, pr.wid, pr.cap, pr.mold, names.map(function (n) { var b = npcs[n].体液档案 || {}; return [n, npcs[n].性别, npcs[n].级别, b.穴内榨力, b.肉棒火候, b.罩杯, b.孕期状态, b.勃起长度cm]; })]);
      if (old && old.getAttribute('data-ba-sig') === sig) return;
      var panel = old || document.createElement('div');
      panel.className = 'ba-startup-panel';
      panel.setAttribute('data-ba-sig', sig);
      var itemsHtml = '';
      for (var i = 0; i < names.length; i++) {
        var nm = names[i];
        var p = npcs[nm];
        var b = p.体液档案 || {};
        var isM = p.性别 === '男';
        var desc = isM
          ? ('男 · 火候Lv.' + (b.肉棒火候 || 0) + ' · ' + (b.勃起长度cm || '?') + 'cm')
          : ('女 · 榨力Lv.' + (b.穴内榨力 || 0) + ' · ' + (b.罩杯 || '?') + '杯 · ' + normalizePregState(b.孕期状态));
        itemsHtml += '<div class="ba-startup-item"><div class="ba-startup-item-meta"><b>' + esc(nm) + '</b><div>' + esc(desc) + '</div></div><button type="button" class="ba-edit-btn" data-st-npc="' + esc(nm) + '" data-st-sex="' + (isM ? 'male' : 'female') + '">编辑</button></div>';
      }
      if (!itemsHtml) itemsHtml = '<div style="font-size:11px;color:#94a3b8">暂未检测到人物库条目，开局首楼生成后可在此直接微调。</div>';
      panel.innerHTML =
        '<div class="ba-startup-hd"><h3><i class="fa-solid fa-sliders"></i> RPG 2.5 开局体征与宫档快捷配置（写回第 0 楼）</h3><button type="button" class="ba-edit-btn ba-st-protag-edit">编辑主角体征</button></div>' +
        '<div class="ba-startup-presets">' +
          '<button type="button" class="ba-ed-btn ba-st-preset-std">稳健正科起步 (Lv.32 · 15.5×4.2 · 精元4/4)</button>' +
          '<button type="button" class="ba-ed-btn ba-st-preset-hi">天骄副处高开 (Lv.42 · 16.5×4.4 · 精元5/5)</button>' +
          '<span style="font-size:11px;color:#94a3b8;align-self:center">当前：Lv.' + pr.lv + ' · ' + pr.len + '×' + pr.wid + 'cm · 精元' + pr.cur + '/' + pr.cap + '</span>' +
        '</div>' +
        '<div class="ba-startup-list">' + itemsHtml + '</div>';
      if (!panel.parentNode) main.appendChild(panel);
      var pe = panel.querySelector('.ba-st-protag-edit');
      if (pe) pe.onclick = function () { openStatEditorModal('protag', '', 0); };
      var pStd = panel.querySelector('.ba-st-preset-std');
      if (pStd) pStd.onclick = function () {
        persistStatData(function (sd) {
          if (!sd.个人档案) sd.个人档案 = {};
          if (!sd.个人档案.笔杆体征) sd.个人档案.笔杆体征 = {};
          Object.assign(sd.个人档案.笔杆体征, { 肉棒火候: 32, 火候经验: 0, 勃起长度cm: 15.5, 勃起粗度cm: 4.2, 日内精元: 4, 精元上限: 4 });
        }, 0);
        showBaToast('已切换为稳健正科起步并写入第 0 楼');
      };
      var pHi = panel.querySelector('.ba-st-preset-hi');
      if (pHi) pHi.onclick = function () {
        persistStatData(function (sd) {
          if (!sd.个人档案) sd.个人档案 = {};
          if (!sd.个人档案.笔杆体征) sd.个人档案.笔杆体征 = {};
          Object.assign(sd.个人档案.笔杆体征, { 肉棒火候: 42, 火候经验: 0, 勃起长度cm: 16.5, 勃起粗度cm: 4.4, 日内精元: 5, 精元上限: 5 });
        }, 0);
        showBaToast('已切换为天骄副处高开并写入第 0 楼');
      };
      var npcBtns = panel.querySelectorAll('[data-st-npc]');
      for (var bi = 0; bi < npcBtns.length; bi++) {
        (function (btn) {
          btn.onclick = function () {
            openStatEditorModal(btn.getAttribute('data-st-sex'), btn.getAttribute('data-st-npc'), 0);
          };
        })(npcBtns[bi]);
      }
    }
    function hideLegacyTrustRows(container) {
      if (!container) return;
      var labels = container.querySelectorAll('span, div, label, dt, th');
      for (var i = 0; i < labels.length; i++) {
        var el = labels[i];
        if (el.closest && (el.closest('.ba-drawer-phys') || el.closest('.ba-card') || el.closest('.ba-ed-modal'))) continue;
        var t = (el.textContent || '').trim();
        if (t === '信任度' || t === '信任' || t === '忠诚度' || t === '忠诚') {
          var row = el.parentElement;
          if (row && row !== container && (row.textContent || '').trim().length <= 14) {
            row.style.display = 'none';
          }
        }
      }
    }

    function tierIndexOf(lv) {
      var n = Math.max(0, Math.min(100, Number(lv || 0)));
      return Math.min(9, Math.floor(n / 10));
    }
    function tierNameOf(lv) {
      return TIER_NAMES[tierIndexOf(lv)] || '初阶';
    }
    function adminRankToTier(rankStr) {
      var s = String(rankStr || '');
      if (!s || s === '无' || s.indexOf('体制外') >= 0) return -1;
      if (s.indexOf('正部') >= 0 || s.indexOf('国') >= 0) return 9;
      if (s.indexOf('副部') >= 0) return 8;
      if (s.indexOf('正厅') >= 0) return 7;
      if (s.indexOf('副厅') >= 0) return 6;
      if (s.indexOf('正处') >= 0) return 5;
      if (s.indexOf('副处') >= 0) return 4;
      if (s.indexOf('正科') >= 0) return 3;
      if (s.indexOf('副科') >= 0) return 2;
      if (s.indexOf('科员') >= 0 || s.indexOf('办事') >= 0 || s.indexOf('选调') >= 0) return 1;
      return -1;
    }
    function isCandidateRank(rankStr, posStr, sysStr) {
      var sys = String(sysStr || '');
      if (sys === '体制外') return false;
      var r = String(rankStr || '');
      var p = String(posStr || '');
      if (/待定级|待入职|待录用|考生|选调生|见习|试用/.test(r)) return true;
      if ((!r || r === '无') && /考生|选调|应届|硕士|博士|毕业生/.test(p)) return true;
      return false;
    }
    function formatLevelTag(lv, adminRank, isOutside, isCandidate) {
      var nLv = Math.max(0, Math.min(100, Math.round(Number(lv || 0))));
      var lvTier = tierIndexOf(nLv);
      var lvName = TIER_NAMES[lvTier];
      var aTier = isOutside ? -1 : adminRankToTier(adminRank);
      if (!isOutside && aTier < 0 && isCandidate) {
        if (lvTier > 1) {
          return { text: 'Lv.' + nLv + '（考生·越阶' + lvName + '）', cls: 'is-over' };
        }
        if (lvTier === 1) {
          return { text: 'Lv.' + nLv + '（考生·科员级）', cls: '' };
        }
        return { text: 'Lv.' + nLv + '（考生·' + lvName + '）', cls: '' };
      }
      if (aTier < 0) {
        return {
          text: 'Lv.' + nLv + '（体制外·' + lvName + (lvTier >= 1 && lvTier < 9 ? '级' : '') + '）',
          cls: 'is-out'
        };
      }
      var aName = TIER_NAMES[aTier];
      if (lvTier > aTier) {
        return {
          text: 'Lv.' + nLv + '（' + aName + '·越阶' + lvName + '）',
          cls: 'is-over'
        };
      }
      if (lvTier < aTier) {
        return {
          text: 'Lv.' + nLv + '（' + aName + '·衰退至' + lvName + (lvTier < 9 ? '级' : '') + '）',
          cls: 'is-decay'
        };
      }
      return { text: 'Lv.' + nLv + '（' + aName + '）', cls: '' };
    }
    function sizeMult(cm) {
      var c = Number(cm || 0);
      if (c >= 20) return 3.0;
      if (c >= 17.5) return 2.5;
      if (c >= 15) return 2.0;
      if (c >= 10) return 1.4;
      if (c >= 8) return 1.0;
      return 0.5;
    }
    function cupMult(cup) {
      var c = String(cup || 'C').toUpperCase();
      if (c.indexOf('G') >= 0 || c.indexOf('H') >= 0) return 2.5;
      if (c.indexOf('F') >= 0) return 2.0;
      if (c.indexOf('E') >= 0) return 1.6;
      if (c.indexOf('D') >= 0) return 1.3;
      if (c.indexOf('C') >= 0) return 1.0;
      return 0.8;
    }
    function depthMult(cm) {
      var c = Number(cm || 8.0);
      if (c > 0 && c <= 7.5) return { mult: 1.20, label: '浅宫' };
      if (c <= 9.0) return { mult: 1.05, label: '佳穴' };
      return { mult: 0.95, label: '长穴' };
    }
    function starMult(st) {
      return Number((0.90 + Number(st || 2.5) * 0.07).toFixed(2));
    }
    function nextTierGrowthText(lv, len, wid, cap) {
      var ti = tierIndexOf(lv);
      if (ti >= 9) return '已达正部+绝巅';
      var nextName = TIER_NAMES[ti + 1];
      var nLen = Number((Number(len || 15.5) + 1.0).toFixed(1));
      var nWid = Number((Number(wid || 4.2) + 0.2).toFixed(1));
      var nCap = Number(cap || 4) + 1;
      return '升' + nextName + ' → ' + nLen + '×' + nWid + 'cm · 精元' + nCap;
    }
    function parseEquipEntry(raw, slot) {
      var s = String(raw || '').trim();
      if (!s || /^无(?:[\s（(【\[]|$)/.test(s) || /^(?:未佩戴|暂无|空缺)(?:[\s（(]|$)/.test(s)) return null;
      var tierIdx = 0;
      for (var i = 0; i < EQ_TIERS.length; i++) {
        if (s.indexOf('[' + EQ_TIERS[i].key + ']') >= 0) {
          tierIdx = i;
          s = s.replace('[' + EQ_TIERS[i].key + ']', '').trim();
          break;
        }
      }
      var parts = s.split('|');
      var name = String(parts[0] || '').trim();
      var lvBonus = 0, tightBonus = 0, sensBonus = 0, fx = '';
      if (slot === '后庭肛塞') {
        tightBonus = EQ_TIER_STAR[tierIdx] || 0.2;
        lvBonus = EQ_TIER_PLUG_LV[tierIdx] || 1;
        fx = '紧致+' + tightBonus.toFixed(1) + '★ · 榨力+' + lvBonus + '级';
      } else if (slot === '敏感体饰') {
        sensBonus = EQ_TIER_STAR[tierIdx] || 0.2;
        fx = '敏感+' + sensBonus.toFixed(1) + '★';
      }
      return {
        tierIdx: tierIdx,
        tier: EQ_TIERS[tierIdx],
        name: name || '未知器物',
        fx: fx,
        lvBonus: lvBonus,
        tightBonus: tightBonus,
        sensBonus: sensBonus
      };
    }
    function computeExpDelta(currLv, currExp, prevLv, prevExp) {
      var cLv = Math.max(0, Math.round(Number(currLv || 0)));
      var cExp = Math.max(0, Math.min(100, Math.round(Number(currExp || 0))));
      if (prevLv == null || prevExp == null) {
        return { dLv: 0, dTier: 0, dExp: 0, basePct: cExp, gainLeft: 0, gainWidth: 0 };
      }
      var pLv = Math.max(0, Math.round(Number(prevLv || 0)));
      var pExp = Math.max(0, Math.min(100, Math.round(Number(prevExp || 0))));
      var dLv = Math.max(0, cLv - pLv);
      var dTier = Math.max(0, tierIndexOf(cLv) - tierIndexOf(pLv));
      var dExp = Math.max(0, (cLv * 100 + cExp) - (pLv * 100 + pExp));
      if (!(dExp > 0)) {
        return { dLv: 0, dTier: 0, dExp: 0, basePct: cExp, gainLeft: 0, gainWidth: 0 };
      }
      if (dLv > 0) {
        var gw = cExp > 0 ? Math.min(100, Math.max(cExp, 4)) : 0;
        return { dLv: dLv, dTier: dTier, dExp: dExp, basePct: 0, gainLeft: 0, gainWidth: gw };
      }
      return {
        dLv: 0,
        dTier: 0,
        dExp: dExp,
        basePct: Math.min(cExp, pExp),
        gainLeft: Math.min(cExp, pExp),
        gainWidth: Math.max(0, cExp - pExp)
      };
    }
    function renderBreakBadgeHtml(delta) {
      if (!delta || !(delta.dLv > 0)) return '';
      var txt = delta.dTier > 0
        ? ('吸收经验突破+' + delta.dLv + '级 · 突破+' + delta.dTier + '阶')
        : ('吸收经验突破+' + delta.dLv + '级');
      return '<span class="ba-lv-break">' + esc(txt) + '</span>';
    }
    function renderExpBarHtml(currLv, currExp, prevLv, prevExp, labelPrefix) {
      var d = computeExpDelta(currLv, currExp, prevLv, prevExp);
      var gainCls = 'ba-exp-gain' + (d.basePct > 0 ? ' has-base' : '');
      var gainHtml = d.gainWidth > 0
        ? '<div class="' + gainCls + '" style="left:' + d.gainLeft + '%;width:' + d.gainWidth + '%"></div>'
        : '';
      var chipHtml = d.dExp > 0
        ? '<span class="ba-exp-delta">+' + d.dExp + '</span>'
        : '';
      var cExp = Math.max(0, Math.min(100, Math.round(Number(currExp || 0))));
      return '<div class="ba-exp-wrap">' +
        '<div class="ba-exp-track"><div class="ba-exp-fill" style="width:' + d.basePct + '%"></div>' + gainHtml + '</div>' +
        '<span class="ba-exp-txt">' + esc(labelPrefix || '') + cExp + '/100' + chipHtml + '</span>' +
      '</div>';
    }
    function renderHalfStars(effVal, bonusVal) {
      var v = Math.max(0, Number(effVal || 0));
      var b = Number(bonusVal || 0);
      var clamped = Math.min(5, v);
      var full = Math.floor(clamped + 0.15);
      var rem = clamped - full;
      var half = rem >= 0.3 && full < 5 ? 1 : 0;
      var html = '<span class="ba-stars">';
      for (var i = 0; i < 5; i++) {
        if (i < full) html += '<i class="fa-solid fa-star"></i>';
        else if (i === full && half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
        else html += '<i class="fa-regular fa-star"></i>';
      }
      html += '</span><span class="ba-star-num">' + v.toFixed(1) + '★</span>';
      if (b > 0) html += '<span class="ba-star-bonus">临时+' + b.toFixed(1) + '</span>';
      return html;
    }
    function extractCupFallback(cupRaw, desc) {
      if (cupRaw && cupRaw !== '无') return String(cupRaw).trim();
      var m = String(desc || '').match(/([A-H]\+?)\s*罩杯/);
      return m ? m[1] : 'C';
    }
    function resolveFemaleRpg(p) {
      p = p || {};
      var b = p.体液档案 || {};
      var aTier = adminRankToTier(p.级别 || '');
      var isCand = isCandidateRank(p.级别, p.职务, p.体系);
      var isOutside = !isCand && (p.体系 === '无' || p.体系 === '体制外' || String(b.审计环状态 || '').indexOf('体制外') >= 0 || aTier < 0);
      var baseLv = Number(b.穴内榨力 || 0);
      if (!(baseLv > 0)) {
        baseLv = (isOutside || isCand) ? 22 : Math.max(12, aTier * 10 + 3);
      }
      var exp = Math.max(0, Math.min(99, Math.round(Number(b.榨力经验 || 0))));
      var cup = extractCupFallback(b.罩杯, b.外貌与罩杯);
      var holeCm = Number(b.基础穴长cm || 0) > 0 ? Number(b.基础穴长cm) : 8.0;
      var baseTight = Number(b.紧致度 || 0) > 0 ? Number(b.紧致度) : (baseLv >= 50 ? 3.8 : (baseLv >= 30 ? 3.2 : 2.6));
      var baseSens = Number(b.敏感度 || 0) > 0 ? Number(b.敏感度) : (baseLv >= 50 ? 3.6 : (baseLv >= 30 ? 3.1 : 2.5));
      var maxClimax = Math.max(2, Math.min(15, Math.round(Number(b.连高耐受 || (tierIndexOf(baseLv) + 2)))));
      var hideRingSlot = isOutside || (isCand && (!b.审计环状态 || b.审计环状态 === '无') && !(b.装备栏 && b.装备栏.监控双环 && b.装备栏.监控双环 !== '无'));
      var slots = hideRingSlot
        ? ['长袍大氅', '丝袜高跟', '敏感体饰', '前穴道具', '后庭肛塞']
        : ['长袍大氅', '监控双环', '丝袜高跟', '敏感体饰', '前穴道具', '后庭肛塞'];
      var eqObj = (b.装备栏 && typeof b.装备栏 === 'object') ? b.装备栏 : {};
      var eqList = [];
      var lvBonus = 0, tightBonus = 0, sensBonus = 0;
      for (var i = 0; i < slots.length; i++) {
        var sl = slots[i];
        var parsed = parseEquipEntry(eqObj[sl], sl);
        if (parsed) {
          lvBonus += parsed.lvBonus;
          tightBonus += parsed.tightBonus;
          sensBonus += parsed.sensBonus;
        }
        eqList.push({ slot: sl, item: parsed });
      }
      var preg = normalizePregState(b.孕期状态);
      var pregBonus = isCurrentlyPreg(preg) ? 10 : 0;
      var effLv = baseLv + lvBonus + pregBonus;
      var effTight = baseTight + tightBonus;
      var effSens = baseSens + sensBonus;
      var tag = formatLevelTag(baseLv, p.级别 || '', isOutside, isCand);
      var legacyDesc = String(b.淫饰与道具 || '');
      var hasAnyEq = eqList.some(function (x) { return !!x.item; });
      return {
        isOutside: isOutside,
        baseLv: Math.round(baseLv),
        lvBonus: Math.round(lvBonus),
        pregBonus: pregBonus,
        effLv: Math.round(effLv),
        exp: exp,
        tag: tag,
        cup: cup,
        cupM: cupMult(cup),
        holeCm: holeCm,
        depth: depthMult(holeCm),
        baseTight: baseTight,
        tightBonus: tightBonus,
        effTight: effTight,
        tightM: starMult(effTight),
        baseSens: baseSens,
        sensBonus: sensBonus,
        effSens: effSens,
        sensM: starMult(effSens),
        maxClimax: maxClimax,
        preg: preg,
        tattoo: (b.自然官纹 && b.自然官纹 !== '无') ? b.自然官纹 : '',
        talents: [],
        milestones: Array.isArray(b.里程碑) ? b.里程碑.filter(Boolean) : [],
        eqList: eqList,
        hasAnyEq: hasAnyEq,
        legacyDesc: legacyDesc
      };
    }
    function resolveMaleRpg(p) {
      p = p || {};
      var b = p.体液档案 || {};
      var aTier = adminRankToTier(p.级别 || '');
      var isCand = isCandidateRank(p.级别, p.职务, p.体系);
      var isOutside = !isCand && (p.体系 === '无' || p.体系 === '体制外' || aTier < 0);
      var lv = Number(b.肉棒火候 || 0);
      if (!(lv > 0)) lv = (isOutside || isCand) ? 15 : Math.max(12, aTier * 10 - 2);
      return {
        lv: Math.round(lv),
        exp: Math.max(0, Math.min(99, Math.round(Number(b.火候经验 || 0)))),
        len: Number(b.勃起长度cm || 0),
        wid: Number(b.勃起粗度cm || 0),
        mold: (b.温养倒膜 && b.温养倒膜 !== '无') ? b.温养倒膜 : '普通温养倒膜（需防脱锁套）',
        robe: (b.长袍外衣 && b.长袍外衣 !== '无') ? b.长袍外衣 : '常款敞襟长袍',
        staminaText: b.体能状态 || '常态',
        tag: formatLevelTag(lv, p.级别 || '', isOutside, isCand)
      };
    }
    function resolveProtagRpg(stat) {
      var sp = (stat && stat.个人档案 && stat.个人档案.笔杆体征) || {};
      var curDuty = (stat && stat.个人档案 && stat.个人档案.现任职务) || {};
      var curRank = curDuty.级别 || '科员';
      var curPos = curDuty.职务名称 || '';
      var curSys = curDuty.体系 || '';
      var isCand = isCandidateRank(curRank, curPos, curSys);
      var len = Number(sp.勃起长度cm || 15.5);
      var wid = Number(sp.勃起粗度cm || 4.2);
      var lv = Number(sp.肉棒火候 || 0);
      if (!(lv > 0)) lv = len >= 17.5 ? 52 : 32;
      var exp = Math.max(0, Math.min(99, Math.round(Number(sp.火候经验 || 0))));
      var cap = Number(sp.精元上限 || (tierIndexOf(lv) + 1));
      var cur = sp.日内精元 != null ? Math.max(0, Math.round(Number(sp.日内精元))) : cap;
      var achObj = (sp.成就进度 && typeof sp.成就进度 === 'object') ? sp.成就进度 : {};
      var mold = (sp.温养倒膜 && sp.温养倒膜 !== '无') ? sp.温养倒膜 : '[轻奢] 医用透明柔硅裸戴温养倒膜';
      var moldInfo = parseMoldTier(mold);
      var robe = (sp.长袍外衣 && sp.长袍外衣 !== '无') ? sp.长袍外衣 : '[素雅] 藏青呢绒敞襟长袍';
      var semen = sp.精液品质 || '浓醇滚烫·可双夹带';
      var imp = sp.对外印象 || '天赋过人的新晋笔杆子';
      return {
        len: len, wid: wid, lv: Math.round(lv), exp: exp,
        cur: cur, cap: cap, semen: semen, mold: mold, moldInfo: moldInfo, robe: robe, imp: imp,
        achObj: achObj,
        tag: formatLevelTag(lv, curRank, false, isCand)
      };
    }
    function renderStaminaDots(cur, cap) {
      var c = Math.max(0, Math.round(Number(cur || 0)));
      var m = Math.max(1, Math.min(12, Math.round(Number(cap || 4))));
      var h = '<span class="ba-stamina-dots">';
      for (var i = 0; i < m; i++) {
        h += '<span class="ba-stamina-dot ' + (i < c ? 'is-full' : 'is-empty') + '"></span>';
      }
      h += '</span>';
      if (c <= 0) h += '<span class="ba-stamina-warn">疲态微稀 ×0.70</span>';
      return h;
    }

    function buildCervixSegs(idx) {
      var n = Math.max(1, Math.min(5, Math.round(Number(idx || 5))));
      var openLv = 6 - n;
      var h = '<div class="ba-cervix-bar"><span class="ba-segs">';
      for (var i = 1; i <= 5; i++) {
        h += '<span class="ba-seg' + (i <= openLv ? ' on' : '') + '"></span>';
      }
      h += '</span><span><b>' + n + '级</b>' + (n >= 4 ? '（硬韧紧闭）' : (n === 3 ? '（软韧适中）' : '（柔顺熟稔）')) + '</span></div>';
      return h;
    }
    var wombUid = 0;
    function buildWombSvgHtml(opts) {
      opts = opts || {};
      wombUid += 1;
      var clipId = 'ba-womb-clip-' + wombUid;
      var gradId = 'ba-womb-liq-' + wombUid;
      var stage = opts.stage || '未进入';
      var openIdx = Math.max(1, Math.min(5, Math.round(Number(opts.openIdx || 5))));
      var openLevel = 6 - openIdx;
      var pos = opts.pos || '正对';
      var preg = opts.preg || '未孕';
      var uText = String(opts.uState || '');
      var winSt = String(opts.winSt || '');
      var lockSt = String(opts.lockSt || '');
      var mClimax = Math.max(0, Number(opts.mClimax || 0));
      var mini = !!opts.mini;

      var isLocked = stage === '宫环锁合' || stage === '宫内写入' || stage === '宫内射精' || stage === '初入宫腔';
      var isPouring = stage === '宫内写入' || stage === '宫内射精';
      var isWindowOpen = winSt.indexOf('微张') >= 0;
      var canalHalf = Number((1.6 + openLevel * 0.55 + (isLocked ? 1.4 : (stage === '开拓宫颈' ? 0.9 : 0)) + (isWindowOpen ? 0.65 : 0)).toFixed(1));
      var tilt = pos === '前倾' ? -6 : (pos === '后倾' ? 6 : 0);
      var rotAttr = tilt ? ' transform="rotate(' + tilt + ' 56 76)"' : '';

      var isOverflowing = /(连发满溢|满溢倒溢|满溢倒流|满溢缓渗|过满外溢|吸纳不及|灌满倒溢|顺缝倒溢)/.test(uText) || (isPouring && mClimax >= 2);
      var isUnopenedText = /^(未开|未入|处子|空宫|暂无|无$)/.test(uText.trim()) || /(尚未开宫|未曾开宫|未开宫|无浓精)/.test(uText);
      var isDigestedEmpty = !isPouring && !isOverflowing && !isUnopenedText && /(消化完毕|消化殆尽|已消化完|彻底吸净|吸净空宫|清空|无残留|退回常态|温软空宫)/.test(uText) && !/(封精消化|消化中|慢算中|满宫封存)/.test(uText);
      var isSealedDigesting = !isPouring && !isOverflowing && !isDigestedEmpty && !isUnopenedText && (
        /(封精|封存|慢算|消化中|满宫|封卷|封版|留精|鼓胀发烫|鎏金晕|吸精中|吸收中|塞宫锁精|满腔|正在吸收|宫腔充盈|浓精)/.test(uText) ||
        (stage === '退出闭合' && mClimax >= 1)
      );
      var isMicroSeep = isSealedDigesting && /(微渗|微溢|细丝渗|缓渗|顺缝渗|挂痕)/.test(uText);

      var ratio = 0;
      if (isOverflowing) {
        ratio = isPouring ? 0.92 : 0.82;
      } else if (isPouring) {
        ratio = Math.min(0.88, 0.56 + Math.max(0, mClimax - 1) * 0.18);
      } else if (isSealedDigesting) {
        ratio = /(极满|满腔|鼓胀|多轮|连发|浓厚|满宫)/.test(uText) ? 0.68 : 0.52;
      }

      var hasLiquid = ratio > 0;
      var dripping = hasLiquid && !isPouring && (isOverflowing || isMicroSeep);
      var lineColor = isPouring ? '#e8c078' : (isLocked ? '#ff4d6d' : '#d47488');
      var bypassRing = lockSt.indexOf('绕') >= 0 || lockSt.indexOf('压缘') >= 0;

      var outerD = 'M 48 86 C 48 76 47 68 38 59 C 29 50 28 33 36 24 C 42 17 50 18 56 20 C 62 18 70 17 76 24 C 84 33 83 50 74 59 C 65 68 64 76 64 86 Q 56 89 48 86 Z';
      var xl = Number((56 - canalHalf).toFixed(1));
      var xr = Number((56 + canalHalf).toFixed(1));
      var bl = Number((56 - canalHalf * 0.9).toFixed(1));
      var br = Number((56 + canalHalf * 0.9).toFixed(1));
      var innerD = 'M ' + xl + ' 66 C 47 59 37 48 39 34 C 41 25 49 24 56 27 C 63 24 71 25 73 34 C 75 48 65 59 ' + xr + ' 66 Q 56 68.5 ' + xl + ' 66 Z';
      var tubeLeftD = 'M 34 30 C 23 23 11 26 9 37 C 8 42 12 45 15 43';
      var tubeRightD = 'M 78 30 C 89 23 101 26 103 37 C 104 42 100 45 97 43';

      var liqSvg = '';
      if (hasLiquid) {
        var visualRatio = Math.max(0.14, ratio);
        var wy = Number((66 - visualRatio * 40).toFixed(1));
        var backWaveD = 'M 0 ' + (wy + 1) + ' Q 15 ' + (wy - 3) + ' 30 ' + (wy + 1) + ' T 60 ' + (wy + 1) + ' T 90 ' + (wy + 1) + ' T 120 ' + (wy + 1) + ' T 150 ' + (wy + 1) + ' T 180 ' + (wy + 1) + ' L 180 104 L 0 104 Z';
        var frontWaveD = 'M 0 ' + wy + ' Q 15 ' + (wy + 3.5) + ' 30 ' + wy + ' T 60 ' + wy + ' T 90 ' + wy + ' T 120 ' + wy + ' T 150 ' + wy + ' T 180 ' + wy + ' L 180 104 L 0 104 Z';
        var crestD = 'M 0 ' + wy + ' Q 15 ' + (wy + 3.5) + ' 30 ' + wy + ' T 60 ' + wy + ' T 90 ' + wy + ' T 120 ' + wy + ' T 150 ' + wy + ' T 180 ' + wy;
        liqSvg = '<g clip-path="url(#' + clipId + ')">' +
          '<path class="ba-womb-wave-back" d="' + backWaveD + '" fill="#e6dfd1" opacity="0.48"/>' +
          '<path class="ba-womb-wave-front" d="' + frontWaveD + '" fill="url(#' + gradId + ')"/>' +
          '<path class="ba-womb-wave-front" d="' + crestD + '" fill="none" stroke="#fff" stroke-width="1.1" opacity="0.6"/>' +
        '</g>';
      }

      var pregSvg = isCurrentlyPreg(preg) ? '<ellipse cx="56" cy="43" rx="12.5" ry="11" fill="none" stroke="#8b92a8" stroke-width="1.1" stroke-dasharray="2.5 2.5" opacity="0.7"/>' : '';
      var lockArcs = (isLocked || stage === '开拓宫颈') ? (
        '<path d="M ' + Number((xl - 3.5).toFixed(1)) + ' 63 Q ' + Number((xl - 1).toFixed(1)) + ' 66 ' + Number((xl - 3).toFixed(1)) + ' 69" fill="none" stroke="' + (isPouring ? '#e8c078' : '#ff4d6d') + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M ' + Number((xr + 3.5).toFixed(1)) + ' 63 Q ' + Number((xr + 1).toFixed(1)) + ' 66 ' + Number((xr + 3).toFixed(1)) + ' 69" fill="none" stroke="' + (isPouring ? '#e8c078' : '#ff4d6d') + '" stroke-width="2.2" stroke-linecap="round"/>'
      ) : '';
      var auditRingSvg = '<ellipse cx="56" cy="83.5" rx="' + Number((canalHalf + 3.4).toFixed(1)) + '" ry="2.2" fill="none" stroke="' + (bypassRing ? '#ff4d6d' : '#7aa2f7') + '" stroke-width="' + (bypassRing ? '1.8' : '1.15') + '" ' + (bypassRing ? 'stroke-dasharray="2.5 1.8" opacity="0.95"' : 'opacity="0.72"') + '/>';
      var pourSvg = isPouring ? '<line x1="56" y1="86" x2="56" y2="60" stroke="#f8f4eb" stroke-width="2.2" stroke-linecap="round" opacity="0.92"/>' : '';
      var dripSvg = dripping ? '<path class="ba-womb-drip" d="M 56 88 C 58.6 92 58.6 94.8 56 94.8 C 53.4 94.8 53.4 92 56 88 Z" fill="#f5f0e6"/>' : '';

      var wombCaption = '未开空宫';
      var wombCapTone = '';
      if (isPouring && (ratio >= 0.85 || mClimax >= 2)) {
        wombCaption = '满溢连灌'; wombCapTone = 'gold';
      } else if (isPouring) {
        wombCaption = '宫内写入'; wombCapTone = 'gold';
      } else if (stage === '宫环锁合') {
        wombCaption = '宫环锁合'; wombCapTone = 'crimson';
      } else if (stage === '初入宫腔') {
        wombCaption = '初入宫腔'; wombCapTone = 'crimson';
      } else if (stage === '开拓宫颈') {
        wombCaption = '扩颈顶入'; wombCapTone = 'crimson';
      } else if (stage === '抵触宫颈') {
        wombCaption = '抵触宫口'; wombCapTone = 'crimson';
      } else if (stage === '前穹窿错位' || stage === '后穹窿错位') {
        wombCaption = stage === '前穹窿错位' ? '前穹窿偏入' : '后穹窿偏入'; wombCapTone = 'crimson';
      } else if (stage === '通道内' || stage === '破处') {
        wombCaption = stage === '破处' ? '初破通道' : '通道推进'; wombCapTone = 'crimson';
      } else if (isOverflowing && !isPouring) {
        wombCaption = '满溢缓渗'; wombCapTone = 'gold';
      } else if (isMicroSeep) {
        wombCaption = '封精微渗'; wombCapTone = 'gold';
      } else if (isSealedDigesting) {
        wombCaption = '封精消化'; wombCapTone = 'gold';
      } else if (isWindowOpen) {
        wombCaption = '高潮微张'; wombCapTone = 'crimson';
      } else if (stage === '退出闭合') {
        wombCaption = isDigestedEmpty ? '消化闭合' : '已退闭合';
      } else if (!isUnopenedText && (openIdx < 5 || isDigestedEmpty)) {
        wombCaption = '消化空宫';
      }
      var capSubParts = [];
      if (isCurrentlyPreg(preg)) capSubParts.push('孕中');
      if (bypassRing) capSubParts.push('绕环');
      var capHtml = '<div class="ba-womb-cap' + (wombCapTone ? ' ' + wombCapTone : '') + '">' + esc(wombCaption) + (capSubParts.length ? '<span class="ba-womb-cap-sub">' + esc(capSubParts.join('·')) + '</span>' : '') + '</div>';

      return '<div class="ba-womb-unit' + (mini ? ' is-mini' : '') + '"><div class="ba-womb-vessel' + (mini ? ' is-mini' : '') + (isPouring ? ' is-pouring' : '') + '" title="子宫实时状态：' + esc(stage) + (uText ? ' · ' + esc(uText) : '') + '">' +
        '<svg viewBox="0 0 112 104" role="img" aria-label="子宫实时状态图标">' +
          '<defs>' +
            '<clipPath id="' + clipId + '"><path d="' + innerD + '"' + rotAttr + '/></clipPath>' +
            '<linearGradient id="' + gradId + '" x1="0" y1="0" x2="0" y2="1">' +
              '<stop offset="0%" stop-color="#fffef9" stop-opacity="0.95"/>' +
              '<stop offset="65%" stop-color="#ece5d8" stop-opacity="0.82"/>' +
              '<stop offset="100%" stop-color="#d4c9b8" stop-opacity="0.58"/>' +
            '</linearGradient>' +
          '</defs>' +
          '<g' + rotAttr + '>' +
            '<path d="' + tubeLeftD + '" fill="none" stroke="' + lineColor + '" stroke-width="1.7" stroke-linecap="round" opacity="0.72"/>' +
            '<path d="' + tubeRightD + '" fill="none" stroke="' + lineColor + '" stroke-width="1.7" stroke-linecap="round" opacity="0.72"/>' +
            '<ellipse cx="18" cy="46" rx="4.2" ry="2.9" transform="rotate(-22 18 46)" fill="rgba(196,30,58,0.16)" stroke="' + lineColor + '" stroke-width="1.2" opacity="0.82"/>' +
            '<ellipse cx="94" cy="46" rx="4.2" ry="2.9" transform="rotate(22 94 46)" fill="rgba(196,30,58,0.16)" stroke="' + lineColor + '" stroke-width="1.2" opacity="0.82"/>' +
            '<path d="' + outerD + '" fill="rgba(196,30,58,0.16)" stroke="' + lineColor + '" stroke-width="' + (isLocked ? '1.8' : '1.5') + '" stroke-linejoin="round"/>' +
            '<path d="' + innerD + '" fill="#141720" stroke="none"/>' +
            '<path d="M ' + xl + ' 66 L ' + bl + ' 87" fill="none" stroke="' + lineColor + '" stroke-width="1.2" opacity="0.68"/>' +
            '<path d="M ' + xr + ' 66 L ' + br + ' 87" fill="none" stroke="' + lineColor + '" stroke-width="1.2" opacity="0.68"/>' +
            pregSvg +
          '</g>' +
          liqSvg +
          '<g' + rotAttr + '>' +
            '<path d="' + innerD + '" fill="none" stroke="' + lineColor + '" stroke-width="' + (isLocked ? '1.5' : '1.1') + '" opacity="' + (isLocked ? '0.95' : '0.62') + '"/>' +
            lockArcs +
            auditRingSvg +
            pourSvg +
            dripSvg +
          '</g>' +
        '</svg></div>' + capHtml + '</div>';
    }
    function buildNpcCardHtml(nm, p, skipMiniWomb, skipPortrait, prevNpc) {
      p = p || {};
      var b = p.体液档案 || {};
      var rpg = resolveFemaleRpg(p);
      var prevFr = prevNpc ? resolveFemaleRpg(prevNpc) : null;
      var fDelta = computeExpDelta(rpg.baseLv, rpg.exp, prevFr ? prevFr.baseLv : null, prevFr ? prevFr.exp : null);
      var meta = [p.级别 && p.级别 !== '无' ? p.级别 : '', p.职务 && p.职务 !== '无' ? p.职务 : '', p.单位 && p.单位 !== '无' ? p.单位 : ''].filter(Boolean).join(' · ') || '体制外/关联人士';
      var trait = b.名器特质 || '未探明';
      var knownTrait = Boolean(trait) && trait !== '未探明' && trait !== '无';
      var squirtTxt = String(b.潮吹体质 || '无');
      var hasSquirt = Boolean(squirtTxt && squirtTxt !== '无' && squirtTxt !== '否');
      var fav = Math.round(Number(p.好感度 || 0));
      var prevFav = (prevNpc && prevNpc.好感度 != null) ? Math.round(Number(prevNpc.好感度)) : fav;
      var dFav = fav - prevFav;
      var favReason = (p.好感变化原因 && p.好感变化原因 !== '无') ? String(p.好感变化原因).trim() : '';

      var miniWombSvg = buildWombSvgHtml({
        stage: b.当前阶段 || '未进入',
        openIdx: b.开宫指数 || 5,
        pos: b.宫位 || '正对',
        preg: rpg.preg,
        uState: b.宫内状态 || '',
        winSt: '',
        lockSt: b.审计环状态 || '',
        mClimax: 0,
        mini: true
      });

      var lvBonusHtml = (rpg.lvBonus > 0 || rpg.pregBonus > 0)
        ? '<span class="ba-lv-bonus" title="装备与孕期带来的临时榨力加成">临时+' + (rpg.lvBonus + rpg.pregBonus) + (rpg.pregBonus > 0 ? '·含孕' : '') + '</span>'
        : '';
      var lvBlock =
        '<div class="ba-lv-row">' +
          '<span class="ba-lv-num">穴内榨力</span>' +
          '<span class="ba-lv-tag ' + rpg.tag.cls + '">' + esc(rpg.tag.text) + '</span>' +
          lvBonusHtml +
          renderBreakBadgeHtml(fDelta) +
        '</div>' +
        renderExpBarHtml(rpg.baseLv, rpg.exp, prevFr ? prevFr.baseLv : null, prevFr ? prevFr.exp : null, '') +
        '<div class="ba-row"><span class="ba-row-k">开宫/阶段</span><div class="ba-row-v" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">' + buildCervixSegs(b.开宫指数) + '<span style="font-size:11px;color:#e2e8f0"><b>' + esc(b.宫位 || '正对') + '</b> · ' + esc(b.当前阶段 || '未进入') + '</span></div></div>' +
        (skipMiniWomb ? '' : '<div class="ba-row"><div class="ba-row-k ba-row-k-womb"><span>宫内/双环</span>' + miniWombSvg + '</div><span class="ba-row-v" style="font-size:11px">' + esc(b.宫内状态 || '未开闭合') + ' ｜ ' + esc(b.审计环状态 || (rpg.isOutside ? '体制外无双环' : '监控双环正常')) + '</span></div>') +
        (rpg.tattoo ? '<div class="ba-tattoo-line"><i class="fa-solid fa-feather-pointed"></i> 自然官纹：' + esc(rpg.tattoo) + '</div>' : '');

      var statsGrid =
        '<div class="ba-stat-grid">' +
          '<div class="ba-stat-box"><div class="ba-stat-k"><span>罩杯规模</span><span class="ba-stat-mult">乳×' + rpg.cupM.toFixed(1) + '</span></div><div class="ba-stat-v">' + esc(rpg.cup) + ' 罩杯</div></div>' +
          '<div class="ba-stat-box"><div class="ba-stat-k"><span>穴深天赋 · ' + rpg.depth.label + '</span><span class="ba-stat-mult">×' + rpg.depth.mult.toFixed(2) + '</span></div><div class="ba-stat-v">' + rpg.holeCm + ' cm</div></div>' +
          '<div class="ba-stat-box"><div class="ba-stat-k"><span>紧致度</span><span class="ba-stat-mult">×' + rpg.tightM.toFixed(2) + '</span></div><div class="ba-stat-v">' + renderHalfStars(rpg.effTight, rpg.tightBonus) + '</div></div>' +
          '<div class="ba-stat-box"><div class="ba-stat-k"><span>敏感度</span><span class="ba-stat-mult">×' + rpg.sensM.toFixed(2) + '</span></div><div class="ba-stat-v">' + renderHalfStars(rpg.effSens, rpg.sensBonus) + '</div></div>' +
          '<div class="ba-stat-box is-wide"><span class="ba-stat-k">连高耐受上限</span><span class="ba-stat-v"><b>' + rpg.maxClimax + '</b> 次（跨大阶+1）</span></div>' +
        '</div>';

      var chipsHtml = '';
      chipsHtml += '<span class="ba-pill ' + (knownTrait ? 'trait' : 'trait-unknown') + '">' + esc(knownTrait ? ('名器 · ' + trait) : '名器未探明（入穴揭晓）') + '</span>';
      if (hasSquirt) chipsHtml += '<span class="ba-pill squirt"><i class="fa-solid fa-water"></i> ' + esc(squirtTxt) + '</span>';
      for (var m = 0; m < rpg.milestones.length; m++) {
        chipsHtml += '<span class="ba-mile-chip"><i class="fa-solid fa-award"></i> ' + esc(rpg.milestones[m]) + '</span>';
      }
      var talentBlock = '<div class="ba-talent-row">' + chipsHtml + '</div>';

      var eqHtml = '';
      if (rpg.hasAnyEq) {
        eqHtml = '<div class="ba-eq-sec"><div class="ba-eq-hd"><i class="fa-solid fa-gem"></i> ' + (rpg.isOutside ? '五阶展示装备栏（体制外5格 · 仅肛塞/敏感体饰加属性）' : '五阶展示装备栏（体制内6格 · 仅肛塞/敏感体饰加属性）') + '</div><div class="ba-eq-grid">';
        for (var e = 0; e < rpg.eqList.length; e++) {
          var slotObj = rpg.eqList[e];
          var it = slotObj.item;
          if (it) {
            eqHtml += '<div class="ba-eq-slot ' + it.tier.cls + '" title="' + esc(it.name + (it.fx ? ' | ' + it.fx : '')) + '">' +
              '<div class="ba-eq-top"><span class="ba-eq-slot-lbl">' + esc(slotObj.slot) + '</span><span class="ba-eq-tier">' + esc(it.tier.lbl) + '</span></div>' +
              '<div class="ba-eq-name">' + esc(it.name) + '</div>' +
              (it.fx ? '<div class="ba-eq-fx">' + esc(it.fx) + '</div>' : '') +
            '</div>';
          } else {
            eqHtml += '<div class="ba-eq-slot"><div class="ba-eq-top"><span class="ba-eq-slot-lbl">' + esc(slotObj.slot) + '</span></div><div class="ba-eq-name" style="color:#64748b">未装配</div></div>';
          }
        }
        eqHtml += '</div></div>';
      } else if (rpg.legacyDesc) {
        eqHtml = '<div class="ba-eq-sec"><div class="ba-eq-hd"><i class="fa-solid fa-gem"></i> 旧档配饰（待AI同步升级为结构化装备栏）</div><div class="ba-row-v" style="font-size:11px;color:#cbd5e1">' + esc(rpg.legacyDesc) + '</div></div>';
      }

      var cardHd =
        '<div class="ba-card-hd">' +
          '<div class="ba-npc-title"><span class="ba-npc-name">' + esc(nm) + '</span><span class="ba-npc-meta">' + esc(meta) + '</span></div>' +
          '<div class="ba-rel-pills">' +
            '<span class="ba-rel-pill">好感 <b>' + fav + '</b>' + (dFav !== 0 ? '<span class="ba-rel-delta ' + (dFav > 0 ? 'up' : 'dn') + '">' + (dFav > 0 ? '+' : '') + dFav + '</span>' : '') + '</span>' +
            (favReason ? '<span class="ba-fav-reason" title="' + esc(favReason) + '">' + esc(favReason) + '</span>' : '') +
            (isNonEmptyPreg(rpg.preg) ? '<span class="ba-pill preg">' + esc(rpg.preg) + '</span>' : '') +
            '<button type="button" class="ba-edit-btn ba-card-edit-btn" data-edit-npc="' + esc(nm) + '">编辑</button>' +
          '</div>' +
        '</div>';

      var topSection = skipPortrait
        ? lvBlock
        : ('<div class="ba-card-top-split">' + buildPortraitBoxHtml(nm, meta, false) + '<div class="ba-card-top-right">' + lvBlock + '</div></div>');

      return '<div class="ba-card">' + cardHd + '<div class="ba-card-bd">' + topSection + statsGrid + talentBlock + eqHtml + '</div></div>';
    }
    function updateLiveCollabPanel(stat, selfLen, selfWidth, selfSemen, npcs, prevStat) {
      var collab = (stat && stat.当前协作) || {};
      var prevCollab = (prevStat && prevStat.当前协作) || null;
      var prevNpcs = (prevStat && prevStat.人物库 && typeof prevStat.人物库 === 'object') ? prevStat.人物库 : {};
      var pr = resolveProtagRpg(stat);
      var isLive = !!collab.进行中;
      var partner = (collab.对象 && collab.对象 !== '无') ? collab.对象 : '';
      var subPartners = Array.isArray(collab.副终端列表) ? collab.副终端列表.filter(function (x) { return x && x !== '无'; }) : [];
      var npc = partner && npcs[partner] ? npcs[partner] : null;
      var body = npc && npc.体液档案 ? npc.体液档案 : {};
      var fRpg = npc ? resolveFemaleRpg(npc) : null;

      var stage = collab.当前阶段 || (body.当前阶段 && body.当前阶段 !== '未进入' ? body.当前阶段 : '未进入');
      var depth = Math.max(0, Number(collab.进入深度cm || 0));
      var canal = Number(collab.当前穴深cm || body.基础穴长cm || 0);
      var outLen = collab.外露余长cm != null && Number(collab.进入深度cm || 0) > 0 ? Math.max(0, Number(collab.外露余长cm)) : Math.max(0, Number((selfLen - depth).toFixed(1)));
      var diffCm = canal > 0 ? (selfLen - canal) : 0;
      var angle = (collab.宫位角度 && collab.宫位角度 !== '无') ? collab.宫位角度 : (body.宫位 || '未测');
      var lube = collab.润滑状态 || '未开始';
      var lockSt = collab.绕锁状态 || '正常经环';
      var geneSt = collab.遗传夹带 || '纯公务编码';
      var winSt = collab.宫口窗 || '闭合紧韧';
      var afterSt = collab.余韵态 || '常态';
      var coop = Math.max(0, Math.min(100, Math.round(Number(collab.临场配合度 != null ? collab.临场配合度 : 60))));
      var dangerSt = (collab.险情状态 && collab.险情状态 !== '无') ? collab.险情状态 : '常态';
      var docSettle = isEmptySettleVal(collab.成稿结算) ? '' : String(collab.成稿结算).trim();
      var expSettle = isEmptySettleVal(collab.蕴养结算) ? '' : String(collab.蕴养结算).trim();

      var mEdge = Math.max(0, Math.min(4, Math.round(Number(collab.男方回查级数 || 0))));
      var fEdge = Math.max(0, Math.min(4, Math.round(Number(collab.女方回查级数 || 0))));
      if (!isLive || stage === '未进入' || stage === '退出闭合') { mEdge = 0; fEdge = 0; }
      else if (prevCollab && prevCollab.对象 && prevCollab.对象 !== '无' && prevCollab.对象 !== partner) {
        if (mEdge > 0 && Number(prevCollab.男方回查级数 || 0) === mEdge) mEdge = 0;
        if (fEdge > 0 && Number(prevCollab.女方回查级数 || 0) === fEdge) fEdge = 0;
      }
      var mPl = Math.max(0, Math.min(100, Number(collab.男方快感 || 0)));
      var fPl = Math.max(0, Math.min(100, Number(collab.女方快感 || 0)));
      var mClimax = Math.max(0, Number(collab.男方高潮次数 || 0));
      var fClimax = Math.max(0, Number(collab.女方高潮次数 || 0));

      var dot = baRoot.querySelector('.ba-live-dot');
      if (dot) dot.classList.toggle('on', isLive);

      var livePort = baRoot.querySelector('.ba-live-portrait-slot');
      if (livePort) {
        var hasLp = !!(partner && getSharedAvatar(partner));
        livePort.className = 'ba-live-portrait-slot' + (isLive ? ' is-live' : '') + (hasLp ? '' : ' is-empty');
        livePort.setAttribute('data-portrait-mode', 'avatar');
        if (partner) livePort.setAttribute('data-portrait-npc', partner); else livePort.removeAttribute('data-portrait-npc');
        livePort.innerHTML = buildLiveAvatarHtml(partner);
      }

      setTextIfChanged(baRoot.querySelector('.ba-live-name'), partner ? (partner + (subPartners.length ? (' + ' + subPartners.join('、')) : '')) : '暂无进行中协作');

      var statusEl = baRoot.querySelector('.ba-live-status');
      if (statusEl) {
        statusEl.className = 'ba-pill ba-live-status' + (isLive ? ' live' : '');
        setTextIfChanged(statusEl, isLive ? (subPartners.length ? '多P联合会签' : '协作进行中') : (stage === '退出闭合' ? '已收工闭合' : '待命中'));
      }

      var traitEl = baRoot.querySelector('.ba-live-trait');
      if (traitEl) {
        var tr = body.名器特质 || '';
        traitEl.style.display = '';
        if (partner && tr && tr !== '未探明' && tr !== '无') {
          traitEl.className = 'ba-pill trait ba-live-trait';
          setTextIfChanged(traitEl, '名器 · ' + tr);
        } else if (partner) {
          traitEl.className = 'ba-pill trait-unknown ba-live-trait';
          setTextIfChanged(traitEl, '名器 · 未探明（入穴揭晓）');
        } else {
          traitEl.className = 'ba-pill trait-unknown ba-live-trait';
          setTextIfChanged(traitEl, '名器 · 待绑定对象');
        }
      }
      var fMaxClimax = fRpg ? fRpg.maxClimax : Math.max(2, Math.min(15, Math.round(Number(body.连高耐受 || 3))));
      var squirtEl = baRoot.querySelector('.ba-live-squirt');
      if (squirtEl) {
        var sq = String(body.潮吹体质 || '');
        var hasSq = Boolean(partner && sq && sq !== '无' && sq !== '否');
        squirtEl.style.display = hasSq ? '' : 'none';
        if (hasSq) squirtEl.innerHTML = '<i class="fa-solid fa-water"></i> ' + esc(sq.indexOf('潮吹') >= 0 ? sq : ('潮吹 · ' + sq));
      }

      var metaText = '尚未绑定当前协作人物 · 触发写文、汇报、公考双半场、酒局公开落账或破宫审档时自动接入';
      if (partner) {
        var npcMeta = npc ? [npc.级别 && npc.级别 !== '无' ? npc.级别 : '', npc.职务 && npc.职务 !== '无' ? npc.职务 : '', npc.单位 && npc.单位 !== '无' ? npc.单位 : ''].filter(Boolean).join(' · ') : '';
        var matter = (collab.事项 && collab.事项 !== '无') ? collab.事项 : '公务体液协作';
        metaText = (npcMeta ? npcMeta + ' ｜ ' : '') + '当前事务：' + matter;
      }
      setTextIfChanged(baRoot.querySelector('.ba-live-meta'), metaText);

      var coopBox = baRoot.querySelector('.ba-coop-card');
      if (coopBox) {
        var coopCls = coop >= 90 ? 't-max' : (coop >= 60 ? 't-good' : (coop >= 30 ? 't-mid' : 't-danger'));
        var coopDesc = coop >= 90 ? '竭诚托举 · 免疫阶差' : (coop >= 60 ? '顺势协作' : (coop >= 30 ? '端架紧口 · 开宫+1' : '敌意绞榨 · 开宫+2'));
        var clashText = '我方 <b>' + esc(pr.tag.text) + '</b>';
        if (fRpg) {
          clashText += ' vs 主端 <b>' + esc(partner) + ' Lv.' + fRpg.effLv + '</b>';
          if (subPartners.length) {
            var subSum = [];
            for (var spIdx = 0; spIdx < subPartners.length; spIdx++) {
              var sn = subPartners[spIdx];
              var sNpc = npcs[sn];
              var sLv = sNpc ? resolveFemaleRpg(sNpc).effLv : '?';
              subSum.push(esc(sn) + ' Lv.' + sLv);
            }
            clashText += ' + 副端 [' + subSum.join(' / ') + ']';
          }
        }
        var settleHtml = (docSettle || expSettle)
          ? '<div class="ba-settle-bar">' +
              (docSettle ? '<span class="ba-settle-pill"><i class="fa-solid fa-scroll"></i> ' + esc(docSettle) + '</span>' : '') +
              (expSettle ? '<span class="ba-settle-pill exp"><i class="fa-solid fa-arrow-trend-up"></i> ' + esc(expSettle) + '</span>' : '') +
            '</div>'
          : '';
        var rawReason = (collab.配合度变化原因 && collab.配合度变化原因 !== '无') ? String(collab.配合度变化原因).trim() : '';
        var prevReason = (prevCollab && prevCollab.配合度变化原因 && prevCollab.配合度变化原因 !== '无') ? String(prevCollab.配合度变化原因).trim() : '';
        var prevCoop = coop;
        if (partner && prevCollab && prevCollab.对象 === partner && prevCollab.临场配合度 != null) {
          prevCoop = Math.max(0, Math.min(100, Math.round(Number(prevCollab.临场配合度))));
        } else if (partner && rawReason && coop !== 60) {
          prevCoop = 60;
        }
        var dCoop = coop - prevCoop;
        var showReason = (rawReason && (dCoop !== 0 || rawReason !== prevReason)) ? rawReason : '';
        var reasonFmt = showReason ? ((/^[（(].*[）)]$/.test(showReason)) ? showReason : ('（' + showReason + '）')) : '';
        var coopDeltaChip = dCoop > 0
          ? '<span class="ba-coop-delta is-up">+' + dCoop + '</span>'
          : (dCoop < 0 ? '<span class="ba-coop-delta is-down">' + dCoop + '</span>' : '');
        var coopTrackHtml = dCoop > 0
          ? '<div class="ba-coop-fill ' + coopCls + '" style="width:' + prevCoop + '%"></div><div class="ba-coop-gain" style="left:' + prevCoop + '%;width:' + dCoop + '%"></div>'
          : (dCoop < 0
            ? '<div class="ba-coop-fill ' + coopCls + '" style="width:' + coop + '%"></div><div class="ba-coop-loss" style="left:' + coop + '%;width:' + Math.abs(dCoop) + '%"></div>'
            : '<div class="ba-coop-fill ' + coopCls + '" style="width:' + coop + '%"></div>');
        var reasonHtml = reasonFmt ? '<div class="ba-coop-reason' + (dCoop < 0 ? ' is-down' : '') + '">' + esc(reasonFmt) + '</div>' : '';
        coopBox.innerHTML =
          '<div class="ba-coop-hd"><span><i class="fa-solid fa-handshake"></i> 临场配合度 <b>' + coop + '%</b>' + coopDeltaChip + ' · ' + esc(coopDesc) + '</span>' +
            '<span class="ba-chip' + (dangerSt.indexOf('险情') >= 0 ? ' warn' : (dangerSt.indexOf('反杀') >= 0 ? ' gold' : '')) + '">险情：' + esc(dangerSt) + '</span></div>' +
          reasonHtml +
          '<div class="ba-coop-track">' + coopTrackHtml + '</div>' +
          '<div class="ba-clash-row">' + clashText + '</div>' +
          (function () {
            if (!fRpg) return '';
            var subEff = [], subBare = [];
            for (var si = 0; si < subPartners.length; si++) {
              var sNpc = npcs[subPartners[si]];
              if (sNpc) {
                var sr = resolveFemaleRpg(sNpc);
                subEff.push(sr.effLv);
                subBare.push(sr.baseLv);
              }
            }
            var trK = Boolean(body.名器特质 && body.名器特质 !== '未探明' && body.名器特质 !== '无');
            var sqK = Boolean(body.潮吹体质 && body.潮吹体质 !== '无' && body.潮吹体质 !== '否');
            var dp = computeRpg25DocPreview({
              maleLv: pr.lv, femaleLv: fRpg.effLv, femaleBareLv: fRpg.baseLv,
              subLevels: subEff, subBareLevels: subBare, isMulti: subEff.length >= 2,
              mode: 'breach', climax: fClimax, hasMeiki: trK, hasSquirt: sqK,
              emptySlot: pr.cur <= 0
            });
            var ep = computeRpg25ExpPreview({
              mode: 'breach', climax: fClimax,
              shallowWomb: fRpg.holeCm > 0 && fRpg.holeCm <= 7.5,
              hasMeiki: trK, hasSquirt: sqK,
              overflow: String(body.宫内状态 || '').indexOf('满溢') >= 0,
              moldMult: pr.moldInfo ? pr.moldInfo.mult : 1.10
            });
            var lvDiff = pr.lv - fRpg.effLv;
            var domTxt = lvDiff >= 10 ? '主角主导（控腰不许停）' : (lvDiff <= -10 ? '女方强势（反客为主反榨）' : '势均力敌（按人设拉扯）');
            return '<div class="ba-calc-preview">' +
              '<span><i class="fa-solid fa-calculator"></i> 破宫预演：成稿<b>' + dp.score + '分</b>（' + esc(dp.tierLabel) + '·封顶' + dp.cap + '）</span>' +
              '<span>｜ 预计蕴养：女<b>+' + ep.femaleExp + '</b> · 主<b>+' + ep.maleExp + '</b>（倒膜×' + (pr.moldInfo ? pr.moldInfo.mult.toFixed(2) : '1.10') + '）</span>' +
              '<span class="ba-dom-tag">' + esc(domTxt) + '</span>' +
            '</div>';
          })() +
          settleHtml;
      }

      var lockChip = baRoot.querySelector('.ba-chip-lock');
      if (lockChip) {
        lockChip.className = 'ba-chip ba-chip-lock' + (lockSt.indexOf('绕') >= 0 ? ' warn' : '');
        setTextIfChanged(lockChip, '审计路径：' + lockSt);
      }
      var geneChip = baRoot.querySelector('.ba-chip-gene');
      if (geneChip) {
        geneChip.className = 'ba-chip ba-chip-gene' + (geneSt.indexOf('遗传') >= 0 ? ' gold' : '');
        setTextIfChanged(geneChip, '遗传夹带：' + geneSt);
      }
      var winChip = baRoot.querySelector('.ba-chip-window');
      if (winChip) {
        winChip.className = 'ba-chip ba-chip-window' + ((winSt.indexOf('微张') >= 0 || winSt.indexOf('锁合') >= 0) ? ' pulse' : '');
        setTextIfChanged(winChip, '宫口窗：' + winSt);
      }
      var afterChip = baRoot.querySelector('.ba-chip-afterglow');
      if (afterChip) {
        afterChip.className = 'ba-chip ba-chip-afterglow' + (afterSt.indexOf('过载') >= 0 ? ' warn' : (afterSt.indexOf('连发') >= 0 ? ' gold' : ''));
        setTextIfChanged(afterChip, '余韵态：' + afterSt);
      }
      var edgeChip = baRoot.querySelector('.ba-chip-edge');
      if (edgeChip) {
        edgeChip.className = 'ba-chip ba-chip-edge' + (fEdge >= 4 || mEdge >= 4 ? ' pulse' : ((fEdge > 0 || mEdge > 0) ? ' gold' : ''));
        setTextIfChanged(edgeChip, '寸止：女 ' + fEdge + '/4 · 男 ' + mEdge + '/4');
      }

      var wombSlot = baRoot.querySelector('.ba-live-womb-slot');
      if (wombSlot) {
        wombSlot.innerHTML = buildWombSvgHtml({
          stage: stage,
          openIdx: body.开宫指数 || 5,
          pos: angle !== '未测' ? angle : '正对',
          preg: normalizePregState(body.孕期状态),
          uState: body.宫内状态 || '',
          winSt: winSt,
          lockSt: lockSt,
          mClimax: mClimax,
          mini: false
        });
      }

      var stText = STAGE_TEXT[stage] || stage;
      var stageMain = baRoot.querySelector('.ba-live-stage-main');
      if (stageMain) stageMain.innerHTML = '<b>' + esc(depth) + ' / ' + esc(selfLen) + ' cm</b> · ' + esc(stText);

      var metricsBox = baRoot.querySelector('.ba-live-metrics');
      if (metricsBox) {
        var diffTxt = canal > 0 ? ((diffCm >= 0 ? '+' : '') + diffCm.toFixed(1) + ' cm') : '未测';
        metricsBox.innerHTML =
          '<span class="ba-chip">当前穴深 <b>' + (canal > 0 ? esc(canal) + 'cm' : '未测') + '</b></span>' +
          '<span class="ba-chip">穴外余长 <b>' + esc(outLen) + 'cm</b></span>' +
          '<span class="ba-chip gold">尺差对比 <b>' + esc(diffTxt) + '</b></span>' +
          '<span class="ba-chip">宫位 <b>' + esc(angle) + '</b></span>' +
          '<span class="ba-chip">润滑 <b>' + esc(lube) + '</b></span>';
      }

      var br = BRANCHES[stage] || null;
      var idx = br ? -1 : (STAGE_TO_IDX[stage] != null ? STAGE_TO_IDX[stage] : 0);
      var fillT = br ? br.forkT : railT(idx);
      var fillEl = baRoot.querySelector('.ba-rail-fill');
      if (fillEl) fillEl.style.clipPath = 'inset(0 ' + (100 - fillT * 100).toFixed(2) + '% 0 0)';
      var nodes = baRoot.querySelectorAll('.ba-rail-node');
      for (var n = 0; n < nodes.length; n++) {
        var ni = Number(nodes[n].getAttribute('data-idx'));
        nodes[n].classList.toggle('is-passed', br ? (railT(ni) <= br.forkT) : (ni < idx));
        nodes[n].classList.toggle('is-current', !br && ni === idx);
      }
      var brEls = baRoot.querySelectorAll('[data-branch]');
      for (var bx = 0; bx < brEls.length; bx++) {
        brEls[bx].classList.toggle('is-lit', brEls[bx].getAttribute('data-branch') === stage);
      }
      var orb = baRoot.querySelector('.ba-rail-orb');
      if (orb) {
        var ox = br ? ((br.forkT * RAIL.viewW + br.tip[0] * 3.2) / RAIL.viewW) * 100 : (railT(idx) * 100);
        var oy = br ? (railY(br.forkT) + br.tip[1]) : railY(railT(idx));
        orb.style.left = ox.toFixed(2) + '%';
        orb.style.top = oy.toFixed(2) + '%';
        orb.classList.toggle('is-cervix', !br && idx >= 4);
      }

      setTextIfChanged(baRoot.querySelector('.ba-male-val'), mPl + '% · 高潮 ' + mClimax + ' 次' + (mEdge > 0 ? ' · 寸止 ' + mEdge + '/4' : ''));
      setTextIfChanged(baRoot.querySelector('.ba-female-val'), fPl + '% · 高潮 ' + fClimax + '/' + fMaxClimax + ' 次' + (fEdge > 0 ? ' · 寸止 ' + fEdge + '/4' : ''));
      var mFill = baRoot.querySelector('.ba-gauge-fill.male');
      var fFill = baRoot.querySelector('.ba-gauge-fill.female');
      if (mFill) mFill.style.width = mPl + '%';
      if (fFill) fFill.style.width = fPl + '%';
      setTextIfChanged(baRoot.querySelector('.ba-male-note'), selfLen + ' × ' + selfWidth + ' cm · 精元 ' + pr.cur + '/' + pr.cap + ' · ' + selfSemen);
      var femNote = '高潮倍率线性累加无封顶（受连高耐受上限约束）；高潮后 15秒–2分钟开启宫口微张黄金窗';
      if (afterSt.indexOf('求终') >= 0 || afterSt.indexOf('过载') >= 0 || fClimax >= fMaxClimax) femNote = '已抵连高耐受上限（' + fMaxClimax + '次）：极敏求终 · ' + ((pr.lv - (fRpg ? fRpg.effLv : 0)) >= 10 ? '主角可强制不许停' : (((fRpg ? fRpg.effLv : 0) - pr.lv) >= 10 ? '女方将反客为主强榨' : '按人设加大吸力催终'));
      else if (fEdge >= 4) femNote = '已达 4 级极限寸止：此刻重启深抽即可引爆井喷润色高潮！';
      else if (winSt.indexOf('微张') >= 0) femNote = '宫口微张黄金窗激活：开宫门槛临时 -1 级，可顺势破入！';
      else if (fEdge > 0) femNote = '寸止蓄力中（' + fEdge + '/4）：敏感度逐级拉升';
      setTextIfChanged(baRoot.querySelector('.ba-female-note'), femNote);

      var targetBox = baRoot.querySelector('.ba-live-target-box');
      if (targetBox) {
        if (partner && npc) {
          targetBox.innerHTML = buildNpcCardHtml(partner, npc, true, true, prevNpcs[partner]);
        } else {
          targetBox.innerHTML = '<div class="ba-empty">当前暂未锁定协作对象，待触发性爱写文、汇报、公考双半场、酒局公开落账或破宫审档后，此处将联动显示她的 RPG 2.5 面板。</div>';
        }
      }
    }
    function updateBaDynamicParts(force) {
      if (!baRoot || !baInitialized) return;
      var stat = readStatData();
      var prevStat = readPrevStatData();
      var prevNpcs = (prevStat && prevStat.人物库 && typeof prevStat.人物库 === 'object') ? prevStat.人物库 : {};
      var prevPrSig = prevStat ? JSON.stringify(resolveProtagRpg(prevStat)) : '';
      var prevCollabSig = prevStat && prevStat.当前协作 ? JSON.stringify([prevStat.当前协作.对象, prevStat.当前协作.临场配合度, prevStat.当前协作.配合度变化原因]) : '';
      renderHeaderPill(stat);

      var pr = resolveProtagRpg(stat);
      var selfLen = pr.len;
      var selfWidth = pr.wid;
      var selfSemen = pr.semen;

      var collab = (stat && stat.当前协作) || {};
      var nowLive = !!collab.进行中;
      if (state.lastLiveFlag === false && nowLive === true) state.tab = 'live';
      state.lastLiveFlag = nowLive;

      var npcs = (stat && stat.人物库 && typeof stat.人物库 === 'object') ? stat.人物库 : {};
      var names = Object.keys(npcs).filter(function (n) { return n && n !== '无' && npcs[n] && npcs[n].体液档案 && npcs[n].性别 !== '男'; });

      var livePartner = (collab && collab.对象 && collab.对象 !== '无') ? collab.对象 : '';
      var liveAv = livePartner ? getSharedAvatar(livePartner) : '';
      var liveAvSig = liveAv ? (liveAv.length + ':' + liveAv.slice(-24)) : '';
      var prevNpcSig = prevStat ? JSON.stringify(Object.keys(prevNpcs).map(function (n) { var pb = prevNpcs[n] && prevNpcs[n].体液档案; return pb ? [n, pb.穴内榨力, pb.榨力经验] : [n]; })) : '';
      var sig = prevPrSig + '##' + prevCollabSig + '##' + prevNpcSig + '##' + liveAvSig + '##' + portraitVer + '##' + state.tab + '##' + JSON.stringify(pr) + '##' + JSON.stringify(collab) + '##' + state.filter + '##' + JSON.stringify(names.map(function (n) { return [n, npcs[n].职务, npcs[n].级别, npcs[n].好感度, npcs[n].好感变化原因, npcs[n].体液档案]; }));
      if (!force && sig === lastDataSig) return;
      lastDataSig = sig;

      var tabBtns = baRoot.querySelectorAll('.ba-subtab');
      for (var tb = 0; tb < tabBtns.length; tb++) tabBtns[tb].classList.toggle('active', tabBtns[tb].getAttribute('data-tab') === state.tab);
      var panes = baRoot.querySelectorAll('.ba-tab-pane');
      for (var pn = 0; pn < panes.length; pn++) panes[pn].classList.toggle('active', panes[pn].getAttribute('data-pane') === state.tab);

      updateLiveCollabPanel(stat, selfLen, selfWidth, selfSemen, npcs, prevStat);

      var traitCnt = 0, pregCnt = 0;
      for (var c = 0; c < names.length; c++) {
        var bf = npcs[names[c]].体液档案 || {};
        if (bf.名器特质 && bf.名器特质 !== '未探明' && bf.名器特质 !== '无') traitCnt++;
        if (isNonEmptyPreg(bf.孕期状态)) pregCnt++;
      }

      setTextIfChanged(baRoot.querySelector('.ba-val-size'), selfLen + ' × ' + selfWidth + ' cm');
      setTextIfChanged(baRoot.querySelector('.ba-val-lv-note'), pr.tag.text + ' · 尺寸×' + sizeMult(selfLen).toFixed(1));
      var staminaSlot = baRoot.querySelector('.ba-val-stamina');
      if (staminaSlot) staminaSlot.innerHTML = '<b>' + pr.cur + '/' + pr.cap + '</b> ' + renderStaminaDots(pr.cur, pr.cap);
      var parsedMold = parseEquipEntry(pr.mold);
      var parsedMoldT = parseMoldTier(pr.mold);
      setTextIfChanged(baRoot.querySelector('.ba-val-mold'), parsedMoldT.tier.lbl + ' · ' + parsedMoldT.name);
      setTextIfChanged(baRoot.querySelector('.ba-val-mold-note'), parsedMoldT.fx + ' · 无需锁套');
      setTextIfChanged(baRoot.querySelector('.ba-val-count'), names.length);
      setTextIfChanged(baRoot.querySelector('.ba-note-split'), '已探名器 ' + traitCnt + ' · 已育/孕中/产后 ' + pregCnt);

      var grid = baRoot.querySelector('.ba-card-grid');
      if (!grid) return;

      var cardsHtml = '';
      for (var i = 0; i < names.length; i++) {
        var nm = names[i];
        var p = npcs[nm] || {};
        var b = p.体液档案 || {};
        if (state.filter === 'opened' && Number(b.开宫指数 || 5) >= 5 && (!b.当前阶段 || b.当前阶段 === '未进入')) continue;
        if (state.filter === 'trait' && (!b.名器特质 || b.名器特质 === '未探明' || b.名器特质 === '无')) continue;
        if (state.filter === 'preg' && !isNonEmptyPreg(b.孕期状态)) continue;
        cardsHtml += buildNpcCardHtml(nm, p, false, false, prevNpcs[nm]);
      }
      if (!cardsHtml) cardsHtml = '<div class="ba-empty">当前筛选下暂无女性宫档记录，与女性人物展开互动后自动收录。</div>';
      grid.innerHTML = cardsHtml;
      var edBtns = grid.querySelectorAll('.ba-card-edit-btn');
      for (var eb = 0; eb < edBtns.length; eb++) {
        (function (btn) {
          btn.onclick = function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            openStatEditorModal('female', btn.getAttribute('data-edit-npc'));
          };
        })(edBtns[eb]);
      }
    }

    function syncDrawerPhys(stat, prevStat) {
      var body = q('.drawer-container .drawer-body');
      var hdr = q('.drawer-container .drawer-header');
      var old = body ? body.querySelector('.ba-drawer-phys') : q('.ba-drawer-phys');
      if (!body || !hdr || body.classList.contains('editing')) {
        if (old) old.remove();
        return;
      }
      var npcs = (stat && stat.人物库 && typeof stat.人物库 === 'object') ? stat.人物库 : {};
      var hTxt = hdr.textContent || '';
      var matched = '';
      var keys = Object.keys(npcs);
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i];
        if (k && k !== '无' && hTxt.indexOf(k) >= 0 && k.length > matched.length) matched = k;
      }
      var p = matched ? npcs[matched] : null;
      var b = p && p.体液档案;
      if (!p || !b || typeof b !== 'object') {
        if (old) old.remove();
        return;
      }
      var prevP = (prevStat && prevStat.人物库 && prevStat.人物库[matched]) || null;
      var prevB = prevP && prevP.体液档案;
      var prevDSig = prevB ? JSON.stringify([prevB.肉棒火候, prevB.火候经验, prevB.穴内榨力, prevB.榨力经验]) : '';
      var dSig = matched + '##' + p.性别 + '##' + prevDSig + '##' + JSON.stringify(b);
      if (old && old.getAttribute('data-ba-sig') === dSig) return;
      var box = old || document.createElement('div');
      box.className = 'ba-drawer-phys';
      box.setAttribute('data-ba-sig', dSig);
      if (p.性别 === '男') {
        var mr = resolveMaleRpg(p);
        var prevMr = prevP ? resolveMaleRpg(prevP) : null;
        var mDelta = computeExpDelta(mr.lv, mr.exp, prevMr ? prevMr.lv : null, prevMr ? prevMr.exp : null);
        var pct = Math.max(8, Math.min(100, Math.round((mr.len / 12) * 100)));
        box.innerHTML =
          '<div class="ba-drawer-phys-hd"><span><i class="fa-solid fa-ruler-horizontal"></i> 肉棒火候档案（男性无装备栏）</span><button type="button" class="ba-drawer-jump ba-drawer-av-btn">调头像</button><button type="button" class="ba-drawer-jump ba-drawer-edit-btn">编辑变量</button><span class="ba-lv-tag ' + mr.tag.cls + '">' + esc(mr.tag.text) + '</span>' + renderBreakBadgeHtml(mDelta) + '</div>' +
          renderExpBarHtml(mr.lv, mr.exp, prevMr ? prevMr.lv : null, prevMr ? prevMr.exp : null, '') +
          '<div class="ba-row"><span class="ba-row-k">勃起尺寸</span><div class="ba-row-v" style="display:flex;align-items:center;gap:8px"><b>' + (mr.len > 0 ? (mr.len + (mr.wid > 0 ? '×' + mr.wid : '') + ' cm') : '未测') + '</b><div class="ba-male-bar"><div class="ba-male-fill" style="width:' + pct + '%"></div></div><span style="font-size:10px;color:var(--color-text-muted)">/12cm常规上限</span></div></div>' +
          '<div class="ba-row"><span class="ba-row-k">温养倒膜</span><span class="ba-row-v">' + esc(mr.mold) + '</span></div>' +
          '<div class="ba-row"><span class="ba-row-k">长袍/体能</span><span class="ba-row-v">' + esc(mr.robe) + ' ｜ ' + esc(mr.staminaText) + '</span></div>';
      } else {
        var fr = resolveFemaleRpg(p);
        var prevFrD = prevP ? resolveFemaleRpg(prevP) : null;
        var fDeltaD = computeExpDelta(fr.baseLv, fr.exp, prevFrD ? prevFrD.baseLv : null, prevFrD ? prevFrD.exp : null);
        var tr = b.名器特质 || '未探明';
        var sq = b.潮吹体质 && b.潮吹体质 !== '无' ? ' ｜ ' + b.潮吹体质 : '';
        box.innerHTML =
          '<div class="ba-drawer-phys-hd"><span><i class="fa-solid fa-droplet"></i> RPG 2.5 宫档摘要</span><button type="button" class="ba-drawer-jump ba-drawer-av-btn">调头像</button><button type="button" class="ba-drawer-jump ba-drawer-edit-btn">编辑变量</button><button type="button" class="ba-drawer-jump ba-drawer-go-ba">查看完整宫档</button></div>' +
          '<div class="ba-lv-row"><span class="ba-lv-num">穴内榨力</span><span class="ba-lv-tag ' + fr.tag.cls + '">' + esc(fr.tag.text) + '</span>' + ((fr.lvBonus + fr.pregBonus) > 0 ? '<span class="ba-lv-bonus" title="装备与孕期带来的临时榨力加成">临时+' + (fr.lvBonus + fr.pregBonus) + (fr.pregBonus > 0 ? '·含孕' : '') + '</span>' : '') + renderBreakBadgeHtml(fDeltaD) + '</div>' +
          renderExpBarHtml(fr.baseLv, fr.exp, prevFrD ? prevFrD.baseLv : null, prevFrD ? prevFrD.exp : null, '') +
          '<div class="ba-row"><span class="ba-row-k">五维体征</span><span class="ba-row-v">' + esc(fr.cup) + '罩杯(×' + fr.cupM.toFixed(1) + ') · ' + fr.holeCm + 'cm(' + fr.depth.label + ') · 紧' + fr.effTight.toFixed(1) + '★ · 敏' + fr.effSens.toFixed(1) + '★ · 连高' + fr.maxClimax + '</span></div>' +
          '<div class="ba-row"><span class="ba-row-k">名器潮吹</span><span class="ba-row-v">' + esc(tr) + esc(sq) + '</span></div>' +
          (fr.tattoo ? '<div class="ba-row"><span class="ba-row-k">自然官纹</span><span class="ba-row-v">' + esc(fr.tattoo) + '</span></div>' : '');
        var goBaBtn = box.querySelector('.ba-drawer-go-ba');
        if (goBaBtn) goBaBtn.onclick = function () {
          var cl = q('.drawer-container .drawer-close');
          if (cl) cl.click();
          openBaView();
        };
      }
      var avBtn = box.querySelector('.ba-drawer-av-btn');
      if (avBtn) avBtn.onclick = function () { openPortraitModal(matched, '', 'avatar'); };
      var deBtn = box.querySelector('.ba-drawer-edit-btn');
      if (deBtn) deBtn.onclick = function () { openStatEditorModal(p.性别 === '男' ? 'male' : 'female', matched); };
      if (!box.parentNode) body.insertBefore(box, body.firstChild);
      hideLegacyTrustRows(body);
      syncVueAvatars(stat);
    }

    var ulogFilter = 'all';
    function isEmptySettleVal(s) {
      var v = String(s == null ? '' : s).trim();
      return !v || v === '无' || v === '未封卷' || v === '暂无' || v === '未结算';
    }
    function extractLogReason(ln) {
      var raw = String(ln || '').trim();
      if (!raw) return '';
      var parts = raw.split(/[｜|]/);
      if (parts.length >= 3) return parts.slice(2).join('｜').trim() || raw;
      if (parts.length === 2) return parts[1].trim() || raw;
      return raw;
    }
    function getNewLogSlice(prevStat, currStat) {
      var pPt = (prevStat && prevStat.个人档案 && prevStat.个人档案.笔杆体征) || {};
      var cPt = (currStat && currStat.个人档案 && currStat.个人档案.笔杆体征) || {};
      var prevArr = Array.isArray(pPt.蕴养日志) ? pPt.蕴养日志.map(function (x) { return String(x || '').trim(); }) : [];
      var currArr = Array.isArray(cPt.蕴养日志) ? cPt.蕴养日志.map(function (x) { return String(x || '').trim(); }) : [];
      if (!currArr.length) return [];
      if (!prevArr.length) return currArr;
      var maxK = Math.min(prevArr.length, currArr.length);
      var overlap = 0;
      for (var k = maxK; k >= 1; k--) {
        var matched = true;
        for (var j = 0; j < k; j++) {
          if (prevArr[prevArr.length - k + j] !== currArr[j]) {
            matched = false;
            break;
          }
        }
        if (matched) { overlap = k; break; }
      }
      return currArr.slice(overlap);
    }
    function matchExplicitLog(prevStat, currStat, who, fallback) {
      var arr = getNewLogSlice(prevStat, currStat);
      for (var i = arr.length - 1; i >= 0; i--) {
        var ln = arr[i];
        if (ln && ln.indexOf(who) >= 0) return extractLogReason(ln);
      }
      return fallback || '';
    }
    function buildUpgradeLogEntries(curStat, hist) {
      var out = [];
      var list = Array.isArray(hist) ? hist : [];
      if (list.length >= 2) {
        for (var i = 1; i < list.length; i++) {
          var prevS = list[i - 1].stat || {};
          var currS = list[i].stat || {};
          var mid = list[i].mid;
          var t = (currS.时空舆情 && currS.时空舆情.当前时间 && currS.时空舆情.当前时间 !== '无') ? currS.时空舆情.当前时间 : '';
          var dtObj = (currS.时空舆情 && currS.时空舆情.当前日期) || {};
          var dateStr = (dtObj.月 && dtObj.日) ? (dtObj.月 + '/' + dtObj.日 + ' ') : '';
          var timeLbl = dateStr + t;
          var col = currS.当前协作 || {};
          var expSettle = isEmptySettleVal(col.蕴养结算) ? '' : String(col.蕴养结算).trim();
          var colMatter = (col.事项 && col.事项 !== '无') ? String(col.事项).trim() : '';
          var sceneDesc = (currS.当前场景 && currS.当前场景.场景速写 && currS.当前场景.场景速写 !== '无') ? String(currS.当前场景.场景速写).trim() : '';
          var shortScene = sceneDesc.length > 42 ? (sceneDesc.slice(0, 42) + '…') : sceneDesc;
          var subs = Array.isArray(col.副终端列表) ? col.副终端列表 : [];

          var pPrev = resolveProtagRpg(prevS);
          var pCurr = resolveProtagRpg(currS);
          var pd = computeExpDelta(pCurr.lv, pCurr.exp, pPrev.lv, pPrev.exp);
          var pExtra = [];
          if (pCurr.len > pPrev.len) pExtra.push('尺寸 ' + pPrev.len + '→' + pCurr.len + 'cm');
          if (pCurr.cap > pPrev.cap) pExtra.push('精元上限 ' + pPrev.cap + '→' + pCurr.cap);
          if (pd.dExp > 0 || pd.dLv > 0 || pExtra.length) {
            var pReason = matchExplicitLog(prevS, currS, '主角', '') || expSettle || colMatter || shortScene || '本轮体液蕴养实时结算';
            out.push({
              who: '主角',
              isProtag: true,
              mid: mid,
              time: timeLbl,
              fromLv: pPrev.lv, fromExp: pPrev.exp,
              toLv: pCurr.lv, toExp: pCurr.exp,
              dLv: pd.dLv, dTier: pd.dTier, dExp: pd.dExp,
              extra: pExtra.join(' · '),
              reason: pReason
            });
          }

          var prevNpcs = (prevS.人物库 && typeof prevS.人物库 === 'object') ? prevS.人物库 : {};
          var currNpcs = (currS.人物库 && typeof currS.人物库 === 'object') ? currS.人物库 : {};
          var nKeys = Object.keys(currNpcs);
          for (var ni = 0; ni < nKeys.length; ni++) {
            var nm = nKeys[ni];
            if (!nm || nm === '无' || !prevNpcs[nm]) continue;
            var np = currNpcs[nm];
            var pp = prevNpcs[nm];
            if (np.性别 === '男') {
              var mPrev = resolveMaleRpg(pp);
              var mCurr = resolveMaleRpg(np);
              var md = computeExpDelta(mCurr.lv, mCurr.exp, mPrev.lv, mPrev.exp);
              if (md.dExp > 0 || md.dLv > 0) {
                out.push({
                  who: nm, isProtag: false, mid: mid, time: timeLbl,
                  fromLv: mPrev.lv, fromExp: mPrev.exp, toLv: mCurr.lv, toExp: mCurr.exp,
                  dLv: md.dLv, dTier: md.dTier, dExp: md.dExp,
                  extra: '',
                  reason: matchExplicitLog(prevS, currS, nm, '') || '男性体液蕴养实时结算'
                });
              }
            } else {
              var fPrev = resolveFemaleRpg(pp);
              var fCurr = resolveFemaleRpg(np);
              var fd = computeExpDelta(fCurr.baseLv, fCurr.exp, fPrev.baseLv, fPrev.exp);
              var fExtra = [];
              if (fCurr.cup !== fPrev.cup) fExtra.push('罩杯 ' + fPrev.cup + '→' + fCurr.cup);
              if (fCurr.maxClimax > fPrev.maxClimax) fExtra.push('连高上限 ' + fPrev.maxClimax + '→' + fCurr.maxClimax);
              if (fCurr.milestones.length > fPrev.milestones.length) {
                var newMs = fCurr.milestones.filter(function (x) { return fPrev.milestones.indexOf(x) < 0; });
                if (newMs.length) fExtra.push('里程碑: ' + newMs.join('、'));
              }
              if (fd.dExp > 0 || fd.dLv > 0 || fExtra.length) {
                var inCol = (col.对象 === nm || subs.indexOf(nm) >= 0);
                var fReason = matchExplicitLog(prevS, currS, nm, '') || (inCol && expSettle ? expSettle : '') || (fExtra.length ? fExtra.join(' · ') : (colMatter || shortScene || '本轮体液蕴养实时结算'));
                out.push({
                  who: nm, isProtag: false, mid: mid, time: timeLbl,
                  fromLv: fPrev.baseLv, fromExp: fPrev.exp, toLv: fCurr.baseLv, toExp: fCurr.exp,
                  dLv: fd.dLv, dTier: fd.dTier, dExp: fd.dExp,
                  extra: fExtra.join(' · '),
                  reason: fReason
                });
              }
            }
          }
        }
      }
      if (!out.length) {
        var ptLog = (curStat && curStat.个人档案 && curStat.个人档案.笔杆体征 && Array.isArray(curStat.个人档案.笔杆体征.蕴养日志)) ? curStat.个人档案.笔杆体征.蕴养日志 : [];
        for (var li = 0; li < ptLog.length; li++) {
          var raw = String(ptLog[li] || '').trim();
          if (!raw) continue;
          var parts = raw.split(/[｜|]/);
          var tm = parts.length >= 3 ? parts[0].trim() : '';
          var main = parts.length >= 2 ? parts[1].trim() : raw;
          var rsn = parts.length >= 3 ? parts.slice(2).join(' | ').trim() : '';
          var isP = main.indexOf('主角') >= 0;
          out.push({
            who: isP ? '主角' : (main.split(/\s+/)[0] || '角色'),
            isProtag: isP, mid: -1, time: tm,
            fromLv: null, fromExp: null, toLv: null, toExp: null,
            dLv: /突破\+\d+级/.test(main) ? 1 : 0, dTier: /突破\+\d+阶/.test(main) ? 1 : 0, dExp: 0,
            extra: main, reason: rsn || raw
          });
        }
      }
      out.reverse();
      return out.slice(0, 15);
    }
    function syncUpgradeLogCard(prof, curStat, hist) {
      if (!prof) return;
      var abCard = prof.querySelector('.ability-card');
      if (!abCard && prof.querySelector) {
        var rad = prof.querySelector('.ability-radar');
        if (rad && rad.closest) abCard = rad.closest('.card, section, div');
      }
      if (!abCard) return;
      if (abCard.classList && !abCard.classList.contains('ba-radar-replaced')) {
        abCard.classList.add('ba-radar-replaced');
      }
      var allEntries = buildUpgradeLogEntries(curStat, hist);
      var filtered = allEntries.filter(function (it) {
        if (ulogFilter === 'protag') return it.isProtag;
        if (ulogFilter === 'npc') return !it.isProtag;
        return true;
      });
      var uBox = abCard.querySelector('.ba-upgrade-log');
      var uSig = ulogFilter + '##' + JSON.stringify(allEntries);
      if (uBox && uBox.getAttribute('data-ba-sig') === uSig) return;
      if (!uBox) {
        uBox = document.createElement('div');
        uBox.className = 'ba-upgrade-log';
        abCard.appendChild(uBox);
      }
      uBox.setAttribute('data-ba-sig', uSig);
      var bodyHtml = '';
      if (!filtered.length) {
        bodyHtml = '<div class="ba-ulog-empty">暂无经验或等级变动记录<br>发生品乳、口验或协作封卷后将自动记录在此便于核查</div>';
      } else {
        for (var i = 0; i < filtered.length; i++) {
          var it = filtered[i];
          var cls = 'ba-ulog-item' + (it.isProtag ? ' is-protag' : '') + (it.dLv > 0 ? ' is-break' : '');
          var brkHtml = (it.dLv > 0 && it.fromLv != null) ? renderBreakBadgeHtml({ dLv: it.dLv, dTier: it.dTier }) : '';
          var diffHtml = it.fromLv != null
            ? ('<span>Lv.' + it.fromLv + ' (' + it.fromExp + ') → <b>Lv.' + it.toLv + ' (' + it.toExp + ')</b></span>' + (it.dExp > 0 ? '<span class="ba-exp-delta">+' + it.dExp + ' EXP</span>' : ''))
            : ('<span>' + esc(it.extra) + '</span>');
          var extraHtml = (it.fromLv != null && it.extra) ? '<span class="ba-ulog-extra">' + esc(it.extra) + '</span>' : '';
          var metaTxt = [it.time || '', it.mid >= 0 ? ('#' + it.mid) : ''].filter(Boolean).join(' · ');
          bodyHtml += '<div class="' + cls + '">' +
            '<div class="ba-ulog-top"><span class="ba-ulog-who">' + esc(it.who) + (brkHtml ? ' ' + brkHtml : '') + '</span><span class="ba-ulog-meta">' + esc(metaTxt) + '</span></div>' +
            '<div class="ba-ulog-diff">' + diffHtml + extraHtml + '</div>' +
            (it.reason ? '<div class="ba-ulog-reason">缘由：' + esc(it.reason) + '</div>' : '') +
          '</div>';
        }
      }
      uBox.innerHTML =
        '<div class="ba-ulog-hd">' +
          '<div class="ba-ulog-title"><i class="fa-solid fa-clock-rotate-left"></i> 蕴养与升级日志</div>' +
          '<div class="ba-ulog-tabs">' +
            '<button type="button" class="ba-ulog-tab' + (ulogFilter === 'all' ? ' active' : '') + '" data-ulog="all">全部</button>' +
            '<button type="button" class="ba-ulog-tab' + (ulogFilter === 'protag' ? ' active' : '') + '" data-ulog="protag">主角</button>' +
            '<button type="button" class="ba-ulog-tab' + (ulogFilter === 'npc' ? ' active' : '') + '" data-ulog="npc">女官</button>' +
          '</div>' +
        '</div>' +
        '<div class="ba-ulog-list">' + bodyHtml + '</div>';
      var tBtns = uBox.querySelectorAll('.ba-ulog-tab');
      for (var ti = 0; ti < tBtns.length; ti++) {
        tBtns[ti].onclick = function (ev) {
          ev.stopPropagation();
          var nf = ev.currentTarget.getAttribute('data-ulog') || 'all';
          if (nf !== ulogFilter) {
            ulogFilter = nf;
            syncUpgradeLogCard(prof, curStat, hist);
          }
        };
      }
    }
    function syncProfilePhys(stat, prevStat) {
      var prof = q('.profile-page');
      if (!prof) return;
      var uHist = readChatStatHistory(24);
      if (!prevStat && uHist.length >= 2) prevStat = uHist[uHist.length - 2].stat;
      syncUpgradeLogCard(prof, stat, uHist);
      // Visually hide ONLY standalone legacy 能力评估 cards not already replaced by Upgrade Log
      var capHeads = prof.querySelectorAll('h2, h3, h4, .section-title, .card-title');
      var sibRe = /基本信息|现任职务|晋升状态|政治生态|任职履历|在手项目|表彰记录|处分记录/;
      for (var ci = 0; ci < capHeads.length; ci++) {
        var hEl = capHeads[ci];
        if (!/能力评估|官场能力/.test(hEl.textContent || '')) continue;
        if (hEl.closest && (hEl.closest('.ba-profile-phys') || hEl.closest('.ba-radar-replaced'))) continue;
        var target = null;
        var cur = hEl.parentElement;
        for (var depth = 0; depth < 3 && cur && cur !== prof; depth++) {
          if (cur.classList && cur.classList.contains('ba-profile-phys')) break;
          var hs = cur.querySelectorAll('h2, h3, h4, .section-title, .card-title');
          var txt = cur.textContent || '';
          if (hs.length === 1 && !sibRe.test(txt)) {
            target = cur;
            if (cur.matches && cur.matches('section, .card, .panel, [class*="card"], [class*="section"]')) {
              break;
            }
          } else {
            break;
          }
          cur = cur.parentElement;
        }
        if (target) target.style.display = 'none';
      }
      var pr = resolveProtagRpg(stat);
      var prevPr = prevStat ? resolveProtagRpg(prevStat) : null;
      var pDelta = computeExpDelta(pr.lv, pr.exp, prevPr ? prevPr.lv : null, prevPr ? prevPr.exp : null);
      var pSig = JSON.stringify(pr) + '##' + JSON.stringify(pDelta);
      var box = prof.querySelector('.ba-profile-phys');
      if (box && box.getAttribute('data-ba-sig') === pSig) return;
      if (!box) {
        box = document.createElement('div');
        box.className = 'ba-profile-phys';
        prof.insertBefore(box, prof.firstChild);
      }
      box.setAttribute('data-ba-sig', pSig);

      var moldObj = parseMoldTier(pr.mold);
      var robeObj = parseEquipEntry(pr.robe);
      box.innerHTML =
        '<div class="ba-drawer-phys-hd"><span><i class="fa-solid fa-pen-nib"></i> 肉棒火候与成长档案（RPG 2.5）</span><div style="display:flex;gap:6px;align-items:center"><span class="ba-lv-tag ' + pr.tag.cls + '">' + esc(pr.tag.text) + '</span>' + renderBreakBadgeHtml(pDelta) + '<button type="button" class="ba-edit-btn ba-prof-edit-btn">编辑主角变量</button></div></div>' +
        renderExpBarHtml(pr.lv, pr.exp, prevPr ? prevPr.lv : null, prevPr ? prevPr.exp : null, 'EXP ') +
        '<div class="ba-profile-grid">' +
          '<div class="ba-profile-cell"><div class="ba-profile-k">当前规格 · 尺寸×' + sizeMult(pr.len).toFixed(1) + '</div><div class="ba-profile-v">' + esc(pr.len) + ' × ' + esc(pr.wid) + ' cm</div><div class="ba-profile-grow">' + esc(nextTierGrowthText(pr.lv, pr.len, pr.wid, pr.cap)) + '</div></div>' +
          '<div class="ba-profile-cell"><div class="ba-profile-k">日内精元槽（睡足回满）</div><div class="ba-profile-v">' + pr.cur + ' / ' + pr.cap + ' 发 ' + renderStaminaDots(pr.cur, pr.cap) + '</div><div class="ba-profile-grow" style="color:#94a3b8">' + esc(pr.semen) + '</div></div>' +
          '<div class="ba-profile-cell"><div class="ba-profile-k">当前佩戴温养倒膜（无锁套）</div><div class="ba-profile-v" style="font-size:12px"><span class="ba-eq-slot ' + moldObj.tier.cls + '" style="display:inline-flex;padding:1px 6px">' + esc(moldObj.tier.lbl + ' · ' + moldObj.name) + '</span></div><div class="ba-profile-grow" style="color:#6ee7b7">' + esc(moldObj.fx) + '</div></div>' +
        '</div>' +
        '<div class="ba-row" style="margin-top:6px"><span class="ba-row-k">长袍/印象</span><span class="ba-row-v" style="font-size:11.5px">' + esc(robeObj ? (robeObj.tier.lbl + '·' + robeObj.name) : pr.robe) + ' ｜ ' + esc(pr.imp) + '</span></div>';
      var profEdBtn = box.querySelector('.ba-prof-edit-btn');
      if (profEdBtn) profEdBtn.onclick = function () { openStatEditorModal('protag', ''); };
    }

    function syncMount() {
      syncTimer = null;
      var headerRight = q('.app-header .header-right');
      var navList = q('.sidebar-nav .nav-list');
      var mainContent = q('.main-content');
      if (!navList || !mainContent) return;

      if (isStartupMode()) {
        closeBaView();
        var oldPill = q('.ba-header-pill');
        if (oldPill) oldPill.remove();
        var oldNav = q('.nav-body-archive');
        if (oldNav) oldNav.remove();
        var legacyRom = navList.querySelector('.nav-romance');
        if (legacyRom && legacyRom.style.display === 'none') legacyRom.style.display = '';
        if (baRoot && baRoot.parentNode) baRoot.remove();
        baRoot = null;
        baInitialized = false;
        lastDataSig = '';
        syncStartupPanel(readStatData());
        return;
      }
      var oldStp = mainContent.querySelector('.ba-startup-panel');
      if (oldStp) oldStp.remove();

      var legacyRomance = navList.querySelector('.nav-romance');
      if (legacyRomance && legacyRomance.style.display !== 'none') {
        legacyRomance.style.display = 'none';
      }

      if (headerRight && !headerRight.querySelector('.ba-header-pill')) {
        var pill = document.createElement('button');
        pill.type = 'button';
        pill.className = 'ba-header-pill';
        pill.title = '打开体征与宫档面板';
        pill.innerHTML = '<i class="fa-solid fa-droplet"></i><span>圣笔</span><span class="ba-pill-num">18cm</span>';
        pill.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          if (state.isOpen) closeBaView(); else openBaView();
        };
        headerRight.insertBefore(pill, headerRight.firstChild);
      }

      if (!navList.querySelector('.nav-body-archive')) {
        var a = document.createElement('a');
        a.href = 'javascript:void(0)';
        a.className = 'nav-item nav-body-archive';
        a.setAttribute('data-v-d784d7a6', '');
        a.title = '体征与宫档';
        a.innerHTML = '<i class="fa-solid fa-droplet" data-v-d784d7a6></i>';
        a.onclick = function (e) {
          e.preventDefault();
          e.stopPropagation();
          openBaView();
        };
        if (legacyRomance && legacyRomance.nextSibling) {
          navList.insertBefore(a, legacyRomance.nextSibling);
        } else {
          navList.appendChild(a);
        }
      }

      if (!navList.getAttribute('data-ba-bound')) {
        navList.setAttribute('data-ba-bound', '1');
        navList.addEventListener('click', function (ev) {
          var item = ev.target && ev.target.closest ? ev.target.closest('.nav-item') : null;
          if (item && !item.classList.contains('nav-body-archive')) {
            closeBaView();
          }
        }, true);
      }

      if (!baRoot || baRoot.parentNode !== mainContent) {
        baRoot = document.createElement('div');
        baRoot.className = 'ba-view-root';
        baInitialized = false;
        mainContent.appendChild(baRoot);
      }

      var stNow = readStatData();
      var prevNow = readPrevStatData();
      renderHeaderPill(stNow);
      autoSyncMissingAvatarsFromPortraits();
      syncDrawerPhys(stNow, prevNow);
      syncProfilePhys(stNow, prevNow);
      syncVueAvatars(stNow);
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
      var prevStatR = readPrevStatData();
      renderHeaderPill(stat);
      syncDrawerPhys(stat, prevStatR);
      syncProfilePhys(stat, prevStatR);
      syncVueAvatars(stat);
      if (state.isOpen && baRoot && baInitialized) {
        updateBaDynamicParts(false);
      }
    }
    function scheduleRefresh() {
      if (refreshTimer) return;
      refreshTimer = setTimeout(refreshData, 120);
    }

    function isOwnNode(node) {
      if (!node || node.nodeType !== 1) return false;
      if (node.classList && (node.classList.contains('ba-view-root') || node.classList.contains('ba-header-pill') || node.classList.contains('nav-body-archive') || node.classList.contains('ba-drawer-phys') || node.classList.contains('ba-profile-phys') || node.classList.contains('ba-portrait-modal') || node.classList.contains('ba-portrait-viewer') || node.classList.contains('ba-synced-av-img') || node.classList.contains('ba-upgrade-log'))) return true;
      return !!(node.closest && (node.closest('.ba-view-root') || node.closest('.ba-header-pill') || node.closest('.nav-body-archive') || node.closest('.ba-drawer-phys') || node.closest('.ba-profile-phys') || node.closest('.ba-portrait-modal') || node.closest('.ba-portrait-viewer') || node.closest('.ba-upgrade-log')));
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

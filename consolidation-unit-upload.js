/*! NDBS house style - Horizon Morning (SHARED MODULE)
 *  Compiled into every widget that draws a surface.
 *
 *  @license Proprietary - All rights reserved
 *  Copyright (c) 2026 NTT DATA Business Solutions Ltd.
 *
 *  This software is licensed, not sold. It is licensed for use solely
 *  within SAP Analytics Cloud tenants operated by or on behalf of the
 *  licensee named in the agreement under which it was supplied.
 *
 *  No part of this file may be copied, reproduced, modified, reverse
 *  engineered, redistributed, or deployed to any other tenant or
 *  environment without prior written permission of the copyright holder.
 *
 *  Contact: jorge.demiguelvijandi@bs.nttdata.com
 */
//************************************************************************
// house-style - the look every NDBS SAC widget shares
//------------------------------------------------------------------------
// Purpose       : ONE definition of the NDBS widget look (SAP Horizon
//                 Morning): tokens, shell and cards, buttons, fields,
//                 table and tree toggle, message strips, dialog, chips,
//                 icons. A widget assembles it (tools/sac.config.json
//                 sharedModules) and adds only what is its own.
// Created by    : Jorge de Miguel (NDBS)
// Created on    : October 2026
// Last modified : 2026-10-12
//************************************************************************
// THIS FILE IS OWNED BY _TEMPLATE. A project carries an UNCHANGED copy;
// tools/test-house-style.cjs fails the build when the copy differs from
// ../_TEMPLATE/shared/house-style.js. Change it THERE, copy it to every
// project, rebuild - never edit a project's copy.
// Project-specific presentation (which status gets which chip colour)
// does NOT belong here; it goes in the project's own shared module.
//************************************************************************
// CHANGE LOG - newest first. Record WHY as well as what; the diff already
// shows what. Add a new block at the top; never rewrite an existing one.
//------------------------------------------------------------------------
// 2026-10-12  Jorge de Miguel (NDBS)
//   - ICON.info (the details button of a compact widget).
//   - button.menuBtn and .menu: one Actions button per table row with a
//     menu of what the row allows (client) - the Fiori pattern once a row
//     has more than one or two actions, and room for the ones to come.
//
// 2026-10-10  Jorge de Miguel (NDBS)
//   - button.sm, a compact button for row actions: as links (button.lnk)
//     the Tracker's Complete / Reopen did not read as actions (client).
//   - Initial version, so every widget has the same look and feel. HOST
//     is Journal Solution v2's shared/horizon.js HOST, byte for byte. The
//     pieces come from the list-type widgets already on the tenant -
//     Journal v2's Explorer, the Journal Drill Down, the Ownership Manager
//     - values theirs, not invented. First used by Workflow's Tracker.
//************************************************************************
(function (root) {
  "use strict";

  /* The tokens, and the host rules every surface needs. Text stays
     selectable: SAC turns selection off for the page, and support needs
     users to copy what a widget says. */
  var HOST =
    ':host{display:block;font-family:"72","72full","72-web",Arial,Helvetica,sans-serif;' +
      'font-size:.875rem;line-height:1.375rem;color:#1d2d3e;' +
      '-webkit-user-select:text;user-select:text;' +
      '--bg:#f5f6f7;--card:#fff;--line:#d9d9d9;--muted:#556b82;--accent:#0070f2;' +
      '--accent-hover:#0064d9;--good:#256f3a;--good-bg:#f5fae5;--bad:#aa0808;' +
      '--bad-bg:#ffebeb;--warn:#e76500;--warn-bg:#fff8d6;--info-bg:#eaf6ff}' +
    '*{box-sizing:border-box}';

  /* ---- THE HOUSE STYLE (2026-10-10) ---------------------------------------
     Taken from the list-type widgets of the other NDBS solutions - Journal
     Solution v2's Explorer and the Journal Drill Down - so every widget reads
     as the same product (survey of 2026-10-10: Explorer journal-explorer.js
     904-1238, Drill Down journal-drill-down-analysis.js 1761-1974, Ownership
     consolidation-ownership.js 254-500). Values are theirs, not invented.
     Recurring non-token colours of that style: hover #f0f5ff, selected
     #e3effd, band #fafafa, rule #eaecee, strip borders #b8dcff / #c1e0a6 /
     #f5d27a / #ffb4b4, warn text #6d4400. */

  /* The page: a grey shell holding white cards; a header card with no band. */
  var SHELL =
    '.shell{background:var(--bg);padding:.75rem;display:flex;flex-direction:column;gap:.5rem;height:100%;overflow:hidden;position:relative}' +
    '.card{background:var(--card);border:1px solid var(--line);border-radius:.5rem}' +
    '.top{display:flex;align-items:center;gap:.75rem;padding:.625rem .75rem;flex-wrap:wrap}' +
    '.title{font-weight:600}.sub{color:var(--muted);font-size:.8125rem}' +
    '.acts{margin-left:auto;display:flex;align-items:center;gap:.375rem;flex-wrap:wrap}' +
    '.sep{width:1px;height:1.25rem;background:var(--line);margin:0 .25rem}' +
    '.muted{color:var(--muted)}' +
    '.empty{padding:2.5rem .875rem;text-align:center;color:var(--muted)}';

  /* Buttons as the Explorer draws them; ONE .em per surface (Part 11). */
  var BTN =
    'button{font:inherit;border-radius:.5rem;padding:.3125rem .75rem;border:1px solid var(--line);background:var(--card);color:#1d2d3e;cursor:pointer}' +
    'button:hover:not([disabled]){background:#f0f5ff;border-color:var(--accent)}' +
    'button.em{background:var(--accent);border-color:var(--accent);color:#fff}' +
    'button.em:hover:not([disabled]){background:var(--accent-hover);border-color:var(--accent-hover)}' +
    'button[disabled]{opacity:.45;cursor:not-allowed}' +
    'button:focus-visible{outline:2px solid var(--accent);outline-offset:-1px}' +
    'button.lnk{border:0;background:none;padding:0 .25rem;color:var(--accent)}button.lnk:hover:not([disabled]){background:none;text-decoration:underline}' +
    'button.icoBtn{width:1.75rem;height:1.75rem;border:0;border-radius:.25rem;color:var(--muted);background:none;padding:0;display:inline-flex;align-items:center;justify-content:center}' +
    'button.icoBtn:hover:not([disabled]){background:rgba(29,45,62,.08)}' +
    /* A compact button for actions inside a table row: still a button
       (border, hover), sized to sit in a 2.3rem row. */
    'button.sm{padding:.0625rem .625rem;font-size:.8125rem;line-height:1.25rem}' +
    /* A menu button and the menu it opens (Fiori: several actions on one
       row = one button with a menu). The menu sits in the shell, placed by
       the widget at the button; items are full-width rows. */
    'button.menuBtn{display:inline-flex;align-items:center;gap:.25rem}button.menuBtn svg{width:.875rem;height:.875rem}' +
    '.menu{position:absolute;z-index:60;min-width:10rem;background:var(--card);border:1px solid var(--line);border-radius:.5rem;box-shadow:0 .25rem 1rem rgba(29,45,62,.2);padding:.25rem 0}' +
    '.menu button{display:block;width:100%;text-align:left;border:0;border-radius:0;background:none;padding:.4375rem .875rem;color:#1d2d3e}' +
    '.menu button:hover:not([disabled]),.menu button:focus-visible{background:#f0f5ff;outline:none}' +
    'button svg,.tw svg{width:1rem;height:1rem;display:block}' +
    /* The Drill Down's segmented button: outer radius only, pressed = info. */
    '.seg{display:inline-flex}.seg button{border-radius:0;margin-left:-1px}' +
    '.seg button:first-child{border-radius:.5rem 0 0 .5rem;margin-left:0}.seg button:last-child{border-radius:0 .5rem .5rem 0}' +
    '.seg button[aria-pressed="true"]{background:var(--info-bg);border-color:var(--accent);color:var(--accent);font-weight:600;position:relative}';

  /* Fields as the Explorer's search; selects as its pager. */
  var FIELD =
    'input[type=search],input[type=text]{font:inherit;padding:.3125rem .625rem;border-radius:.5rem;border:1px solid var(--line);min-width:14rem;background:var(--card);color:inherit}' +
    'select{font:inherit;border:1px solid var(--line);border-radius:.25rem;padding:.25rem .375rem;background:var(--card);color:inherit}' +
    'textarea{font:inherit;width:100%;min-height:5rem;border:1px solid #89919a;border-bottom-color:#556b82;border-radius:.25rem;padding:.375rem .5rem;resize:vertical;color:inherit}' +
    'input:focus,select:focus,textarea:focus{outline:2px solid var(--accent);outline-offset:-1px}' +
    'label{display:block;color:var(--muted);font-size:.75rem;margin-bottom:.25rem}';

  /* The table: sticky muted header on --bg, row hover #f0f5ff. */
  var TABLE =
    'table{width:100%;border-collapse:separate;border-spacing:0}' +
    'th,td{padding:.4375rem .75rem;border-bottom:1px solid var(--line);text-align:left;vertical-align:middle}' +
    'th{position:sticky;top:0;z-index:2;background:var(--bg);color:var(--muted);font-weight:600;white-space:nowrap}' +
    'tbody tr:hover td{background:#f0f5ff}' +
    /* Tree toggle as Ownership's: a chevron, turned -90deg when collapsed. */
    '.tw{display:inline-flex;width:1.25rem;height:1.25rem;align-items:center;justify-content:center;color:var(--muted);cursor:pointer;vertical-align:middle;border:0;background:none;padding:0;border-radius:.25rem}' +
    '.tw:hover{color:var(--accent)}.tw.shut svg{transform:rotate(-90deg)}.tw.none{cursor:default;visibility:hidden}';

  /* Message strips: tinted fill, coloured border; busy leads with a spinner,
     dismiss is the close icon at the end (Drill Down). */
  var STRIP =
    '.strip{display:flex;gap:.625rem;align-items:flex-start;padding:.5rem .875rem;border-radius:.5rem;border:1px solid var(--line);background:var(--card)}' +
    '.strip .t{flex:1}.strip.busy,.strip.info{background:var(--info-bg);border-color:#b8dcff}' +
    '.strip.bad{background:var(--bad-bg);border-color:#ffb4b4;color:var(--bad)}' +
    '.strip.good{background:var(--good-bg);border-color:#c1e0a6;color:var(--good)}' +
    '.strip.warn{background:var(--warn-bg);border-color:#f5d27a;color:#6d4400}' +
    '.spin{width:.875rem;height:.875rem;margin-top:.25rem;border:2px solid #b8dcff;border-top-color:var(--accent);border-radius:50%;animation:sp .9s linear infinite;flex:none}' +
    '@keyframes sp{to{transform:rotate(360deg)}}' +
    '@media (prefers-reduced-motion:reduce){.spin{animation:none}}';

  /* The dialog: inside the widget, title and footer on rules; Cancel on the
     LEFT, the one emphasized action on the RIGHT (Explorer, Drill Down). */
  var DLG =
    '.veil{position:absolute;inset:0;background:rgba(29,45,62,.35);z-index:70;border-radius:.5rem;display:flex;align-items:center;justify-content:center;padding:.75rem}' +
    '.dlg{background:var(--card);border-radius:.5rem;box-shadow:0 .5rem 2rem rgba(29,45,62,.3);width:min(34rem,92%);padding:1.25rem 1.5rem 1.125rem;display:flex;flex-direction:column;gap:.75rem;max-height:80vh}' +
    '.dh{font-weight:700;font-size:1rem;padding-bottom:.625rem;border-bottom:1px solid var(--line)}' +
    '.ds{color:var(--muted)}' +
    '.dfoot{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:.75rem}' +
    '.dfoot .dacts{display:flex;gap:.5rem;align-items:center}.dfoot button{padding:.4375rem 1rem}';

  /* The Explorer's chip: lighter than the entry form's - no border. */
  var CHIP =
    '.chip{display:inline-block;padding:.0625rem .4375rem;border-radius:.75rem;font-size:.8125rem;white-space:nowrap;background:var(--bg);color:var(--muted)}' +
    '.chip.g{background:var(--good-bg);color:var(--good)}' +
    '.chip.b{background:var(--bad-bg);color:var(--bad)}' +
    '.chip.i{background:var(--info-bg);color:var(--accent)}' +
    '.chip.q{background:transparent;color:var(--muted);border:1px dashed var(--line)}';

  /* Icons: inline SVG - no icon font reaches a shadow root (Drill Down). */
  var ICON = {
    chevron: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    close: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    refresh: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M13 8a5 5 0 1 1-1.5-3.5M13 3v3h-3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M8 7.2v4M8 4.9v.1" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'
  };

  root.NdbsStyle = {
    HOST: HOST, SHELL: SHELL, BTN: BTN, FIELD: FIELD, TABLE: TABLE, STRIP: STRIP, DLG: DLG, CHIP: CHIP,
    ALL: HOST + SHELL + BTN + FIELD + TABLE + STRIP + DLG + CHIP,
    ICON: ICON
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
/*!
 @license Proprietary - All rights reserved
 Copyright (c) 2026 NTT DATA Business Solutions Ltd.
*/
(function(){
const F=["Consolidation Unit", "Description", "Currency", "Person Responsible", "Partner Unit", "Rate Entity (FX Trans)", "Jurisdiction", "SAP Company Code", "Hierarchy"];
class CUUpload extends HTMLElement {
 constructor(){super();this.attachShadow({mode:'open'});this.rows=[];this.message='Not saved';}
 connectedCallback(){this.render();}
 setRows(tsv){this.load(tsv);}
 getPendingRows(){return [F.join('\t')].concat(this.rows.map(r=>r.map(v=>String(v).replace(/[\t\r\n]/g,' ')).join('\t'))).join('\n');}
 setStatus(message){this.message=String(message);this.render();}
 load(text){const lines=String(text||'').replace(/\r/g,'').split('\n').filter(x=>x.trim());if(!lines.length)return;const sep=lines[0].indexOf('\t')>=0?'\t':',';const parsed=lines.map(x=>sep==='\t'?x.split('\t'):this.csvLine(x));let offset=0;if(parsed[0][0].trim().toLowerCase()==='consolidation unit')offset=1;this.rows=parsed.slice(offset).map(r=>F.map((_,i)=>r[i]||''));this.message=this.rows.length+' rows loaded (not saved)';this.render();}
 csvLine(line){let out=[],v='',q=false;for(let i=0;i<line.length;i++){const c=line[i];if(c==='"'){if(q&&line[i+1]==='"'){v+='"';i++;}else q=!q;}else if(c===','&&!q){out.push(v);v='';}else v+=c;}out.push(v);return out;}
 render(){const root=this.shadowRoot;root.replaceChildren();const S=globalThis.NdbsStyle;const style=document.createElement('style');style.textContent=(S?S.ALL:'')+` :host{display:block;font:14px Arial;color:#223548} .cu-wrap{padding:14px} .cu-tools{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px} button{padding:8px 12px;border:1px solid #a9b4be;border-radius:6px;background:white;cursor:pointer} button.primary{background:#0070f2;color:white;border-color:#0070f2} .cu-scroll{overflow:auto;max-height:360px} table{border-collapse:collapse;min-width:1400px;width:100%} th,td{border:1px solid #d9dfe5;padding:5px;text-align:left} th{background:#f5f6f7;white-space:nowrap} input{width:100%;box-sizing:border-box;padding:7px;border:1px solid #b8c4ce;border-radius:4px} .status{margin-top:10px;color:#475e75} `;root.append(style);const wrap=document.createElement('div');wrap.className='cu-wrap';const title=document.createElement('h3');title.textContent='Consolidation Unit Master Data';wrap.append(title);const bar=document.createElement('div');bar.className='cu-tools';const button=(text,fn,primary)=>{const b=document.createElement('button');b.type='button';b.textContent=text;if(primary)b.className='primary';b.addEventListener('click',fn);bar.append(b);};button('Add Row',()=>{this.rows.push(F.map(()=>''));this.render();});button('Upload CSV / TSV',()=>root.querySelector('input[type=file]').click());button('Download Template',()=>this.download());button('Validate',()=>this.validate());button('Save to SAC',()=>{if(this.validate())this.dispatchEvent(new CustomEvent('onSave'));},true);wrap.append(bar);const file=document.createElement('input');file.type='file';file.accept='.csv,.tsv,.txt';file.hidden=true;file.addEventListener('change',async()=>{if(file.files[0])this.load(await file.files[0].text());});wrap.append(file);const scroll=document.createElement('div');scroll.className='cu-scroll';const table=document.createElement('table');const thead=document.createElement('thead');const tr=document.createElement('tr');F.concat(['Action']).forEach(f=>{const th=document.createElement('th');th.textContent=f;tr.append(th);});thead.append(tr);table.append(thead);const body=document.createElement('tbody');this.rows.forEach((r,ri)=>{const row=document.createElement('tr');F.forEach((_,ci)=>{const td=document.createElement('td');const inp=document.createElement('input');inp.value=r[ci];inp.setAttribute('aria-label',F[ci]+' row '+(ri+1));inp.addEventListener('input',()=>{r[ci]=inp.value;});td.append(inp);row.append(td);});const td=document.createElement('td');const del=document.createElement('button');del.textContent='Remove';del.type='button';del.addEventListener('click',()=>{this.rows.splice(ri,1);this.render();});td.append(del);row.append(td);body.append(row);});table.append(body);scroll.append(table);wrap.append(scroll);const status=document.createElement('div');status.className='status';status.setAttribute('role','status');status.textContent=this.message;wrap.append(status);root.append(wrap);}
 validate(){const ids=new Set();for(let i=0;i<this.rows.length;i++){const r=this.rows[i],id=r[0].trim();if(!id||!r[1].trim()){this.setStatus('Row '+(i+1)+': Unit ID and Description are required');return false;}if(ids.has(id)){this.setStatus('Duplicate unit ID: '+id);return false;}ids.add(id);if(r.some(v=>/[\t\r\n]/.test(v))){this.setStatus('Tabs and line breaks are not allowed in cells');return false;}}this.setStatus(this.rows.length+' rows passed basic checks; SAC property and hierarchy validation is still required');return true;}
 download(){const text=[F.join(',')].concat(this.rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(','))).join('\r\n');const url=URL.createObjectURL(new Blob([text],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download='consolidation_units.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
}
customElements.define('com-ndbs-consolidation-unit-upload',CUUpload);
})();

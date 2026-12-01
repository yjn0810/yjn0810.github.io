'use strict';
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const theme = $('#theme');
let saved; try { saved = localStorage.getItem('yc-theme'); } catch (_) {}
function setTheme(value) { document.documentElement.dataset.theme = value; if(theme){theme.setAttribute('aria-pressed',String(value==='dark'));theme.textContent=value==='dark'?'☀':'◐';} }
setTheme(saved || (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
theme?.addEventListener('click',()=>{const value=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(value);try{localStorage.setItem('yc-theme',value);}catch(_){} });
const menu=$('#menu'),nav=$('#nav');
menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus();}});
const filters=$$('.filter'),projects=$$('.project');
function filterProjects(category){let count=0;filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===category)));projects.forEach(p=>{const visible=category==='All'||p.dataset.categories.split('|').includes(category);p.hidden=!visible;if(visible)count++;});if($('#project-count'))$('#project-count').textContent=`${count} project${count===1?'':'s'}`;}
filters.forEach(b=>b.addEventListener('click',()=>filterProjects(b.dataset.filter)));
const stages=[['Credit Assessment','Corporate Credit','Corporate and specialized finance credit rating and non-financial assessment.'],['Credit Approval','Automated Underwriting','Automated underwriting, policy filters and approval strategies.'],['Credit Limit Management','Corporate Credit','Repayment capacity, enterprise value and risk-sensitive lending limits.'],['Collateral Management','Corporate Credit','Collateral appraisal and registration automation requirements.'],['Risk Measurement','Credit Risk Modeling','PD, LGD, EAD, credit costs and forward-looking methodologies.'],['Portfolio Monitoring','Portfolio Risk','Exposure measurement, post-lending monitoring and portfolio risk.'],['Early Warning','Portfolio Risk','Risk signals, trigger-based responses and follow-up actions.'],['Credit Review','Portfolio Risk','Credit review checklists, criteria and operating workflows.']];
let current=0;
function selectStage(i){current=i;$$('.stage').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));$('#stage-text').textContent=stages[i][2];}
if($('#stages')){stages.forEach((s,i)=>{const b=document.createElement('button');b.type='button';b.className='stage';b.textContent=s[0];b.addEventListener('click',()=>selectStage(i));$('#stages').append(b);});selectStage(0);$('#stage-link').addEventListener('click',()=>filterProjects(stages[current][1]));}
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting)$$('#nav a').forEach(a=>a.classList.toggle('active',a.hash==='#'+entry.target.id));});},{rootMargin:'-18% 0px -65% 0px'});$$('main section[id]').forEach(s=>observer.observe(s));}
const topButton=$('#top');if(topButton){window.addEventListener('scroll',()=>{topButton.hidden=scrollY<500;},{passive:true});topButton.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));}

import { chromium } from '@playwright/test';
const browser = await chromium.launch({headless:true,channel:'msedge'});
const page = await browser.newPage({reducedMotion:'reduce'});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
for(const width of [320,360,390,430,600,768,1440]){
 await page.setViewportSize({width,height:844});
 await page.goto('http://127.0.0.1:5173/Aditi-sGift/');
 await page.getByRole('button',{name:'YES',exact:true}).click();
 await page.getByRole('button',{name:'YES!',exact:true}).click();
 const blow=page.getByRole('button',{name:'BLOW THE CANDLES',exact:true});
 await blow.waitFor();await page.waitForTimeout(500);
 for(const state of ['lit','blown']){
  if(state==='blown'){await blow.click();await page.getByRole('button',{name:/OPEN YOUR NEXT SURPRISE/}).waitFor();}
  const problems=await page.evaluate(()=>{
   const scene=document.querySelector('.scene.cake').getBoundingClientRect();
   const nodes=[...document.querySelectorAll('.cake-illustration,.cake>.actions,.cake>.actions .pill,.cake>.tiny-note')];
   const issues=nodes.filter(node=>{const r=node.getBoundingClientRect();return r.left<scene.left||r.right>scene.right||r.top<scene.top||r.bottom>scene.bottom}).map(n=>n.className.baseVal??n.className);
   if(document.documentElement.scrollWidth>innerWidth)issues.push('horizontal page overflow');
   return issues;
  });
  if(problems.length)throw Error(width+' '+state+': '+problems.join(', '));
  if(width===390)await page.screenshot({path:'cake-mobile-'+state+'.png',fullPage:true});
 }
 await page.getByRole('button',{name:/OPEN YOUR NEXT SURPRISE/}).click();
 await page.getByRole('button',{name:/THERE.S MORE/}).waitFor();
 console.log('PASS '+width+'px: cake, button and note contained before/after blowing; next scene works');
}
if(errors.length)throw Error(errors.join('\n'));
await browser.close();

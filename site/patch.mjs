// Build Vercel : copie le site et intègre les photos du shooting (dépôt GitHub sillagestudio/mgbeauty).
// Les photos sont servies en AVIF/WebP aux bonnes tailles par l'optimiseur d'images Vercel.
import {mkdirSync,readFileSync,writeFileSync,cpSync} from 'fs';
const OUT='public';mkdirSync(OUT+'/photos',{recursive:true});
for(const f of ['style.css','extra.css','photos.css','main.js','techniques.html','mg.png','trio.webp','lpeel.webp','lab.webp'])cpSync(f,`${OUT}/${f}`);
const RAW='https://raw.githubusercontent.com/sillagestudio/mgbeauty/main/photos/';
const P=['01-cabinet','02-portrait-magda','03-cabine','04-salon','05-decor','06-couloir','07-devanture','08-immeuble','09-enseigne'];
for(const p of P){const r=await fetch(RAW+p+'.jpg');if(!r.ok)throw new Error(p+' '+r.status);writeFileSync(`${OUT}/photos/${p}.jpg`,Buffer.from(await r.arrayBuffer()))}
const src=(p,w)=>`/_vercel/image?url=%2Fphotos%2F${p}.jpg&amp;w=${w}&amp;q=85`;
const img=(p,alt,sizes,w,h,eager)=>`<img src="${src(p,1600)}" srcset="${[640,1080,1600,2048].map(x=>`${src(p,x)} ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}"${eager?' fetchpriority="high"':' loading="lazy" decoding="async"'}>`;
let h=readFileSync('index.html','utf8');const n0=h.length;let k=0;
const rep=(re,s)=>{const b=h;h=h.replace(re,s);if(h!==b)k++;else console.log('MANQUE',re)};
rep('<link rel="stylesheet" href="extra.css">','<link rel="stylesheet" href="extra.css">\n<link rel="stylesheet" href="photos.css">');
rep(/"image":"https:\/\/lh3[^"]+"/,'"image":"https://mgbeauty-demo.vercel.app/photos/01-cabinet.jpg"');
// Haut de page : le salon de face
rep(/<figure class="frame">[\s\S]*?<\/figure>/,`<figure class="frame">${img('01-cabinet','Le salon de la Maison de Beauté MG, son étagère de soins Purlés et ses fauteuils','(max-width:860px) 420px, 46vw',1600,2400,true)}</figure>`);
// Portrait de Magda
rep(/(<section id="magda" class="magda">\s*<div class="w">\s*)<figure>[\s\S]*?<\/figure>/,`$1<figure class="portrait"><div class="pf">${img('02-portrait-magda','Magda Gaidach, fondatrice de la Maison de Beauté MG','(max-width:860px) 70vw, 300px',960,1472)}</div><figcaption><b>Magda Gaidach</b><span>Fondatrice · Cosmétologue diplômée</span></figcaption></figure>`);
// Galerie de la Maison, sous « Un refuge confidentiel »
const g=(p,alt,cls,sizes,w,h)=>`<figure class="${cls}">${img(p,alt,sizes,w,h)}</figure>`;
const gal=`<section class="gal" aria-label="La Maison en images">
  <div class="w">
    <div class="g">
      ${g('03-cabine','La cabine de soin, table préparée et rideau en lin','big','(max-width:860px) 92vw, 380px',1600,2400)}
      ${g('04-salon','Le salon d’accueil, fauteuils roses et plantes','wide','(max-width:860px) 92vw, 740px',2400,1600)}
      ${g('05-decor','Orchidée et décoration du salon','tall','(max-width:860px) 46vw, 360px',1600,2400)}
      ${g('06-couloir','Le couloir lumineux menant aux cabines','tall','(max-width:860px) 46vw, 360px',1600,2400)}
      ${g('08-immeuble','L’immeuble haussmannien du 70 avenue Mozart','wide2','(max-width:860px) 92vw, 740px',2400,1600)}
      ${g('09-enseigne','L’enseigne de la Maison de Beauté MG','side','(max-width:860px) 92vw, 360px',1600,2400)}
    </div>
  </div>
</section>`;
rep(/(<section id="maison" class="maison">[\s\S]*?<\/section>)/,`$1\n\n${gal}`);
// Contact : la devanture à la place de la plaque de rue
rep(/<figure class="plq"[\s\S]*?<\/figure>/,`<figure class="dev">${img('07-devanture','La devanture de la Maison de Beauté MG, 70 avenue Mozart','(max-width:860px) 92vw, 540px',2400,1600)}<figcaption>70 avenue Mozart · Paris 16e</figcaption></figure>`);
writeFileSync(`${OUT}/index.html`,h);
console.log(`index ${n0} -> ${h.length}, remplacements ${k}/6`);
if(k!==6)process.exit(1);

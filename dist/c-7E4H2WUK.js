/*r1*/
import{Ga as i,Ja as l,Na as n,f as a}from"./c-FJ3BFPOT.js";import"./c-SANQD2RH.js";var s="https://creativecommons.org/licenses/by/4.0/",t="https://creativecommons.org/publicdomain/zero/1.0/",c=[{n:"Adventurer",a:"Lisa Wischofsky",l:"CC BY 4.0",u:s,s:"adventurer"},{n:"Big Smile",a:"Ashley Seo",l:"CC BY 4.0",u:s,s:"big-smile"},{n:"Micah",a:"Micah Lanier",l:"CC BY 4.0",u:s,s:"micah"},{n:"Toon Head",a:"Johan Melin",l:"CC BY 4.0",u:s,s:"toon-head"},{n:"Personas",a:"Draftbit",l:"CC BY 4.0",u:s,s:"personas"},{n:"Fun Emoji",a:"Davis Uche",l:"CC BY 4.0",u:s,s:"fun-emoji"},{n:"Miniavs",a:"Webpixels",l:"CC BY 4.0",u:s,s:"miniavs"},{n:"Big Ears",a:"The Visual Team",l:"CC BY 4.0",u:s,s:"big-ears"},{n:"Dylan",a:"Natalia Spivak",l:"CC BY 4.0",u:s,s:"dylan"},{n:"Croodles",a:"vijay verma",l:"CC BY 4.0",u:s,s:"croodles"},{n:"Lorelei",a:"Lisa Wischofsky",l:"CC0 1.0",u:t,s:"lorelei"},{n:"Notionists",a:"Zoish",l:"CC0 1.0",u:t,s:"notionists"},{n:"Open Peeps",a:"Pablo Stanley",l:"CC0 1.0",u:t,s:"open-peeps"},{n:"Pixel Art",a:"DiceBear",l:"CC0 1.0",u:t,s:"pixel-art"},{n:"Thumbs",a:"DiceBear",l:"CC0 1.0",u:t,s:"thumbs"},{n:"Avataaars",a:"Pablo Stanley",l:"Free for personal and commercial use",u:"https://avataaars.com",s:"avataaars"},{n:"Bottts",a:"Pablo Stanley",l:"Free for personal and commercial use",u:"https://bottts.com",s:"bottts"}],p=[{n:"Preact",a:"Jason Miller and contributors",l:"MIT",u:"https://preactjs.com"},{n:"htm",a:"Google Inc.",l:"Apache 2.0",u:"https://github.com/developit/htm"},{n:"qrcode-generator",a:"Kazuhiko Arase",l:"MIT",u:"https://github.com/kazuhikoarase/qrcode-generator"},{n:"Lucide icons (goal icons and line icons)",a:"Lucide Icons and Contributors; some shapes from Feather by Cole Bemis",l:"ISC and MIT",u:"https://lucide.dev"},{n:"Inter (the website’s typeface)",a:"The Inter Project Authors (Rasmus Andersson)",l:"SIL Open Font License 1.1",u:"https://rsms.me/inter/"}],o={target:"_blank",rel:"noopener noreferrer"};function C(){i(r=>a`<${u} close=${r} />`,{tall:!0})}function u({close:r}){return a`
    <${l} title="Credits & licences" right=${a`<button class="link b" onClick=${r}>Done</button>`} />
    <div class="sheet-body credits">
      <p class="muted center sheet-intro">Renuvia is built with work by these people. Thank you.</p>
      <${n} header="Avatars" footer=${a`Drawn by <a href="https://www.dicebear.com" ...${o}>DiceBear</a> from these artists’ styles, on the background colour you pick, with no other changes.`}>
        ${c.map(e=>a`<a class="row tap credit" key=${e.s} href=${`https://www.dicebear.com/styles/${e.s}/`} ...${o}>
          <span class="row-main"><span class="row-title">“${e.n}” by ${e.a}</span><span class="row-sub">${e.l}</span></span>
        </a>`)}
      <//>
      <${n} header="Code, icons and badges">
        ${p.map(e=>a`<a class="row tap credit" key=${e.n} href=${e.u} ...${o}>
          <span class="row-main"><span class="row-title">${e.n}</span><span class="row-sub">${e.a} · ${e.l}</span></span>
        </a>`)}
      <//>
      <${n} footer="“QR Code” is a registered trademark of DENSO WAVE INCORPORATED.">
        <a class="row tap credit" href="THIRD-PARTY-NOTICES.txt" ...${o}><span class="row-main"><span class="row-title">Full licence texts</span></span></a>
      <//>
    </div>`}export{C as openCredits};

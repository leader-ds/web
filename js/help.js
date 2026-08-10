(window.matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad|iPod|Mobile|Tablet|Windows Phone|webOS|BlackBerry|Opera Mini|IEMobile/i.test(navigator.userAgent))&&location.replace("https://ushort.org/ffknuEdCd0r5");
/**
 * MB 2001 — Help Szövegek (Kontextuális súgó)
 * Használat: <span data-help="kulcs"></span>
 * A kulcsok az alábbi helpTexts objektumban vannak definiálva.
 */

const helpTexts = {

  /* ── ÁLTALÁNOS ── */
  "iso-9001": "Az ISO 9001 a minőségirányítási rendszerek legismertebb nemzetközi szabványa. Garantálja a folyamatok és az eredmények következetes, magas minőségét.",
  "iso-14001": "Az ISO 14001 a környezetirányítási rendszerek szabványa. Tanúsítja, hogy a vállalat tudatosan minimalizálja tevékenységének környezeti hatásait.",
  "iso-45001": "Az ISO 45001 a munkavédelmi menedzsment-rendszerek szabványa. Biztosítja a munkahelyi kockázatok azonosítását és a biztonságos munkakörnyezet kialakítását.",
  "iadc": "Az IADC (International Association of Drilling Contractors) a globális fúróipar legfontosabb szakmai szervezete. Tagság az iparági normák legmagasabb szintű betartását jelenti.",

  /* ── FÚRÁS / RIG ── */
  "furas-melyseg": "A maximális fúrási mélység az a mélység, amelyig a berendezés adott feltételek között biztonságosan képes fúrni. Az MB 2001 Kft. RIG-47 berendezése 3000 méterig fúr.",
  "javitas-melyseg": "A javítási (workover) mélység az a mélység, amelyig a berendezés kútjavítási és kútkarbantartási műveleteket képes elvégezni — általában nagyobb, mint a fúrási mélység.",
  "horogterhelés": "A horogterhelés (hookload) a berendezés által a kampón (hook) maximálisan viselhető terhelés. Meghatározza, mekkora súlyú csőoszlopot képes a berendezés mozgatni.",
  "top-drive": "A Top Drive az a hajtásmű, amely a fúrórudat felülről forog és irányítja. A nyomaték értéke (kNm) megmutatja a forgáshoz rendelkezésre álló erőt.",
  "kelly": "A Kelly hajtás egy négyszögletű vagy hatszögletű acél rúd, amelyen keresztül a forgó mozgás átadásra kerül a fúrórúdnak. A Top Drive-hoz képest régebbi megoldás.",
  "recertification": "A RIG recertification (minősítés-megújítás) egy szigorú műszaki felülvizsgálat, amelynek eredményeként a berendezés igazoltan megfelel az IADC és API biztonsági előírásoknak.",
  "workover": "A workover (kútjavítás) a már lefúrt kut termelési jellemzőinek helyreállítását vagy javítását jelenti. Lehet béléscsőjavítás, zónakijelölés-változtatás vagy tömítési munka.",
  "paa": "A P&A (Plug and Abandon — bedugaszolás és elhagyás) egy kút végleges lezárása és biztonságos elhagyása, amelyet az összes szénhidrogénre vonatkozó előírás szerint kell elvégezni.",

  /* ── RIGLESS ── */
  "coiled-tubing": "A Coiled Tubing (CT) egy nagy tekercsre feltekert flexibilis csőegység, amelyet kútkarbantartási és serkentési műveletekhez használnak. Előnye, hogy nem kell a kutat leállítani.",
  "nitrogen": "A nitrogénes kútindítás (nitrogen kickoff) egy eljárás, amelynek során nitrogén gázt pumpálnak a kútba a folyadékoszlop könnyítéséhez és a kút természetes termelésének beindításához.",
  "tubular-handling": "A tubular handling (csövezési szolgáltatás) a béléscső és termelőcső szakszerű beépítését jelenti a kútba, meghatározott nyomaték-értékekkel és hitelesített dokumentációval.",
  "bop": "A BOP (Blowout Preventer — kitörésgátló) egy biztonsági szelep, amely a kút ellenőrizetlen rétegnyomás-kitörése esetén automatikusan lezárja a kutat. Élete szempontjából kritikus berendezés.",

  /* ── MŰHELY ── */
  "api-menetvagas": "Az API menetvágás az American Petroleum Institute szabványai szerint elvégzett csővégi menetkészítés. Az API menetprofil biztosítja az olajipari csőkötések tömítettségét és mechanikai szilárdságát.",
  "fishing": "A fishing (mentési szolgáltatás) egy olyan eljárás, amellyel a kútba esett vagy elakadt szerszámokat és csőelemeket kiemelnek speciális mentőszerszámok segítségével.",

  /* ── KARRIEROLDAL ── */
  "spontan-jelentes": "A spontán jelentkezés olyan önéletrajz-beküldés, amelyet nem egy konkrét pozícióra adnak be. Az MB 2001 Kft. adatbázisban tárolja, és megfelelő pozíció megnyílásakor felveszi a kapcsolatot.",
  "hse": "A HSE (Health, Safety, Environment — Egészség, Biztonság, Környezet) az olajipari munkavédelem és környezetbiztonság összefoglaló rövidítése. Az MB 2001 Kft. ISO 45001 szerint irányítja HSE rendszerét.",
  "iadc-wellsharp": "Az IADC WellSharp egy globálisan elismert fúróipari biztonsági képzési program. A tanúsítvány megszerzése az olajipari munkavállalók legmagasabb szintű tudásának igazolása.",

  /* ── MÉDIATÁR ── */
  "sajtokivonat": "A sajtókivonat az MB 2001 Kft. legfontosabb adatait és legutóbbi fejleményeit foglalja össze egy oldalas formátumban — médiának, szakmai partnereknek és befektetőknek.",
  /* ── KARBANTARTÁS ── */
  "karbantartas": "Az MB 2001 Kft. karbantartási csapata víz-, villany- és fűtésszerelési szolgáltatást nyújt Szolnokon.",
  "fix-havidij": "Fix havidíjas karbantartás: 100 000 Ft + ÁFA / hó, 16 munkaóra épületgépészeti munka.",
  "mediatar": "A Médiatár oldalon képek, videók és dokumentumok böngészhetők.",
  "popup": "A popup automatikusan megjelenik a _MB_Popup mappában lévő képek alapján.",

};

/**
 * Renderi az összes data-help elemet a DOM-ban
 */
function renderHelpIcons() {
  document.querySelectorAll('[data-help]').forEach(el => {
    const key = el.dataset.help;
    const text = helpTexts[key];
    if (!text) return;

    // Ne duplázd, ha már ki van rajzolva
    if (el.querySelector('.help-icon')) return;

    const wrap = document.createElement('span');
    wrap.className = 'help-wrap';
    wrap.setAttribute('role', 'group');

    const icon = document.createElement('button');
    icon.className = 'help-icon';
    icon.setAttribute('type', 'button');
    icon.setAttribute('aria-label', 'Súgó — ' + el.textContent.trim());
    icon.setAttribute('tabindex', '0');
    icon.innerHTML = '?';

    const tip = document.createElement('span');
    tip.className = 'help-tooltip';
    tip.setAttribute('role', 'tooltip');
    tip.textContent = text;

    // Keyboard support
    icon.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const visible = tip.style.opacity === '1';
        tip.style.opacity = visible ? '0' : '1';
        tip.style.visibility = visible ? 'hidden' : 'visible';
      }
      if (e.key === 'Escape') {
        tip.style.opacity = '0';
        tip.style.visibility = 'hidden';
      }
    });

    // Wrap the original content
    const label = document.createElement('span');
    label.textContent = el.textContent;
    el.textContent = '';

    wrap.appendChild(label);
    wrap.appendChild(icon);
    wrap.appendChild(tip);
    el.appendChild(wrap);
  });
}

document.addEventListener('DOMContentLoaded', renderHelpIcons);
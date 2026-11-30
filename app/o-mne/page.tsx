
import Image from "next/image";
import Link from "next/link";
import "./o-mne.css";

// Po vložení fotografie do public/about-portrait.jpg změň na true.
const hasAboutPortrait = true;

// Doplň své profily. Prázdné adresy se zobrazí jako „Brzy doplním“.
const socialLinks = [
  { name: "LinkedIn", detail: "Profesní profil", href: "" },
  { name: "GitHub", detail: "Kód a projekty", href: "" },
  { name: "Další odkazy", detail: "Ostatní platformy", href: "" },
];


const personalTraits = [
  {
    number: "01",
    title: "Analytické myšlení",
    description:
      "V\u00A0této schopnosti se snažím aktivně zdokonalovat, protože schopnost analyzovat problémy a\u00A0kriticky vyhodnocovat informace považuji za základ programátorských i\u00A0dalších projektů, jako byla například moje Středoškolská odborná činnost.",
  },
  {
    number: "02",
    title: "Komunikativnost a\u00A0schopnost vysvětlovat",
    description:
      "Příležitostně se věnuji doučování, při kterém je důležité přizpůsobit způsob vysvětlování i\u00A0tempo potřebám druhého. Výzvou bývá také podat složitější látku srozumitelným způsobem. Díky tomu se ale učím i\u00A0já, protože si upevňuji znalosti, které již mám.",
  },
  {
    number: "03",
    title: "Práce v\u00A0týmu",
    description:
      "Spolupráci v\u00A0týmu jsem si vyzkoušel při školních projektech, nejvíce mě však posunulo vedení organizačního týmu akce Den hejtmanem. Uvědomil jsem si, že nejde jen o\u00A0to zajistit, aby vše fungovalo, ale také o\u00A0to, aby ostatní členové týmu mohli využít své silné stránky a\u00A0měli prostor přicházet s\u00A0vlastními nápady na zlepšení.",
  },
  {
    number: "04",
    title: "Systematický přístup",
    description:
      "Při studiu i\u00A0práci na projektech se snažím udržovat ve věcech pořádek a\u00A0rozdělovat si práci do jednotlivých kroků. Ne vždy je to snadné, ale pomáhá mi to udržet si přehled a\u00A0soustředit se na to, co je v\u00A0danou chvíli nejdůležitější.",
  },
  {
    number: "05",
    title: "Ochota učit se a\u00A0rozvíjet",
    description:
      "Tuto vlastnost pro mě nepředstavuje jen samotné studium ve škole, ale především schopnost učit se samostatně, aktivně vyhledávat nové informace a\u00A0věnovat se tématům, která mě zajímají a\u00A0posouvají dál.",
  },
];


export default function AboutPage() {
  return (
    <main className="about-page">
      <div className="about-container">
        <header className="about-hero">
          <h1>
            O mně<span className="about-accent">.</span>
          </h1>
          <p>
            Tady se o dozvíte trochu víc o tom, kdo jsem a co mě zajímá.
          </p>
        </header>

        <section
          className="about-intro"
          aria-labelledby="about-intro-title"
        >
          <div className="about-photo-art">
            <div className="about-photo-ring" aria-hidden="true" />
            <div className="about-photo-frame">
              {hasAboutPortrait ? (
                <Image
                  src="/about-portrait.png"
                  alt="Portrét Jakuba Vávry"
                  fill
                  priority
                  sizes="(max-width: 1000px) 90vw, 40vw"
                  className="portrait-image"
                />
              ) : (
                <div className="about-photo-placeholder">
                  <span className="about-photo-initials">
                    JV<span>.</span>
                  </span>
                  <span className="about-photo-hint">
                    Místo pro fotografii
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="about-intro-copy">
            <span className="about-kicker">01 / PŘEDSTAVENÍ</span>
            <h2 id="about-intro-title">
              Ahoj, jsem <span>Jakub.</span>
            </h2>
            
            <p>
              Studuji <strong>Podnikovou informatiku na Masarykově
              univerzitě</strong>. Zajímá mě propojení dat, ekonomie a&nbsp;
              technologií a&nbsp;možnosti jejich využití při řešení praktických
              problémů.
            </p>

            <p>
              Studium doplňuji vlastními projekty, díky kterým si ověřuji
              získané znalosti v&nbsp;praxi, rozšiřuji si
              obzory a&nbsp;objevuji oblasti, kterým bych se chtěl v&nbsp;budoucnu
              věnovat. Příležitostně se také věnuji doučování.
            </p>

            <p>
              Volný čas rád trávím s&nbsp;kamarády a&nbsp;lidmi, na kterých mi záleží.
              Chvíle o&nbsp;samotě si zase rád zpestřím četbou, především fantasy
              a&nbsp;detektivek, nebo sportem. Dříve jsem se hodně věnoval také
              modelaření, na které mi dnes bohužel nezbývá tolik času.
              K&nbsp;práci nebo při procházce si rád pouštím metal.
            </p>

            <Link href="/studium" className="about-text-link">
              Více o mém studiu <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>

        {/* Osobní vlastnosti */}
        <section
          className="about-traits"
          aria-labelledby="about-traits-title"
        >
          <div className="about-traits-layout">
            <div className="about-traits-heading">
              <span className="about-kicker">02 / MOJE VLASTNOSTI</span>
              <h2 id="about-traits-title">
                Jak přistupuji k práci
                <span className="about-accent">.</span>
              </h2>
            </div>

            <div className="about-traits-grid">
              {personalTraits.map((trait) => (
                <article className="about-trait" key={trait.number}>
                  <span className="about-trait-number">
                    {trait.number}
                  </span>
                  <h3>{trait.title}</h3>
                  <p>{trait.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section
        id="kontakt"
        className="about-contact"
        aria-labelledby="about-contact-title"
      >
        <div className="about-container">
          <div className="about-section-heading about-contact-heading">
            <div>
              <span className="about-kicker">03 / SPOJME SE</span>
              <h2 id="about-contact-title">
                Kontakt<span className="about-accent">.</span>
              </h2>
            </div>
          </div>

          <a
            className="about-email-card"
            href="mailto:jakub07vavra@email.cz"
          >
            <span className="about-email-caption">NAPIŠTE MI E-MAIL</span>
            <span className="about-email-address">
              jakub07vavra@email.cz
            </span>
            <span className="about-email-arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <div
            className="about-social-list"
            aria-label="Sociální sítě a další profily"
          >
            {socialLinks.map((social) =>
              social.href ? (
                <a
                  key={social.name}
                  className="about-social-item"
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="about-social-name">
                    {social.name}
                  </span>
                  <span className="about-social-detail">
                    {social.detail}
                  </span>
                  <span className="about-social-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                <div
                  key={social.name}
                  className="about-social-item about-social-disabled"
                >
                  <span className="about-social-name">
                    {social.name}
                  </span>
                  <span className="about-social-detail">
                    Brzy doplním
                  </span>
                  <span className="about-social-arrow" aria-hidden="true">
                    —
                  </span>
                </div>
              )
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

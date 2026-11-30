/**
 * Obsah stránky Projekty.
 * Přidání projektu = nový objekt v poli projects.
 * Přílohy vkládej do public/projects/ a uveď cestu začínající /projects/.
 */

import type { ReactNode } from "react";

export type StudyLevel = "bachelor" | "secondary";

export type ProjectAttachment = {
  label: string;
  href: string;
  type: "pdf" | "zip";
};

export type PortfolioProject = {
  id: string;
  title: string;
  description: ReactNode;
  studyLevel: StudyLevel;
  year: number;
  /** Nepovinné datum YYYY-MM-DD pro řazení uvnitř stejného roku. */
  date?: string;
  /** Například název kurzu nebo školy. */
  context?: string;
  tags: string[];
  attachments: ProjectAttachment[];
};

export const studyLevels: {
  id: StudyLevel;
  title: string;
  description: string;
}[] = [
  {
    id: "bachelor",
    title: "Bakalářské studium",
    description: "Masarykova univerzita · Podniková informatika",
  },
  {
    id: "secondary",
    title: "Středoškolské studium",
    description: "Gymnázium Brno, Vídeňská · Programování 6l",
  },
];

// UKÁZKOVÝ OBSAH – nahraď vlastními projekty nebo položky smaž.
export const projects: PortfolioProject[] = [
  /*{
    id: "ukazka-vs-2026",
    title: "Ukázkový vysokoškolský projekt",
    description:
      "Zde bude stručná anotace projektu: jaký problém řešil, jaký postup byl použit a jaký byl výsledek. Popis může mít dvě až tři věty.",
    studyLevel: "bachelor",
    year: 2026,
    context: "Název předmětu · ukázka",
    tags: ["Analýza", "Python", "Studijní projekt"],
    attachments: [],
  },*/
  {
    id: "soc-2025",
    title: "Výukový chatbot pro Programování",
    description: (
    <>
      <div className="project-descriptionSection">
        <span className="project-subheading">Kontext</span>
        <p>
          Zapojil jsem se do celostátní soutěže Středoškolská odborná činnost (SOČ), která
          studentům umožňuje vyzkoušet si vědeckou práci. Svůj projekt zaměřený na
          vývoj specializovaného chatbota pro vzdělávání jsem úspěšně obhájil ve školním
          i&nbsp;krajském kole a&nbsp;mohl tak reprezentovat Jihomoravský kraj na celostátní
          přehlídce v&nbsp;Teplicích.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co jsem se naučil</span>
        <p>
          Největším přínosem pro mě byla první zkušenost se psaním odborného textu. Jelikož šlo
          o&nbsp;můj dosud největší projekt, naučil jsem se, jak důležité je plánovat a&nbsp;rozvrhnout si
          jednotlivé kroky do několika měsíců. Důležitou zkušeností pak byla i&nbsp;samotná obhajoba – 
          musel jsem výsledky své práce shrnout do několikaminutové prezentace
          a&nbsp;svůj projekt přesvědčivě „prodat“ odborné porotě.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co bych příště změnil</span>
        <p>
          Zpětně vidím, že jsem strávil až příliš času psaním teoretické části, přestože šlo
          především o&nbsp;prakticky zaměřený projekt. Přisuzuji to tomu, že jsem podobný text
          psal poprvé. Příště bych si ale čas lépe rozvrhl, abych mohl více rozvinout samotnou
          praktickou část a&nbsp;naplno využít její potenciál.
        </p>
      </div>
    </>
  ),
    studyLevel: "secondary",
    year: 2025,
    tags: ["Programování", "AI", "Středoškolská odborná činnost"],
    attachments: [
      {
        label: "Plný text odborné práce",
        href: "/projects/SOČ - Jakub Vávra - Výukový chatbot pro programování.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "gvidlearn-2025",
    title: "Kvízová aplikace s editorem",
        description: (
    <>
      <div className="project-descriptionSection">
        <span className="project-subheading">Kontext</span>
        <p>
          Tento projekt jsem vytvořil jako seminární práci do předmětu Programování. Zadáním bylo vytvořit
          aplikaci na účení s&nbsp;grafickým rozhraním v&nbsp;Javě. Nad rámec zadání jsem přidal integrovaný editor 
          pro úpravu kurzů.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co jsem se naučil</span>
        <p>
          V&nbsp;rámci tohoto projektu jsem si osvojil základní pilíře objektově orientovaného programování
          a&nbsp;naučil se používat jazyk Java. Při psaní dokumentace jsem se taky naučil základy jazyku UML,
          který slouží pro vizualizaci a&nbsp;navrhování systémů.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co bych příště změnil</span>
        <p>
          Myslím si, že jsem mohl více času strávit nad návrhem uživatelského rozhraní, protože
          výsledek vypadá trochu zastarale. Taky je škoda, že jsem UML objevil až po vytvoření projektu,
          protože mi vytvoření kvalitního návrhu mohlo usnadnit následnou implementaci.
        </p>
      </div>

    </>
  ),
    studyLevel: "secondary",
    year: 2025,
    tags: ["Programování", "Ročníkový projekt"],
    attachments: [
      {
        label: "Dokumentace k projektu",
        href: "/projects/Gvidlearn_dokumentace.pdf",
        type: "pdf",
      },
      {
        label: "Zazipovaný projekt",
        href: "/projects/Projekt Gvidlearn.zip",
        type: "zip",
      },
    ],
  },
  {
    id: "hejtman-2026",
    title: "Volební aplikace pro soutěž Den hejtmanem",
    description: (
    <>
      <div className="project-descriptionSection">
        <span className="project-subheading">Kontext</span>
        <p>
          Tuto aplikaci jsem chtěl vytvořit po zkušenostech s organizováním soutěže Den hejtmanem.
          Její součástí jsou také simulované volby, jejichž výsledky je potřeba rychle vyhodnotit. 
          S&nbsp;rostoucím počtem účastníků se však ruční zpracování stalo bez specializovaného 
          nástroje prakticky neproveditelné.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co jsem se naučil</span>
        <p>
          Při vývoji projektu jsem si upevnil znalosti objektově orientovaného programování. 
          Částečně jsem navázal na svůj loňský projekt v&nbsp;Javě, ale snažil jsem se celkové zpracování 
          aplikace posunout na vyšší úroveň. Zaměřil jsem se především na uživatelskou přívětivost. Použil
          jsem například externí knihovny pro práci s&nbsp;PDF soubory, což koncovému uživateli výrazně 
          usnadňuje manipulaci s&nbsp;daty. Novou zkušeností pro mě byla práce 
          s&nbsp;pevně daným zadáním: průběh voleb a&nbsp;pravidla volebního systému přesně vymezily parametry, 
          kterým jsem musel aplikaci ušít na míru.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co bych příště změnil</span>
        <p>
          Celkově jsem byl s&nbsp;aplikací spokojen, přestože některé chyby jsem odhalil až při ostrém použití. 
          Proto bych příště věnoval větší pozornost testování, které bych více systematizoval, abych spolehlivě pokryl 
          všechny uživatelské scénáře. Více bych také zapojil budoucí uživatele už do fáze návrhu, protože 
          aplikaci jsem nevytvářel jen pro sebe, ale i&nbsp;pro ostatní členy organizačního týmu.
        </p>
      </div>

    </>
  ),
    studyLevel: "secondary",
    year: 2026,
    tags: ["Vlastní projekt", "Den hejtmanem"],
    attachments: [
      {
        label: "Dokumentace k projektu",
        href: "/projects/Volební_aplikace_Den_hejtmanem.pdf",
        type: "pdf",
      },
      {
        label: "Zazipovaný projekt",
        href: "/projects/VolebniKalkukacka.zip",
        type: "zip",
      },
    ],
  },
    
{
  id: "pp-2026",
  title: "Popis podnikatelského záměru",
  description: (
    <>
      <div className="project-descriptionSection">
        <span className="project-subheading">Kontext</span>
        <p>
          Projekt vznikl jako seminární práce do předmětu Podnikatelský plán 
          vyučovaného na&nbsp;ECON MUNI, jejímž cílem bylo vytvořit návrh podnikatelského 
          záměru pro fiktivní firmu.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co jsem se naučil</span>
        <p>
          Jednalo se o&nbsp;můj první ekonomicky zaměřený projekt, který mi umožnil
          se na&nbsp;konkrétním příkladu seznámit s&nbsp;využitím analytických metod, jako jsou
          Porterova analýza pěti sil, PESTLE nebo SWOT analýza. 
          Součástí práce byla také tvorba finančního plánu a&nbsp;zjednodušených finančních výkazů, 
          což jsou znalosti, které se mi budou hodit v&nbsp;předmětech zaměřených na&nbsp;účetnictví a&nbsp;podnikovou 
          ekonomiku.
        </p>
      </div>

      <div className="project-descriptionSection">
        <span className="project-subheading">Co bych příště změnil</span>
        <p>
          Největší výzvou pro mě bylo vymyslet samotnou podnikatelskou myšlenku, 
          přičemž jsem nakonec zvolil oblast, která je mi sice tematicky blízká, ale z&nbsp;hlediska případné 
          proveditelnosti poměrně ambiciózní. Pokud budu v&nbsp;budoucnu 
          zpracovávat podobnou případovou studii, zamyslel bych se více nad tím, jestli nezvolit 
          jednodušší příklad, který by mi třeba nebyl tak blízký, ale pomohl by mi metody snáze 
          aplikovat.
        </p>
      </div>

    </>
  ),
  studyLevel: "secondary",
  year: 2026,
  tags: ["Podnikatelský plán", "Seminární práce", "Případová studie"],
  attachments: [
    {
      label: "Text seminární práce",
      href: "/projects/Podnikatelský_záměr.pdf",
      type: "pdf",
    },
  ],
},

];

/*
 * PŘÍKLAD PŘILOŽENÍ SOUBORŮ (až je opravdu vložíš do public/projects/):
 * attachments: [
 *   { label: "Zobrazit práci", href: "/projects/moje-prace.pdf", type: "pdf" },
 *   { label: "Zdrojové soubory", href: "/projects/moje-prace.zip", type: "zip" },
 * ],
 */

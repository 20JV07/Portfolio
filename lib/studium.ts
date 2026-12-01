export type Course = {
  slug: string;
  code: string;
  name: string;
  description: string;
  competencies: string[];
  reflection: string[];
  tags?: string[];
};

export type Semester = {
  number: number;
  label: string;
  period: string;
  completed: boolean;
  courses: Course[];
};

// Pokud chceš zobrazovat připravené magisterské studium, změň na true.
export const SHOW_MASTERS = false;

// Předměty prvního semestru; anotace, kompetence a reflexe zatím zůstávají ukázkové.
// Slug je shodný s přesným kódem předmětu (včetně velikosti písmen).
export const bachelorSemesters: Semester[] = [
  {
    number: 1,
    label: "1. semestr",
    period: "Podzim 2026",
    completed: true, // znamená „aktuální/otevřený“; po absolvování můžeš zachovat true
    courses: [
      {
        slug: "IB000ext",
        code: "IB000ext",
        name: "Matematické základy informatiky",
        description:
          "Předmět vytváří formální a pojmový základ nezbytný pro teoretickou informatiku. Pokrývá logickou strukturu matematických vět, důkazové techniky včetně matematické indukce a diskrétní struktury, jako jsou množiny, relace, funkce a\u00A0grafy. Cílem je osvojit si přesnou formulaci tvrzení a schopnost aplikovat formální aparát v navazujícím studiu i praxi.",
        competencies: [
          "Tvorba a formulace matematických důkazů",
          "Práce s diskrétními matematickými strukturami",
          "Rozvoj logického a abstraktního uvažování",
        ],
        reflection: [
          "Matematické základy informatiky vnímám jako nejtěžší předmět prvního semestru. Největší potíže mi dělala především tvorba matematických důkazů. Bylo pro mě náročné zvyknout si na přesné matematické vyjadřování a\u00A0formulování myšlenek tak, aby byly logicky správné a\u00A0jednoznačné. Na druhou stranu jsem díky předchozím zkušenostem s\u00A0programováním dokázal v\u00A0některých tématech vidět přesah do praxe. Zajímavé mi přišly zejména relace a\u00A0grafy, které lze využít například při modelování vztahů mezi daty v\u00A0databázích, znázornění závislostí mezi jednotlivými částmi programu nebo hledání cest v navigačních systémech. Předmět mi tak ukázal, že matematické koncepty, které se zpočátku mohou zdát poměrně abstraktní, mají v\u00A0informatice konkrétní využití."
        ],
        tags: ["1. semestr", "MUNI FI"],
      },
      
      {
        slug: "IB113",
        code: "IB113",
        name: "Úvod do programování a\u00A0algoritmizace",
        description:
          "Kurz systematicky uvádí do základních principů algoritmizace a\u00A0procedurálního programování s praktickým využitím jazyka Python. Pokrývá klíčové programátorské konstrukce – od řízení běhu programu přes datové typy a funkce až po implementaci základních algoritmů. Důraz je kladen na osvojení univerzálních programátorských návyků přenositelných do dalších technologií.",
        competencies: [
          "Rozšíření znalostí programovacího jazyka Python",
          "Efektivní využití Pythonu ve složitějších úlohách",
          "Rozvoj algoritmického a logického myšlení",
        ],
        reflection: [
          "Python jsem ovládal již před začátkem semestru, takže pro mě většina probírané látky představovala spíše opakování a\u00A0upevnění dosavadních znalostí. Přesto jsem byl za tento předmět rád, protože jsem jiný předmět zaměřený na programování v\u00A0tomto semestru neměl. Za největší přínos považuji změnu mého přístupu k\u00A0Pythonu. Dříve jsem měl tendenci přenášet do Pythonu postupy známé například z\u00A0jazyka C, během kurzu jsem se více zaměřoval na využívání nástrojů a\u00A0konstrukcí, které Python nabízí. Předmět mi proto zlepšit styl, jakým Python používám."

        ],
        tags: ["1. semestr", "MUNI FI"],
      },
      {
        slug: "PB001",
        code: "PB001",
        name: "Úvod do informačních technologií",
        description:
          "Předmět poskytuje komplexní orientaci v moderních informačních technologiích, jejich hardwarových i softwarových komponentách a základních principech fungování operačních systémů a počítačových sítí. Vedle technických souvislostí a\u00A0systémového pohledu klade důraz také na etické, společenské a bezpečnostní rozměry práce v IT.",
        competencies: [
          "Etické a společenské aspekty IT",
          "Aktuální bezpečnostní hrozby v IT",
          "Teoretické aspekty – počítačové sítě, operační systémy",
        ],
        reflection: [
          "Způsob výuky v\u00A0tomto předmětu mi vůbec nesedl. Frontální přednášky doprovázené dlouhými prezentacemi plnými zkratek mi nevyhovoval a\u00A0často pro mě bylo obtížné udržet pozornost. Za přínosné považuji rozšíření znalostí v\u00A0oblasti počítačových sítí a\u00A0operačních systémů. Pozitivně hodnotím také to, že vyučující otevírali témata, jako jsou bezpečnostní rizika IT služeb nebo jejich společenské dopady. Těmto souvislostem se podle mě v\u00A0technicky zaměřených předmětech nevěnuje vždy dostatečná pozornost, přestože jsou pro pochopení širší role informačních technologií důležité."

        ],
        tags: ["1. semestr", "MUNI FI"],
      },
      {
        slug: "BDX_AKAP",
        code: "BDX_AKAP",
        name: "Akademické psaní",
        description:
          "Předmět provází celým procesem tvorby a prezentace odborného textu – od volby tématu a kritického hodnocení zdrojů přes samotnou stavbu práce až po její technické a formální zpracování. Důraz klade na etiku vědeckovýzkumné práce a\u00A0přináší přehled klíčových výzkumných metod využívaných ve\u00A0společenských a ekonomických vědách.",
        competencies: [
          "Využití nástrojů, které MUNI nabízí",
          "Formalizace procesu psaní odborné práce",
          "Používání AI při psaní akademického textu",
        ],
        reflection: [
          "Předmět hodnotím pozitivně, přestože pro mě nebyl prvním setkáním s\u00A0odborným stylem. Podle mého názoru je potřeba schopnost psát odborné testy průběžně procvičovat, protože bez pravidelného využívání se některé postupy snadno zapomínají. Za největší přínos považuji formalizaci celého procesu tvorby odborné práce. Jednotlivé návody a\u00A0doporučení jsou přehledně soustředěny na jednom místě, takže se k\u00A0nim mohu vracet i\u00A0při zpracování dalších prací. Užitečné pro mě bylo také představení knihovních služeb MUNI, především systému Discovery, díky kterému mají studenti přístup k\u00A0placeným odborným zdrojům. Oceňuji rovněž důraz vyučujících na smysluplné využívání nástrojů umělé inteligence při akademickém psaní."
        ],
        tags: ["1. semestr", "MUNI ECON"],
      },
      {
        slug: "BPE_MIE1",
        code: "BPE_MIE1",
        name: "Mikroekonomie 1",
        description:
          "Předmět objasňuje základní principy fungování tržního mechanismu a chování ekonomických subjektů. Pokrývá koncepty nabídky, poptávky, elasticity, nákladů, tržních struktur i\u00A0externalit a zkoumá dopady hospodářské politiky. Cílem je osvojit si mikroekonomické analytické nástroje a schopnost aplikovat je na hodnocení reálných ekonomických situací bez obvyklých analytických chyb.",
        competencies: [
          "Ekonomické uvažování a rozhodování",
          "Analýza tržního prostředí",
          "Interpretace ekonomických souvislostí",
        ],
        reflection: [
          "Tento předmět pro mě byl jeden z\u00A0náročnějších, protože jsem se s\u00A0většinou probírané látky setkal poprvé. Příprava mi zabrala poměrně dost času, ale zpětně ji považuji za smysluplnou. Velmi užitečná pro mě byla učebnice od Gregoryho Mankiwa, která dokázala i\u00A0složitější ekonomické principy vysvětlit srozumitelně. Oceňuji také organizaci seminářů, během kterých jsme společně procházeli praktické příklady. Přínosné pro mě bylo rovněž propojení teorie s\u00A0aktuálním děním prostřednictvím článků a\u00A0příkladů z\u00A0reálného života. Díky tomu jsem se postupně naučil v\u00A0jednoduchých tržních situacích rozpoznávat mikroekonomické souvislosti. Zaujalo mě také matematické pozadí předmětu. Především práce s\u00A0derivacemi mi pomohla změnit pohled na jejich praktický význam – přestal jsem je vnímat pouze jako matematickou operaci a\u00A0začal je chápat jako nástroj pro popis změn, například mezních nákladů."

        ],
        tags: ["1. semestr", "MUNI ECON"],
      },
      {
        slug: "BPH_USPI",
        code: "BPH_USPI",
        name: "Úvod do studia podnikové informatiky",
        description:
          "Kurz uvádí do specifik vysokoškolského studia a systematizuje klíčové kompetence oboru podnikové informatiky. Zaměřuje se na\u00A0rozvoj kritického, systémového a interdisciplinárního myšlení i\u00A0moderních stylů učení, jako je peer teaching či Bloomova taxonomie. Cílem je poskytnout ucelený přehled o studijním programu a ukázat praktické možnosti aplikace nabytých znalostí.",
        competencies: [
          "Orientace v oboru podnikové informatiky",
          "Způsoby učení na vysoké škole",
          "Správné využití AI při studiu",
        ],
        reflection: [
          "Nejvíce mě v\u00A0tomto předmětu zaujaly praktické workshopy. Jeden z\u00A0nich byl zaměřený na využití nástrojů umělé inteligence při studiu a\u00A0druhý věnovaný kariérnímu rozvoji. Během toho druhého jsem se poprvé setkal s\u00A0využitím vlastního portfolia jako součástí životopisu. Právě toto mě přivedlo k\u00A0založení tohoto webu, na kterém chci postupně prezentovat své studijní a\u00A0vlastní projekty. Předmět mi tak kromě základní orientace v\u00A0oboru pomohl získat i\u00A0konkrétní inspiraci pro další studium a\u00A0osobní rozvoj."

        ],
        tags: ["1. semestr", "MUNI ECON"],
      },
      {
        slug: "BPJ_JI1A",
        code: "BPJ_JI1A",
        name: "Jazyk I/1 - Angličtina",
        description:
          "Předmět uvádí do specifik formální odborné komunikace v\u00A0ekonomickém a obchodním kontextu. Zaměřuje se na rozvoj lingvistických, pragmatických a sociolingvistických dovedností, rozšíření odborné slovní zásoby a zvládnutí gramatických struktur typických pro odborný styl. Důraz klade na aktivní využití jazyka v mluveném i písemném projevu a na reálné komunikační situace.",
        competencies: [
          "Ekonomická a obchodní slovní zásoba",
          "Prezentování odborných témat v angličtině",
          "Profesionální písemná komunikace",
        ],
        reflection: [
          "Tento předmět mě velmi mile překvapil. Bylo pro mě osvěžující, že jsme se místo obvyklých témat, jako jsou kamarádi, volný čas nebo zeměpis, na která jsem byl zvyklý ze střední školy, zaměřili na ekonomická a\u00A0obchodní témata. Díky tomu jsem se setkal s\u00A0velkým množstvím nové odborné slovní zásoby, kterou budu muset ještě procvičovat, abych ji dokázal aktivně používat. Celkově mi ale vyhovovalo svižné tempo kurzu a\u00A0jeho praktické zaměření. Jsem také rád, že jsem měl možnost dvakrát prezentovat před spolužáky. Považuji za užitečné si čas od času procvičit vystupování před publikem, navíc v\u00A0anglickém jazyce. Předmět pro mě tak představoval příjemnou změnu oproti dosavadní výuce angličtiny a\u00A0motivoval mě k\u00A0dalšímu rozvíjení odborné slovní zásoby."

        ],
        tags: ["1. semestr", "MUNI ECON"],
      },
      {
        slug: "BPM_MAEK",
        code: "BPM_MAEK",
        name: "Matematika pro ekonomy",
        description:
          "Kurz se soustředí na matematické nástroje využívané pro popis, modelování a řešení dynamických systémů v ekonomii a\u00A0podnikovém řízení. Zprostředkovává aparát nezbytný pro kvantitativní analýzu reálných problémů trhu a firem. Cílem je vytvořit pevný základ pro samostatnou práci s odbornou literaturou a úspěšné zvládnutí navazujících specializovaných předmětů.",
        competencies: [
          "Upevnění středoškolských matematických znalostí",
          "Seznámení se základy pokročilejších matematických metod",
          "Aplikace matematických metod na ekonomické úlohy",
        ],
        reflection: [
          "Poměrně velkou část probírané látky jsem již znal ze střední školy, přesto pro mě byl předmět přínosný. Nejvíce oceňuji důraz na schopnost převést slovní zadání ekonomického problému do podoby matematické úlohy. Právě v\u00A0této oblasti mám stále prostor se zlepšovat, protože správně pochopit zadání a\u00A0zvolit vhodný matematický postup pro mě není vždy jednoduché. Některé probírané metody pro mě byly také nové, ale nejvíce si z\u00A0předmětu odnáším poznání, jak lze matematiku prakticky využívat při řešení ekonomických problémů. Právě toto propojení s\u00A0praxí mi na středoškolské matematice chybělo a\u00A0pomohlo mi lépe pochopit její význam v\u00A0dalším studiu."

        ],
        tags: ["1. semestr", "MUNI ECON"],
      },
    ],
  },
 /* { number: 2, label: "2. semestr", period: "Jaro 2027", completed: false, courses: [] },
  { number: 3, label: "3. semestr", period: "Podzim 2027", completed: false, courses: [] },
  { number: 4, label: "4. semestr", period: "Jaro 2028", completed: false, courses: [] },
  { number: 5, label: "5. semestr", period: "Podzim 2028", completed: false, courses: [] },
  { number: 6, label: "6. semestr", period: "Jaro 2029", completed: false, courses: [] },*/
];

// Připravené, ale skryté magisterské studium.
export const masterSemesters: Semester[] = Array.from({ length: 4 }, (_, index) => ({
  number: index + 1,
  label: `${index + 1}. semestr`,
  period: "Zatím neplánováno",
  completed: false,
  courses: [],
}));

export function findCourse(slug: string): Course | undefined {
  return [...bachelorSemesters, ...masterSemesters]
    .flatMap((semester) => semester.courses)
    .find((course) => course.slug === slug);
}

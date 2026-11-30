import Link from "next/link";
import {
  bachelorSemesters,
  masterSemesters,
  SHOW_MASTERS,
  type Semester,
} from "../../lib/studium";
import StudyShell from "./StudyShell";

function SemesterCard({ semester }: { semester: Semester }) {
  return (
    <article
      className={`study-semesterCard ${!semester.completed ? "study-semesterMuted" : ""}`}
      aria-label={`${semester.label}, ${semester.period}${!semester.completed ? ", zatím neabsolvováno" : ""}`}
    >
      <div className="study-semesterHeading">
        <span className={`study-status ${semester.completed ? "study-statusActive" : ""}`}>
          {semester.completed ? "Aktuální" : "Připravuje se"}
        </span>
      </div>
      <h3>{semester.label}</h3>
      <p className="study-semesterPeriod">{semester.period}</p>
      {semester.completed ? (
        semester.courses.length ? (
          <ul className="study-courseList">
            {semester.courses.map((course) => (
              <li key={course.slug}>
                <Link className="study-courseLink" href={`/studium/${course.slug}`}>
                  <span className="study-courseCode">{course.code}</span>
                  <span className="study-courseName">{course.name}</span>
                  <span className="study-linkArrow" aria-hidden="true">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="study-emptyText">Kurzy budou doplněny.</p>
        )
      ) : (
        <p className="study-futureText">Obsah tohoto semestru postupně doplním.</p>
      )}
    </article>
  );
}

export default function StudiumPage() {
  return (
    <StudyShell>
      <main className="study-page">
        <div className="study-container">
          <header className="study-hero">
            <h1>Studium<span className="study-accent">.</span></h1>
            <p>
              Přehled mého vzdělávání, absolvovaných předmětů a dovedností,
              které si během studia postupně osvojuji.
            </p>
          </header>

          <section className="study-studySection" aria-labelledby="bachelor-title">
            <div className="study-sectionHeading">
              <div>
                <h2 id="bachelor-title">Bakalářské studium</h2>
                <p>Masarykova univerzita · Podniková informatika</p>
              </div>
              <span className="study-sectionChip">2026–2029 · 6 semestrů</span>
            </div>
            <div className="study-semesterGrid">
              {bachelorSemesters.map((semester) => (
                <SemesterCard key={semester.number} semester={semester} />
              ))}
            </div>
          </section>

          {SHOW_MASTERS && (
            <section className="study-studySection" aria-labelledby="master-title">
              <div className="study-sectionHeading">
                <div>
                  <h2 id="master-title">Magisterské studium</h2>
                  <p>Informace doplním později.</p>
                </div>
                <span className="study-sectionChip">4 semestry</span>
              </div>
              <div className="study-semesterGrid">
                {masterSemesters.map((semester) => (
                  <SemesterCard key={semester.number} semester={semester} />
                ))}
              </div>
            </section>
          )}

          
          <section className="study-studySection" aria-labelledby="secondary-title">
            <div className="study-sectionHeading">
              <div>
                <h2 id="secondary-title">Středoškolské studium</h2>
                <p>Gymnázium Brno, Vídeňská · Programování 6l</p>
              </div>
            </div>

            <div className="study-secondaryCard">
              

              <div className="study-secondaryContent">
                <h3>Od programování k Podnikové informatice</h3>

                <div className="study-secondaryText">
                  
                  <p>
                    Své středoškolské vzdělání jsem absolvoval na Gymnáziu
                    Brno, Vídeňská, kde jsem studoval šestiletý obor zaměřený
                    na programování. Ze stejnojmenného předmětu jsem také
                    maturoval.
                  </p>

                  <p>
                    Vedle výuky jsem se také aktivně zapojoval do organizace
                    různých akcí, které škola pořádala. Jednalo se například
                    o&nbsp;propagaci školy na veletrzích nebo Dni otevřených dveří, ale
                    také o&nbsp;zajímavější projekty, jako je celostátní přehlídka
                    gymnaziálních sborů Gymnasia Cantant a soutěž pro jihomoravské
                    středoškoláky Den hejtmanem. Právě díky tomuto projektu jsem
                    se poprvé seznámil s&nbsp;Ekonomicko-správní fakultou MUNI,
                    která se do programu také zapojuje. S&nbsp;fakultou jsem se
                    setkal také prostřednictvím své Středoškolské odborné činnosti,
                    při níž mi odborné vedení poskytoval školitel z&nbsp;této
                    fakulty. V&nbsp;maturitním ročníku jsem navíc na této fakultě
                    absolvoval seminář Podnikatelský plán.
                  </p>

                  <p>
                    Tyto zkušenosti postupně rozšířily můj původní zájem
                    o&nbsp;programování o&nbsp;další oblasti, zejména ekonomii
                    a&nbsp;praktické využití technologií. Uvědomil jsem si, že se
                    nechci profilovat pouze v&nbsp;jednom oboru, ale rozvíjet své
                    znalosti napříč různými oblastmi. Nejvíce mé představě
                    odpovídal studijní obor Podniková informatika.
                  </p>
                </div>

                <Link href="/projekty#projects-secondary" className="study-secondaryLink">
                  Prohlédnout středoškolské projekty
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </div>
          </section>

        </div>
      </main>
    </StudyShell>
  );
}

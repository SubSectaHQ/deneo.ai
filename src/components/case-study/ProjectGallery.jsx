import Shot from '@/components/ui/Shot';
import { PROJECT_SHOTS } from '@/lib/projectShots';

/**
 * The plates: the real screenshots on file for this record.
 *
 * This component previously read project.gallery, which is [] on all seven
 * records, so it rendered nothing on every page it appeared on. The screenshots
 * that do exist live in PROJECT_SHOTS, and they are the only visual evidence on
 * the site that is not a claim, so this is repointed at them and served through
 * <Shot> for intrinsic dimensions and a blurred placeholder.
 *
 * Two projects — caniscan and subsecta-arts — have no capture at all. They get an
 * empty state that says so and carries the architecture sentence instead. The
 * alternative, a hand-drawn mockup of a UI that has not been photographed, is a
 * fabricated screenshot, and a fabricated screenshot is the single most
 * recognisable artefact of machine authorship.
 *
 * MSGAINS has 13 plates and CHOOKSHED 8. Dumping 13 screenshots into a page is a
 * contact sheet, not evidence, so VISIBLE are shown and the remainder sit behind a
 * <details> — collapsed, so their <img> tags stay out of the initial layout.
 */

const VISIBLE = 4;

/** The first sentence of the architecture note, as a caption for the empty state. */
const firstSentence = (text) => {
  const match = String(text ?? '').match(/^[^.!?]+[.!?]/);
  return match ? match[0].trim() : String(text ?? '').trim();
};

function Plate({ project, shot, n, tall = false }) {
  return (
    <figure>
      <div className={`mount overflow-hidden ${tall ? 'aspect-[16/10]' : 'aspect-[4/3]'}`}>
        <Shot
          name={shot.name}
          alt={`${project.title} — ${shot.caption}`}
          className="h-full w-full object-cover"
        />
      </div>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4">
        <span className="small-print">{shot.caption}</span>
        <span className="folio shrink-0">Plate {String(n).padStart(2, '0')}</span>
      </figcaption>
    </figure>
  );
}

export default function ProjectGallery({ project, id }) {
  const shots = PROJECT_SHOTS[project.slug] ?? [];
  const [lead, ...rest] = shots;
  const shown = rest.slice(0, VISIBLE - 1);
  const held = rest.slice(VISIBLE - 1);
  // A single trailing plate at one third width reads as a mistake, so the row
  // only splits into thirds once there are three plates to fill it.
  const cols = shown.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2';

  return (
    <section id={id} className="register-section md:scroll-mt-12" aria-labelledby={`${id}-heading`}>
      <div className="shell py-12 md:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 pb-8">
          <h2 id={`${id}-heading`} className="folio folio-signal">
            Plates
          </h2>
          <span className="folio shrink-0">
            {shots.length === 0
              ? 'none on file'
              : `${String(shots.length).padStart(2, '0')} on file`}
          </span>
        </div>

        {shots.length === 0 ? (
          <div className="mount ruled px-6 py-12 md:px-12 md:py-20">
            <p className="folio">No screenshot on file for {project.title}</p>
            <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-[1.7] text-ink-2">
              {firstSentence(project.architecture)}
            </p>
          </div>
        ) : (
          <>
            {/* Deliberately not eager. The plates sit below the masthead, the
                summary, the ledger table and the contents strip — around 900px
                down on a laptop — so fetchPriority="high" here only takes
                bandwidth off the font files that render the LCP heading. */}
            <Plate project={project} shot={lead} n={1} tall />

            {shown.length > 0 && (
              <div className={`mt-10 grid gap-8 ${cols}`}>
                {shown.map((shot, i) => (
                  <Plate key={shot.name} project={project} shot={shot} n={i + 2} />
                ))}
              </div>
            )}

            {held.length > 0 && (
              <details className="group mt-10 rule-t pt-6">
                <summary className="folio inline-flex cursor-pointer list-none items-center gap-3 transition-colors duration-200 ease-register hover:text-ink-2 focus-visible:text-ink-2 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 border border-rule-strong transition-colors duration-200 ease-register group-open:border-signal group-open:bg-signal"
                  />
                  <span className="rule-in pb-0.5">
                    {String(held.length).padStart(2, '0')} further plates
                  </span>
                </summary>

                <div className="mt-8 grid gap-8 sm:grid-cols-3">
                  {held.map((shot, i) => (
                    <Plate key={shot.name} project={project} shot={shot} n={i + VISIBLE + 1} />
                  ))}
                </div>
              </details>
            )}
          </>
        )}
      </div>
    </section>
  );
}

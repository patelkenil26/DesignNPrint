import StoryStack from '@/components/sections/About/StoryStack';
import Reveal from '@/components/shared/Reveal';

/** "How we work" — one short paragraph beside three proof sheets that drift into a stack. */
export default function AboutStory() {
  return (
    <section className="bg-paper-deep/60 py-16 sm:py-24" aria-labelledby="story-heading">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-10 lg:grid-cols-2">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-muted">How we work</p>
          <h2 id="story-heading" className="mt-3 text-balance font-display text-3xl font-bold leading-tight text-ink sm:text-5xl">
            Complex jobs, delivered on time.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink/75">
            Our reliable workflow keeps the quality high from start to finish.
          </p>
        </Reveal>

        <StoryStack />
      </div>
    </section>
  );
}

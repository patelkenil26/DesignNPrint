import { ArrowRight } from 'lucide-react';
// import { preconnect } from 'react-dom'; // only needed by the video rail below
// import InvitationFanRail from '@/components/sections/home/InvitationFanRail'; // animated video rail — hidden for now
import LinkButton from '@/components/shared/LinkButton';
import SafeImage from '@/components/shared/SafeImage';
// import { invitationMediaHosts } from '@/data/invitationCatalogue';
import { invitationsCopy } from '@/data/invitationsData';
import { getFeaturedInvitationCards } from '@/lib/invitations';

/** How many sample designs the home page shows — the rest live on /invitations. */
const HOME_SAMPLE_COUNT = 4;

/**
 * Home-page invitations showcase, kept simple: a heading, four still sample designs and one button into the full
 * /invitations catalogue. The animated video rail (InvitationFanRail) is commented out; the older gallery is on
 * branch `archive/home-press-gallery`.
 */
export default function HomeInvitations() {
  // invitationMediaHosts.forEach((host) => preconnect(host));
  const sampleCards = getFeaturedInvitationCards().slice(0, HOME_SAMPLE_COUNT);

  return (
    <section className="bg-ink py-12 text-white sm:py-14" aria-labelledby="home-invitations-heading">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-yellow">{invitationsCopy.eyebrow}</p>
            <h2 id="home-invitations-heading" className="mt-2 text-balance font-display text-2xl font-bold leading-tight sm:text-4xl">
              {invitationsCopy.homeHeading}
            </h2>
          </div>
          <LinkButton href={invitationsCopy.path} variant="accent" size="sm">
            View all invitations <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </LinkButton>
        </div>

        {/* small posters: a swipeable row on phones, four across on desktop */}
        <ul className="-mx-5 mt-6 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible">
          {sampleCards.map((card) => (
            <li key={card.id} className="w-44 shrink-0 snap-start sm:w-52 lg:w-auto">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink-soft lg:aspect-[3/4]">
                <SafeImage
                  src={card.poster}
                  alt={`${card.title} — video invitation design`}
                  fill
                  unoptimized
                  sizes="(min-width: 1024px) 20rem, 13rem"
                  className="object-cover object-top"
                />
              </div>
              <p className="mt-2 truncate text-sm font-semibold">{card.title}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Animated video rail (hidden for now, uncomment with the imports above to restore)
      <div className="relative mt-8">
        <InvitationFanRail cards={getFeaturedInvitationCards()} label="Sample video invitations" />
      </div>
      */}
    </section>
  );
}

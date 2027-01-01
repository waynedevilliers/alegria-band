import Link from 'next/link';
import { content } from '@/data/content';
import { LiteYouTube } from '@/components/lite-youtube';

export function VideosSection() {
  return (
    <section
      id="videos"
      className="scroll-mt-24 space-y-8 bg-sand/40 px-4 py-20 pt-12 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <h2 className="font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
          {content.videos.title}
        </h2>
        <p className="mt-4 text-lg text-ink/75">{content.videos.intro}</p>
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 md:grid-cols-2">
          {content.videos.items.map((videoId, index) => (
            <LiteYouTube
              key={videoId}
              id={videoId}
              title={`Alegría! Video ${index + 1}`}
            />
          ))}
        </div>
        <p className="mt-4 text-sm text-ink/70">
          {content.videos.consentNote}{' '}
          <Link href="/datenschutz" className="text-sangria underline underline-offset-2">
            {content.videos.privacyLinkLabel}
          </Link>
          .
        </p>
      </div>
    </section>
  );
}

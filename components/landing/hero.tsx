import { ClaimForm } from './claim-form';
import { InstagramIcon, MailIcon, YouTubeIcon } from './social-icons';

const previewLinks = ['Latest video: Lisbon in 48h', 'My camera gear', 'Preset pack — [PRICE]', 'Newsletter'];

export function Hero() {
  return (
    <section id="top" className="bg-lime px-5 pt-20 pb-24 sm:px-10">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <h1 className="display text-[clamp(44px,7vw,88px)] text-forest">
            One link for everything you make.
          </h1>
          <p className="mt-6 mb-8 max-w-[500px] text-lg leading-[1.45] text-forest">
            Put your videos, shop, posts and socials on a single page. Share it in your Instagram,
            TikTok or YouTube bio in under a minute.
          </p>
          <ClaimForm />
        </div>

        <div className="flex justify-center rounded-panel bg-cobalt p-[clamp(24px,4vw,48px)]">
          <div
            role="img"
            aria-label="Preview of a Linkbase profile page"
            className="w-full max-w-[300px] rounded-device bg-ink p-2.5 shadow-[0_24px_64px_rgba(12,12,12,0.28)]"
          >
            <div className="flex flex-col items-center gap-2.5 rounded-panel bg-mist-100 px-[18px] pt-8 pb-6">
              <div className="flex size-[72px] items-center justify-center rounded-full bg-blush text-[26px] font-bold text-plum">
                MR
              </div>
              <div className="mt-1 text-[17px] font-bold">@mayaroams</div>
              <div className="mb-2 text-center text-[13px] text-mist-600">
                Travel films · slow mornings
              </div>
              {previewLinks.map((label) => (
                <div
                  key={label}
                  className="w-full rounded-link bg-neutral-0 p-3.5 text-center text-sm font-semibold"
                >
                  {label}
                </div>
              ))}
              <div className="mt-2 flex gap-3.5 text-ink">
                <InstagramIcon size={20} />
                <YouTubeIcon size={20} />
                <MailIcon size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

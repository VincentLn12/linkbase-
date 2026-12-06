import { FaqAccordion } from './faq-accordion';

export function Faq() {
  return (
    <section id="faq" className="bg-burgundy px-5 py-[104px] sm:px-10">
      <div className="mx-auto max-w-[760px]">
        <h2 className="display mb-10 text-center text-[clamp(36px,5vw,56px)] text-blush">
          Questions? Answered
        </h2>
        <FaqAccordion />
      </div>
    </section>
  );
}

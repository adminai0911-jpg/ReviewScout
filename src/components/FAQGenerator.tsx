'use client';

import { useState } from 'react';
import type { GuideFAQ } from '@/data/guides';

interface FAQGeneratorProps {
  productName: string;
  customFaqs?: GuideFAQ[];
}

export default function FAQGenerator({ productName, customFaqs }: FAQGeneratorProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const name = productName || 'this product';
  const nameLower = name.toLowerCase();

  let categoryQuestion = `What should buyers check before ordering the ${name}?`;
  let categoryAnswer = `Verify regional plug/voltage compatibility, seller warranty authorization (GST billing in India or official US/UK/EU retail coverage), and total landed cost after bank offers.`;

  if (
    nameLower.includes('headphone') ||
    nameLower.includes('airpods') ||
    nameLower.includes('earbuds') ||
    nameLower.includes('speaker') ||
    nameLower.includes('audio')
  ) {
    categoryQuestion = `How do battery life and codecs perform on the ${name}?`;
    categoryAnswer = `Real-world wireless endurance varies with volume and ANC usage. Verify whether your device supports the supported Bluetooth codec (such as AAC or LDAC) for best bitrate performance.`;
  } else if (
    nameLower.includes('macbook') ||
    nameLower.includes('ipad') ||
    nameLower.includes('laptop') ||
    nameLower.includes('tab') ||
    nameLower.includes('monitor') ||
    nameLower.includes('mouse')
  ) {
    categoryQuestion = `Which RAM/storage or connectivity specification offers the best value?`;
    categoryAnswer = `Prioritize long-term specs like 16GB unified memory on laptops and check USB-C DisplayPort/charging cable requirements so accessories do not add surprise costs later.`;
  } else if (
    nameLower.includes('camera') ||
    nameLower.includes('gopro') ||
    nameLower.includes('drone') ||
    nameLower.includes('insta360')
  ) {
    categoryQuestion = `Are there storage card or regional usage rules to keep in mind for the ${name}?`;
    categoryAnswer = `Pair high-bitrate 4K cameras with U3/V30 microSD cards, and for sub-250g drones always inspect current DGCA (India), FAA (US), or CAA/EASA airspace maps before flying.`;
  }

  const faqs: GuideFAQ[] =
    customFaqs && customFaqs.length > 0
      ? customFaqs
      : [
          {
            question: `Is the ${name} good value compared to rival models?`,
            answer: `ReviewScout compares core hardware specs, regional after-sales support, and typical street pricing across Amazon India, Flipkart, and major global stores before recommending any pick.`,
          },
          {
            question: categoryQuestion,
            answer: categoryAnswer,
          },
          {
            question: `Where can buyers compare India (₹) and Global ($) retailers for the ${name}?`,
            answer: `Use the Store Comparison section above to switch between India merchants (Amazon India, Flipkart, Croma, Reliance Digital) and Global stores (Amazon, Best Buy, Walmart, eBay).`,
          },
          {
            question: `Does buying through authorized links include manufacturer warranty?`,
            answer: `Yes — always choose official brand stores or fulfilled-by-retailer listings rather than grey-market third-party sellers so serial numbers qualify for local service centers.`,
          },
        ];

  return (
    <section className="mx-auto mt-8 max-w-4xl px-6 py-12">
      <div className="mb-10 flex items-center gap-4">
        <div className="h-px flex-grow bg-white/10" />
        <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
          Frequently Asked Questions
        </h2>
        <div className="h-px flex-grow bg-white/10" />
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          }),
        }}
      />

      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-md transition-all"
          >
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-white/5 focus:outline-none"
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              aria-expanded={openIndex === index}
            >
              <h3 className="text-base font-bold text-slate-100 sm:text-lg">{faq.question}</h3>
              <svg
                className={`h-5 w-5 shrink-0 text-indigo-400 transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`overflow-hidden px-6 transition-all duration-300 ${
                openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="border-t border-white/10 pt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}


import React from "react";

const Article3 = () => {
  const games = [
    {
      number: "01",
      name: "Dragon Tiger",
      provider: "SG",
      category: "Card-Based Game",
      keywords: "Dragon Tiger Game, Dragon Tiger SG, Dragon Tiger Online",
      description:
        "Dragon Tiger is the first featured game in the supplied 75Pak banner. Its artwork shows a colourful dragon and tiger theme. Visitors searching for Dragon Tiger Game, Dragon Tiger SG, or Dragon Tiger online game information can identify this title from the banner. Before playing any card-based or chance-based game, review its rules, payout information, and risks.",
    },
    {
      number: "02",
      name: "7Up 7Down",
      provider: "SG",
      category: "Dice Game",
      keywords: "7Up 7Down Game, 7 Up 7 Down SG, Seven Up Seven Down",
      description:
        "The second game card displays 7Up 7Down with dice artwork. The title also appears on the mobile screen shown in the banner. People searching for 7Up 7Down Game, Seven Up Seven Down, or 7Up 7Down SG can find its visual reference here. Check the actual game instructions and understand that outcomes may involve chance.",
    },
    {
      number: "03",
      name: "Fortune Gems",
      provider: "JILI",
      category: "Slot-Style Game",
      keywords: "Fortune Gems Game, Fortune Gems JILI, JILI Fortune Gems",
      description:
        "Fortune Gems is shown with a golden decorative design and a JILI label. It is one of the prominent titles in the 75Pak game collection graphic. Users searching for Fortune Gems Game, JILI Fortune Gems, or Fortune Gems slot information can use this section to identify the displayed title. The banner does not confirm current availability or specific game mechanics.",
    },
    {
      number: "04",
      name: "Wild Bounty Showdown",
      provider: "SG",
      category: "Western-Themed Game",
      keywords: "Wild Bounty Showdown, Wild Bounty SG, Bounty Showdown Game",
      description:
        "Wild Bounty Showdown appears with western-style artwork and a character wearing a hat. The banner places it among the featured 75Pak games. This section covers the title for visitors searching for Wild Bounty Showdown, Wild Bounty SG, or western-themed online game information. Always check the rules supplied with the actual game.",
    },
    {
      number: "05",
      name: "Chicken Road 2",
      provider: "SG",
      category: "Arcade-Style Game",
      keywords: "Chicken Road 2, Chicken Road Game, Chicken Road SG",
      description:
        "Chicken Road 2 is displayed with a cartoon chicken illustration. Its colourful design makes it visually different from the other game cards. Visitors searching for Chicken Road 2 Game, Chicken Road SG, or Chicken Road online game information can identify the title shown in the banner. Do not assume that a particular result or reward is guaranteed.",
    },
    {
      number: "06",
      name: "7Up 7Down",
      provider: "JILI",
      category: "Dice Game",
      keywords: "7Up 7Down JILI, JILI Dice Game, 7 Up 7 Down Game",
      description:
        "A second 7Up 7Down illustration is displayed in the banner with a JILI label. This is a separate visual listing from the SG-labelled 7Up 7Down card. Visitors searching for 7Up 7Down JILI or JILI dice game information can refer to the provider label visible in the supplied graphic.",
    },
  ];

  const categories = [
    {
      name: "Hot Games",
      detail:
        "The mobile interface shown in the banner includes a Hot category. It appears as a navigation option for featured or highlighted game listings. The image does not explain the sorting method or how games qualify for this category.",
    },
    {
      name: "Slot Games",
      detail:
        "The Slot label is visible in the mobile navigation. The banner also features Fortune Gems and other colourful game artwork. Users should read each game's rules, understand its mechanics, and check applicable restrictions before participating.",
    },
    {
      name: "Sports",
      detail:
        "Sports appears as a separate category on the mobile screen. The banner does not identify specific sports, competitions, betting markets, or available events, so visitors should verify the actual service details and applicable laws.",
    },
    {
      name: "Fishing Games",
      detail:
        "Fishing is another category displayed in the mobile navigation. The image does not provide individual fishing game names or instructions. Availability and game rules should be confirmed from the relevant platform information.",
    },
    {
      name: "Card Games",
      detail:
        "Cards is visible as a navigation category. Dragon Tiger is one of the card-themed titles displayed in the main banner. Visitors should check the rules and understand the risks associated with games involving chance.",
    },
  ];

  const platformFeatures = [
    {
      title: "Fast Withdraw",
      description:
        "The banner uses the phrase Fast Withdraw as a promotional message. Actual withdrawal processing times, supported payment methods, fees, verification requirements, and restrictions must be checked in the applicable terms.",
    },
    {
      title: "100% Secure",
      description:
        "A security badge is displayed in the graphic. Visitors should independently review the website address, HTTPS connection, privacy policy, account protection practices, and payment security information.",
    },
    {
      title: "Big Rewards",
      description:
        "Big Rewards is another promotional phrase shown at the bottom of the banner. It does not establish guaranteed winnings. Game outcomes may be uncertain and financial losses are possible.",
    },
    {
      title: "24/7 Support",
      description:
        "The graphic advertises 24/7 Support. Users should verify the available support channels and actual response hours rather than assuming that continuous assistance is guaranteed.",
    },
  ];

  const faqs = [
    {
      question: "Which games are shown in the 75Pak third banner?",
      answer:
        "The banner shows Dragon Tiger, 7Up 7Down with an SG label, Fortune Gems with a JILI label, Wild Bounty Showdown with an SG label, Chicken Road 2 with an SG label, and another 7Up 7Down listing with a JILI label.",
    },
    {
      question: "What game categories are visible on the 75Pak mobile screen?",
      answer:
        "The mobile screen displays Hot, Slot, Sports, Fishing, and Cards as navigation categories.",
    },
    {
      question: "Is Dragon Tiger displayed on the 75Pak banner?",
      answer:
        "Yes. Dragon Tiger is the first featured game card and is shown with an SG label.",
    },
    {
      question: "Does the banner show Fortune Gems?",
      answer:
        "Yes. Fortune Gems appears as the third featured game card and carries a JILI label.",
    },
    {
      question: "Are two 7Up 7Down listings shown?",
      answer:
        "Yes. The banner displays two 7Up 7Down cards, one with an SG label and another with a JILI label.",
    },
    {
      question: "What is Chicken Road 2?",
      answer:
        "Chicken Road 2 is a game title displayed in the supplied banner with cartoon chicken artwork and an SG label. The image does not provide its complete rules or gameplay instructions.",
    },
    {
      question: "Does Fast Withdraw mean withdrawals are instant?",
      answer:
        "No. Fast Withdraw is a promotional phrase in the banner. Actual processing times depend on the applicable service terms, payment method, verification, and other conditions.",
    },
    {
      question: "Does 100% Secure guarantee complete protection?",
      answer:
        "No. A promotional statement cannot independently guarantee website or payment security. Visitors should check security information and avoid sharing passwords, PINs, and OTP codes.",
    },
    {
      question: "Can users access these games in Pakistan?",
      answer:
        "Availability depends on the actual service, location restrictions, and applicable Pakistani laws. Check legal requirements and age restrictions before accessing any real-money gaming service.",
    },
    {
      question: "Are game winnings guaranteed?",
      answer:
        "No. The banner's promotional wording does not guarantee a win or income. Games involving chance can result in financial losses.",
    },
  ];

  return (
    <section
      aria-labelledby="article3-title"
      className="bg-gray-200 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <article className="overflow-hidden rounded-3xl border border-gray-300 bg-white shadow-lg">

          {/* ARTICLE HEADER */}
          <header className="p-5 sm:p-8 lg:p-10">

            <span className="inline-flex rounded-full border border-yellow-400/40 bg-yellow-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-yellow-700">
              75Pak Game Collection Guide
            </span>

            <h2
              id="article3-title"
              className="mt-5 text-3xl font-black leading-tight text-gray-900 sm:text-4xl lg:text-5xl"
            >
              75Pak Game Collection Pakistan – Dragon Tiger,
              7Up 7Down, Fortune Gems and More
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600 sm:text-base">
              Explore the game collection shown in the 75Pak.com
              banner. This guide covers Dragon Tiger, 7Up 7Down,
              Fortune Gems, Wild Bounty Showdown, Chicken Road 2,
              mobile game categories, and the platform messages
              visible in the supplied image. If you are searching
              for 75Pak Game List, Pak75 Game Categories, 75Pak
              Mobile Games, or individual game names, this article
              explains the visible information in one place.
            </p>

          </header>

          {/* BANNER IMAGE */}
          <figure className="px-3 sm:px-8">

            <img
              src="/pak753.jpeg"
              alt="75Pak.com game collection banner showing Dragon Tiger, 7Up 7Down, Fortune Gems, Wild Bounty Showdown, Chicken Road 2, mobile game categories, and platform information"
              title="75Pak Game Collection – Mobile Games and Categories"
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl border border-gray-200 object-contain shadow-md"
            />

            <figcaption className="px-2 py-4 text-center text-xs leading-6 text-gray-500 sm:text-sm">
              75Pak.com game collection banner with six featured
              game cards, mobile navigation categories, and
              platform-related promotional messages.
            </figcaption>

          </figure>

          {/* ARTICLE BODY */}
          <div className="space-y-10 p-5 sm:p-8 lg:p-10">

            {/* INTRODUCTION */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Explore the 75Pak Game Collection
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The third 75Pak banner focuses on the variety of
                game titles and categories displayed on a mobile
                interface. Unlike a promotional bonus graphic,
                this image is mainly designed around the game
                collection. It features six individual game cards
                and a smartphone showing different navigation
                categories.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Visitors searching for 75Pak Game Collection,
                Pak75 Game List, 75Pak Online Games, Dragon Tiger
                Game Pakistan, 7Up 7Down Game, Fortune Gems JILI,
                Wild Bounty Showdown, or Chicken Road 2 can use
                this guide to identify the titles and categories
                visible in the image.
              </p>
            </section>

            {/* GAME LIST */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                All Six Games Featured in the 75Pak Banner
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The banner contains six large game illustrations.
                Each card has its own title, artwork, and provider
                label. The following descriptions explain what
                is visible in the graphic.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {games.map((game) => (
                  <article
                    key={game.number}
                    className="rounded-2xl border border-gray-200 bg-gray-50 p-5 transition duration-300 hover:border-yellow-400 hover:bg-yellow-50/50"
                  >

                    <div className="flex items-center justify-between gap-3">

                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-extrabold text-yellow-800">
                        GAME {game.number}
                      </span>

                      <span className="rounded-full bg-gray-200 px-3 py-1 text-xs font-bold text-gray-700">
                        {game.provider}
                      </span>

                    </div>

                    <h4 className="mt-4 text-xl font-extrabold text-gray-900">
                      {game.name}
                    </h4>

                    <p className="mt-1 text-xs font-bold text-yellow-700">
                      {game.category}
                    </p>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {game.description}
                    </p>

                    <p className="mt-3 border-t border-gray-200 pt-3 text-xs leading-6 text-gray-500">
                      Related searches: {game.keywords}
                    </p>

                  </article>
                ))}

              </div>
            </section>

            {/* GAME CATEGORIES */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                75Pak Mobile Game Categories Explained
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The smartphone shown in the banner contains a
                navigation menu with five visible categories:
                Hot, Slot, Sports, Fishing, and Cards. These
                category labels give visitors an overview of
                the sections represented in the mobile design.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {categories.map((category, index) => (
                  <article
                    key={category.name}
                    className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
                  >

                    <span className="text-xs font-extrabold text-yellow-700">
                      CATEGORY 0{index + 1}
                    </span>

                    <h4 className="mt-2 text-lg font-extrabold text-gray-900">
                      {category.name}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {category.detail}
                    </p>

                  </article>
                ))}

              </div>
            </section>

            {/* MOBILE INTERFACE */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                75Pak Mobile Interface and Game Navigation
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                A smartphone illustration appears on the right
                side of the banner. Its screen shows the 75Pak
                branding, a search option, and navigation
                categories. Several small game thumbnails are
                also visible on the screen.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                This design is relevant to searches such as
                75Pak Mobile Interface, Pak75 Mobile Games,
                75Pak Game Search, 75Pak Game Menu, and
                Mobile Gaming Platform Pakistan. The banner
                is a visual representation only; it does not
                independently verify application availability,
                browser compatibility, or every displayed feature.
              </p>

              <h4 className="mt-5 text-lg font-extrabold text-gray-900">
                Mobile Navigation Elements Visible in the Image
              </h4>

              <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-gray-600 sm:text-base">
                <li>75Pak.com brand logo at the top of the screen.</li>
                <li>A search field for finding games.</li>
                <li>Hot category navigation.</li>
                <li>Slot category navigation.</li>
                <li>Sports category navigation.</li>
                <li>Fishing category navigation.</li>
                <li>Cards category navigation.</li>
                <li>Multiple game thumbnails in the mobile layout.</li>
              </ul>
            </section>

            {/* GAME PROVIDERS */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Game Provider Labels and Featured Titles
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Different provider labels are visible on the
                featured game cards. The banner shows SG and
                JILI labels. These labels are reproduced below
                as displayed in the supplied graphic.
              </p>

              <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200">

                <table className="w-full min-w-[500px] text-left text-sm">

                  <thead className="bg-gray-100 text-gray-900">
                    <tr>
                      <th className="px-4 py-3 font-extrabold">
                        Banner Label
                      </th>
                      <th className="px-4 py-3 font-extrabold">
                        Displayed Games
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200 text-gray-600">

                    <tr>
                      <td className="px-4 py-3 font-semibold">SG</td>
                      <td className="px-4 py-3">
                        Dragon Tiger, 7Up 7Down, Wild Bounty
                        Showdown, Chicken Road 2
                      </td>
                    </tr>

                    <tr>
                      <td className="px-4 py-3 font-semibold">JILI</td>
                      <td className="px-4 py-3">
                        Fortune Gems, 7Up 7Down
                      </td>
                    </tr>

                  </tbody>

                </table>

              </div>

              <p className="mt-4 text-xs leading-6 text-gray-500">
                These are the labels visible in the banner.
                The image alone does not verify provider
                ownership, licensing, or current game availability.
              </p>
            </section>

            {/* PLATFORM MESSAGES */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                75Pak Platform Messages – Fast Withdraw,
                Security and Customer Support
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The bottom part of the 75Pak banner contains
                four short messages: Fast Withdraw, 100% Secure,
                Big Rewards, and 24/7 Support. Each message is
                accompanied by an icon and appears in a
                purple navigation-style strip.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {platformFeatures.map((feature) => (
                  <article
                    key={feature.title}
                    className="rounded-2xl border border-gray-200 bg-gray-50 p-5"
                  >

                    <h4 className="text-lg font-extrabold text-gray-900">
                      {feature.title}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {feature.description}
                    </p>

                  </article>
                ))}

              </div>
            </section>

            {/* GAME SAFETY */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Online Game Rules, Safety and Responsible Access
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                When researching online games, visitors should
                understand the rules before using a service.
                Some games involve chance and may carry financial
                risks. Promotional descriptions, game artwork,
                or a provider label do not guarantee a winning
                result or financial return.
              </p>

              <div className="mt-5 rounded-2xl border border-yellow-300 bg-yellow-50 p-5">

                <h4 className="font-extrabold text-gray-900">
                  Important Visitor Checklist
                </h4>

                <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-gray-700">
                  <li>Read the instructions and rules of each game.</li>
                  <li>Verify the website address before entering account details.</li>
                  <li>Never share passwords, PINs, or OTP codes.</li>
                  <li>Check privacy and payment security information.</li>
                  <li>Do not treat online gaming as guaranteed income.</li>
                  <li>Understand that games involving chance can cause losses.</li>
                  <li>Check applicable Pakistani laws and age restrictions.</li>
                </ul>

              </div>
            </section>

            {/* FAQ */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                75Pak Game Collection – Frequently Asked Questions
              </h3>

              <div className="mt-6 space-y-3">

                {faqs.map((faq) => (
                  <details
                    key={faq.question}
                    className="group rounded-xl border border-gray-200 bg-gray-50 p-4"
                  >
                    <summary className="cursor-pointer font-bold leading-7 text-gray-900 marker:text-yellow-600">
                      {faq.question}
                    </summary>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {faq.answer}
                    </p>

                  </details>
                ))}

              </div>
            </section>

            {/* RELATED SEARCH TOPICS */}
            <section className="rounded-2xl border border-yellow-300 bg-yellow-50 p-5 sm:p-7">

              <h3 className="text-xl font-black text-gray-900 sm:text-2xl">
                Related 75Pak Game Search Topics
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-700 sm:text-base">
                75Pak Game Collection, Pak75 Game List,
                75Pak Online Games, 75Pak Mobile Games,
                75Pak Game Categories, 75Pak Hot Games,
                75Pak Slot Games, 75Pak Sports Games,
                75Pak Fishing Games, 75Pak Card Games,
                Dragon Tiger Game, Dragon Tiger SG,
                7Up 7Down Game, 7 Up 7 Down SG,
                7Up 7Down JILI, Fortune Gems Game,
                Fortune Gems JILI, Wild Bounty Showdown,
                Wild Bounty SG, Chicken Road 2 Game,
                Chicken Road SG, JILI Game Collection,
                SG Game Collection, 75Pak Mobile Interface,
                Pak75 Game Menu, 75Pak Game Search,
                Online Gaming Information Pakistan,
                and Mobile Game Guide Pakistan.
              </p>

              <p className="mt-4 text-xs leading-6 text-gray-600">
                These phrases describe relevant topics covered
                in this article. They are not a guarantee of
                search rankings. Use them naturally in useful
                content rather than repeating them unnecessarily.
              </p>

            </section>

            {/* CONCLUSION */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Final Overview of the 75Pak Game Collection
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The supplied 75Pak.com banner presents six
                featured game cards: Dragon Tiger, 7Up 7Down,
                Fortune Gems, Wild Bounty Showdown, Chicken
                Road 2, and another 7Up 7Down listing. It
                also shows five mobile navigation categories:
                Hot, Slot, Sports, Fishing, and Cards.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                This guide explains the visible game titles,
                category labels, mobile interface, and platform
                messages in a separate article focused on the
                game collection. Visitors should always verify
                actual service availability, game rules,
                security information, and local legal requirements
                before accessing any online gaming service.
              </p>
            </section>

          </div>
        </article>

      </div>
    </section>
  );
};

export default Article3;

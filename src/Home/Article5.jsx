
import React from "react";

const Article5 = () => {
  const cardGames = [
    {
      number: "01",
      name: "Drop Ball",
      category: "JILI Card Game",
      keywords: "Drop Ball Game, Drop Ball JILI, 75Pak Drop Ball",
      description:
        "Drop Ball is the first card and table-game listing shown in the 75Pak card games banner. Its artwork displays a table with playing-card symbols and colourful balls. The banner identifies this title with the JILI label and the name Drop Ball. Visitors searching for Drop Ball Game, Drop Ball JILI, or 75Pak Drop Ball can use this section to identify the displayed game. The exact gameplay rules, available modes, and conditions should be checked in the game itself.",
      details:
        "The supplied image provides the game title and visual presentation, but does not explain its complete rules, scoring system, or result calculations."
    },
    {
      number: "02",
      name: "Ultimate Texas Hold'em",
      category: "JILI Poker Game",
      keywords:
        "Ultimate Texas Hold'em, Texas Holdem Game, JILI Poker Game, 75Pak Poker",
      description:
        "Ultimate Texas Hold'em is displayed as the second featured card game in the banner. The artwork shows playing cards and poker chips, while the card carries the JILI label. Users searching for Ultimate Texas Hold'em, Texas Holdem Game, JILI Poker, or 75Pak Poker information can identify this title here. Poker-style games have their own rules, betting structures, and card combinations, so visitors should read the specific instructions before playing.",
      details:
        "The banner identifies the game by name but does not provide its complete betting rules, table limits, or other technical information."
    },
    {
      number: "03",
      name: "Baccarat",
      category: "JILI Card Game",
      keywords:
        "Baccarat Game, Baccarat Online, JILI Baccarat, 75Pak Baccarat",
      description:
        "Baccarat is the third visible card game in the 75Pak banner. Its artwork features playing cards and a character illustration, with the title Baccarat clearly displayed. The card also carries a JILI label. Visitors looking for Baccarat Game, Baccarat Online, JILI Baccarat, or information about card-game rules can explore this section. Baccarat is a traditional card game with specific rules for player and banker hands. The exact version and conditions should always be reviewed before participating.",
      details:
        "Different Baccarat versions may use different interfaces or table conditions. The supplied banner does not confirm the full rules of this particular listing."
    },
    {
      number: "04",
      name: "Speed Baccarat",
      category: "JILI Card Game",
      keywords:
        "Speed Baccarat, Speed Baccarat Game, JILI Speed Baccarat, Fast Baccarat",
      description:
        "Speed Baccarat appears in the lower row of the banner. Its card uses green artwork and displays a playing-card illustration. The title Speed Baccarat is written beneath the image, alongside the JILI label. This section is useful for people searching for Speed Baccarat Game, Fast Baccarat, JILI Speed Baccarat, or a comparison between standard Baccarat and faster game formats. The actual round timing and rules depend on the specific version.",
      details:
        "The word Speed is part of the displayed game title. It should not be taken as confirmation of a particular round duration or guaranteed result."
    },
    {
      number: "05",
      name: "Teen Patti",
      category: "JILI Card Game",
      keywords:
        "Teen Patti Game, Teen Patti Online, JILI Teen Patti, 75Pak Teen Patti",
      description:
        "Teen Patti is the fifth clearly visible card-game listing in the banner. The artwork features a character holding playing cards, and the title Teen Patti appears below the illustration. Visitors searching for Teen Patti Game, Teen Patti Online, JILI Teen Patti, or 75Pak Teen Patti can find the title in this guide. Teen Patti is a traditional three-card game with hand rankings and rules that should be understood before participating.",
      details:
        "The image confirms the displayed title and JILI label. It does not specify the exact Teen Patti variant, table rules, or available features."
    }
  ];

  const bannerFeatures = [
    {
      title: "8/8 Cards Games",
      description:
        "The upper-right banner displays the phrase 8/8 Cards Games. This is a promotional label in the supplied graphic. Five individual game cards are clearly visible in the image, so the names of any additional games should be verified from the actual platform."
    },
    {
      title: "Fast Play",
      description:
        "Fast Play is displayed on the left side of the banner. It is promotional wording and does not independently establish the speed, timing, or performance of any particular game."
    },
    {
      title: "100% Secure",
      description:
        "The banner includes a security message. Users should still verify the website address, HTTPS connection, privacy policy, and account protection measures instead of relying only on a promotional badge."
    },
    {
      title: "Big Rewards",
      description:
        "A gift icon and Big Rewards message appear in the graphic. Promotional wording does not guarantee rewards, winnings, or financial returns. Always check the applicable terms and conditions."
    },
    {
      title: "24/7 Support",
      description:
        "The banner displays a 24/7 Support message. Actual customer support availability and response times should be confirmed through the website's official support channels."
    }
  ];

  const faqs = [
    {
      question: "What card games are visible in the 75Pak banner?",
      answer:
        "Five game cards are clearly visible: Drop Ball, Ultimate Texas Hold'em, Baccarat, Speed Baccarat, and Teen Patti. The banner also displays the promotional phrase 8/8 Cards Games."
    },
    {
      question: "What does 8/8 Cards Games mean?",
      answer:
        "The supplied banner displays 8/8 Cards Games Unlimited Fun. It is a promotional message. The image itself clearly shows five individual game cards, so the names and availability of other games need to be verified separately."
    },
    {
      question: "Is Drop Ball shown in the 75Pak card games collection?",
      answer:
        "Yes. Drop Ball is the first visible card in the banner and is labelled JILI."
    },
    {
      question: "Does the banner include Ultimate Texas Hold'em?",
      answer:
        "Yes. Ultimate Texas Hold'em appears in the middle of the first row and carries a JILI label."
    },
    {
      question: "What is Baccarat in the 75Pak banner?",
      answer:
        "Baccarat is one of the five visible card-game listings. Its card appears on the right side of the first row."
    },
    {
      question: "What is the difference between Baccarat and Speed Baccarat?",
      answer:
        "They are displayed as two separate titles in the banner. The exact differences in timing and rules depend on their individual game versions and should be checked in the game instructions."
    },
    {
      question: "Is Teen Patti included in the card games banner?",
      answer:
        "Yes. Teen Patti is displayed in the lower row with its own illustrated game card and JILI label."
    },
    {
      question: "Are these games suitable for every visitor?",
      answer:
        "Not necessarily. Some card games may involve wagering or financial risk. Users should check age requirements, local laws, and the service's terms before accessing any real-money gaming feature."
    },
    {
      question: "Does playing card games guarantee rewards?",
      answer:
        "No. A game or promotional banner cannot guarantee winnings or income. Chance-based games may result in losses, so users should understand the risks."
    },
    {
      question: "How can users identify the correct card game?",
      answer:
        "Check the exact title shown on the game card and read the instructions for that specific version. Similar names do not necessarily mean that two games have identical rules."
    }
  ];

  return (
    <section
      aria-labelledby="article5-title"
      className="bg-gray-200 py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <article className="overflow-hidden rounded-3xl border border-gray-300 bg-white shadow-lg">

          {/* ARTICLE HEADER */}
          <header className="p-5 sm:p-8 lg:p-10">

            <span className="inline-flex rounded-full border border-yellow-400/40 bg-yellow-50 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-yellow-700">
              75Pak Card Games Guide
            </span>

            <h2
              id="article5-title"
              className="mt-5 text-3xl font-black leading-tight text-gray-900 sm:text-4xl lg:text-5xl"
            >
              75Pak Card Games Pakistan – Drop Ball,
              Ultimate Texas Hold'em, Baccarat and Teen Patti
            </h2>

            <p className="mt-5 text-sm leading-8 text-gray-600 sm:text-base">
              Explore the card games featured in the 75Pak.com
              banner with this detailed guide. The displayed
              collection includes Drop Ball, Ultimate Texas
              Hold'em, Baccarat, Speed Baccarat, and Teen Patti.
              This article explains the visible game titles,
              their card-game categories, and the information
              visitors should check before accessing a particular
              game. It is designed for searches related to
              75Pak Card Games, Pak75 Card Games Pakistan,
              JILI Card Games, Online Card Games, and individual
              game names.
            </p>

          </header>

          {/* BANNER IMAGE */}
          <figure className="px-3 sm:px-8">

            <img
              src="/pak755.jpeg"
              alt="75Pak card games banner featuring Drop Ball, Ultimate Texas Hold'em, Baccarat, Speed Baccarat and Teen Patti"
              title="75Pak Card Games – Featured JILI Card Game Collection"
              width="1536"
              height="1024"
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-2xl border border-gray-200 object-contain shadow-md"
            />

            <figcaption className="px-2 py-4 text-center text-xs leading-6 text-gray-500 sm:text-sm">
              75Pak card games banner showing five visible
              game listings, JILI labels, card-game artwork,
              and the 8/8 Cards Games promotional message.
            </figcaption>

          </figure>

          {/* MAIN CONTENT */}
          <div className="space-y-10 p-5 sm:p-8 lg:p-10">

            {/* INTRODUCTION */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Introduction to the 75Pak Card Games Collection
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The 75Pak card games banner presents a collection
                of playing-card and table-game titles in a
                colourful layout. It highlights different game
                names, character illustrations, playing cards,
                chips, and promotional messages. The visible
                titles include Drop Ball, Ultimate Texas Hold'em,
                Baccarat, Speed Baccarat, and Teen Patti.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                People searching for 75Pak Card Games Pakistan,
                Pak75 Card Game List, JILI Card Games,
                75Pak Teen Patti, Online Baccarat, or
                Ultimate Texas Hold'em can use this article
                to understand which titles appear in the
                supplied banner. Each game has a separate
                description to make the information easier
                to explore.
              </p>
            </section>

            {/* CARD GAMES */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Complete Visible 75Pak Card Games List
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The following sections describe each of the
                five clearly visible game cards. The descriptions
                are based on the game names and labels displayed
                in the banner. They do not claim to verify
                current availability, official providers,
                or particular gameplay conditions.
              </p>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">

                {cardGames.map((game) => (
                  <article
                    key={game.number}
                    className="rounded-2xl border border-gray-200 bg-gray-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg"
                  >

                    <div className="flex items-center justify-between gap-3">

                      <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-extrabold text-yellow-800">
                        GAME {game.number}
                      </span>

                      <span className="rounded-full bg-gray-200 px-3 py-1 text-xs font-bold text-gray-700">
                        {game.category}
                      </span>

                    </div>

                    <h4 className="mt-4 text-xl font-extrabold text-gray-900">
                      {game.name}
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-gray-600">
                      {game.description}
                    </p>

                    <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">

                      <h5 className="text-sm font-extrabold text-gray-900">
                        Game Information
                      </h5>

                      <p className="mt-2 text-sm leading-7 text-gray-600">
                        {game.details}
                      </p>

                    </div>

                    <p className="mt-4 border-t border-gray-200 pt-3 text-xs leading-6 text-gray-500">
                      Related searches: {game.keywords}
                    </p>

                  </article>
                ))}

              </div>
            </section>

            {/* GAME COMPARISON */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Compare the Card Games Displayed in the Banner
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Each visible title has its own name and artwork.
                This comparison table helps visitors distinguish
                the five game listings without confusing one
                title with another.
              </p>

              <div className="mt-5 overflow-x-auto rounded-2xl border border-gray-200">

                <table className="w-full min-w-[550px] text-left text-sm">

                  <thead className="bg-gray-100 text-gray-900">
                    <tr>
                      <th className="px-4 py-3 font-extrabold">
                        Game Name
                      </th>

                      <th className="px-4 py-3 font-extrabold">
                        Visible Label
                      </th>

                      <th className="px-4 py-3 font-extrabold">
                        Category
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-gray-200 text-gray-600">

                    {cardGames.map((game) => (
                      <tr key={game.number}>
                        <td className="px-4 py-3 font-semibold text-gray-900">
                          {game.name}
                        </td>

                        <td className="px-4 py-3">
                          JILI
                        </td>

                        <td className="px-4 py-3">
                          {game.category}
                        </td>
                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            </section>

            {/* DROP BALL */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Drop Ball Game Information
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Drop Ball is displayed in the first card of
                the collection. Its artwork uses a table-style
                layout with different symbols and colourful
                balls. Visitors interested in Drop Ball JILI,
                Drop Ball Game Information, or the 75Pak
                Drop Ball listing should check the individual
                game instructions for its actual mechanics.
              </p>
            </section>

            {/* TEXAS HOLD'EM */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Ultimate Texas Hold'em and Poker Card Games
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Ultimate Texas Hold'em is a poker-style title
                displayed in the centre of the first row.
                The banner uses playing cards and poker chips
                to represent the game. Visitors researching
                Texas Hold'em, Ultimate Texas Hold'em JILI,
                or poker card-game rules should read the
                exact rules and betting structure provided
                by the game before taking part.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Poker games can involve strategic decisions
                and chance. Understanding hand rankings,
                game instructions, and financial risks is
                important. No poker strategy can guarantee
                a winning result.
              </p>
            </section>

            {/* BACCARAT */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Baccarat Game Guide and Basic Information
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Baccarat is one of the most recognizable card
                game titles in the supplied graphic. The
                banner displays a separate Baccarat card
                in the first row. Visitors searching for
                Baccarat Game, Baccarat Online, JILI Baccarat,
                or Baccarat card-game information can use
                this section as an introduction to the title.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                In traditional Baccarat, the game involves
                comparing card totals according to specific
                rules. However, the exact version shown on
                the platform should be checked directly
                because game interfaces and conditions
                can differ.
              </p>
            </section>

            {/* SPEED BACCARAT */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Speed Baccarat – A Separate Featured Title
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Speed Baccarat appears as a separate game
                listing in the lower row. It has its own
                illustrated card and title. The word Speed
                distinguishes its displayed name from the
                regular Baccarat listing above. Visitors
                searching for Speed Baccarat, Fast Baccarat,
                or Speed Baccarat Game should verify the
                round structure and timing in the specific
                version they are viewing.
              </p>
            </section>

            {/* TEEN PATTI */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Teen Patti Game and Three-Card Game Information
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Teen Patti is the final clearly visible card
                game in this banner. It is a familiar name
                among people searching for three-card games.
                The banner displays the title beneath an
                illustration of a character holding cards.
                Searches such as Teen Patti Game, Teen Patti
                Online, JILI Teen Patti, and 75Pak Teen Patti
                relate directly to this visible listing.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Teen Patti variants can have different rules
                and hand rankings. Visitors should understand
                the particular version's instructions rather
                than assuming that every game uses identical
                rules.
              </p>
            </section>

            {/* BANNER FEATURES */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                75Pak Card Games Banner Features
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The banner includes several additional
                promotional messages alongside the game cards.
                The following information explains the text
                visible in the supplied graphic.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">

                {bannerFeatures.map((feature) => (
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

            {/* CARD GAME INFORMATION */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                How to Understand Different Online Card Games
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Card games are not all played in the same way.
                Some use traditional playing cards, while
                others use special table layouts or different
                round structures. Drop Ball, Ultimate Texas
                Hold'em, Baccarat, Speed Baccarat, and Teen
                Patti should each be understood through
                their own instructions.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Before using any online card-game service,
                check the game name, rules, available options,
                service terms, and any applicable costs.
                Never assume that a game title or banner
                describes every feature of the actual game.
              </p>
            </section>

            {/* RESPONSIBLE GAMING */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Online Card Gaming Safety in Pakistan
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                Online card games can involve financial risks,
                especially when real-money wagering is involved.
                Users in Pakistan should check applicable
                laws and restrictions before accessing any
                real-money gaming service. They should also
                understand the possibility of losing money.
              </p>

              <div className="mt-5 rounded-2xl border border-yellow-300 bg-yellow-50 p-5">

                <h4 className="font-extrabold text-gray-900">
                  Important Safety Points
                </h4>

                <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-gray-700">
                  <li>Check applicable laws and age restrictions.</li>
                  <li>Read the terms and conditions carefully.</li>
                  <li>Never share your password, PIN, or OTP.</li>
                  <li>Understand payment and withdrawal conditions.</li>
                  <li>Do not assume that rewards or winnings are guaranteed.</li>
                  <li>Never borrow money to participate in gambling.</li>
                  <li>Remember that chance-based games can result in losses.</li>
                </ul>

              </div>
            </section>

            {/* FAQ */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                75Pak Card Games Frequently Asked Questions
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

            {/* RELATED SEARCH TERMS */}
            <section className="rounded-2xl border border-yellow-300 bg-yellow-50 p-5 sm:p-7">

              <h3 className="text-xl font-black text-gray-900 sm:text-2xl">
                Related 75Pak Card Games Search Topics
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-700 sm:text-base">
                75Pak Card Games, Pak75 Card Games,
                75Pak Card Games Pakistan, Pak75 Card Game
                List, 75Pak JILI Games, JILI Card Games,
                75Pak Online Card Games, Drop Ball Game,
                Drop Ball JILI, 75Pak Drop Ball,
                Ultimate Texas Hold'em, Texas Holdem Game,
                JILI Poker Game, Poker Card Games,
                Baccarat Game, Baccarat Online,
                JILI Baccarat, 75Pak Baccarat,
                Speed Baccarat, Speed Baccarat Game,
                Fast Baccarat, Teen Patti Game,
                Teen Patti Online, JILI Teen Patti,
                75Pak Teen Patti, Three Card Game,
                Online Card Games Pakistan, Card Game
                Information, and 8/8 Cards Games.
              </p>

              <p className="mt-4 text-xs leading-6 text-gray-600">
                These phrases are related to the titles and
                topics actually displayed in this banner.
                Use them naturally within relevant headings
                and descriptions rather than repeating
                the same keyword unnecessarily.
              </p>

            </section>

            {/* CONCLUSION */}
            <section>
              <h3 className="text-2xl font-black text-gray-900 sm:text-3xl">
                Final Overview of 75Pak Card Games
              </h3>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                The 75Pak card games banner presents five
                clearly visible titles: Drop Ball, Ultimate
                Texas Hold'em, Baccarat, Speed Baccarat,
                and Teen Patti. Each card has its own
                illustration and displayed game name.
                The graphic also includes the 8/8 Cards
                Games promotional message, Fast Play,
                100% Secure, Big Rewards, and 24/7 Support.
              </p>

              <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                This article provides separate information
                about each visible card game so visitors
                can identify the titles and understand
                the topics associated with them. Always
                verify the actual game rules, availability,
                service conditions, and applicable legal
                requirements before accessing any service.
              </p>
            </section>

          </div>
        </article>

      </div>
    </section>
  );
};

export default Article5;

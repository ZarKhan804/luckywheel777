
import React from "react";

const Article7 = () => {
  const features = [
    {
      icon: "🎁",
      title: "New Player",
      description:
        "The banner highlights a New Player section for newcomers. Before participating, check the current eligibility rules, bonus conditions, and any applicable restrictions.",
    },
    {
      icon: "💳",
      title: "Deposit Benefits",
      description:
        "The Deposit section is presented as one of the platform's promotional categories. Review the available terms carefully instead of assuming that every deposit qualifies for a reward.",
    },
    {
      icon: "👑",
      title: "VIP Program",
      description:
        "The VIP category suggests a separate rewards or membership section. Check the platform's official information for eligibility, membership levels, and any conditions.",
    },
    {
      icon: "💰",
      title: "Interest",
      description:
        "An Interest category is visible in the banner. Its calculation method, eligibility, and actual benefits should be confirmed through the current official terms.",
    },
    {
      icon: "🎯",
      title: "Mission Rewards",
      description:
        "The Mission section indicates promotional activities or tasks. Read each mission's requirements and completion rules before taking part.",
    },
    {
      icon: "🎡",
      title: "Rebate",
      description:
        "The Rebate category is another feature displayed in the banner. Check how rebates are calculated, when they are credited, and whether any restrictions apply.",
    },
  ];

  const faqs = [
    {
      question: "What is the 75Pak New Player Treasure Map?",
      answer:
        "The supplied banner promotes a New Player Treasure Map and describes it as a newcomer 30-day limited event. The exact activities, rewards, and eligibility rules should be checked on the platform.",
    },
    {
      question: "How long is the newcomer event advertised for?",
      answer:
        "The banner displays the phrase Newcomer 30-Day Limited Event. This is the advertised duration; check the event page for its actual starting date, ending date, and account eligibility.",
    },
    {
      question: "Which promotional categories are visible in the banner?",
      answer:
        "The image displays New Player, Deposit, VIP, Interest, Mission, and Rebate categories.",
    },
    {
      question: "Does 75Pak guarantee a 2500x win?",
      answer:
        "No. The banner displays an Explosive Max Win 2500x claim, but this does not mean a user will receive that result. Game outcomes are uncertain and winnings are never guaranteed.",
    },
    {
      question: "What does the 7.20x figure mean?",
      answer:
        "The number 7.20x is displayed prominently in the supplied banner. Its exact meaning and applicable game or promotion conditions are not explained by the image alone.",
    },
    {
      question: "How can a newcomer check reward eligibility?",
      answer:
        "Open the relevant promotion or event information and read its complete terms. Check eligibility, time limits, participation requirements, and withdrawal conditions before joining.",
    },
    {
      question: "Can promotional rewards always be withdrawn?",
      answer:
        "Not necessarily. Promotional rewards may have specific conditions or restrictions. Review the current terms to understand whether a reward is withdrawable and what requirements apply.",
    },
    {
      question: "Is there a guaranteed income from the 75Pak event?",
      answer:
        "No income or winning result should be considered guaranteed. Promotional graphics do not establish guaranteed earnings. Participate only where legally permitted and never risk money you cannot afford to lose.",
    },
  ];

  return (
    <section
      id="75pak-new-player-guide"
      aria-labelledby="article7-title"
      className="w-full bg-gray-100 px-4 py-10 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Main Article */}
        <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          {/* Header */}
          <div className="bg-gradient-to-r from-green-950 via-green-800 to-green-600 px-5 py-8 text-white sm:px-8">
            <span className="mb-3 inline-block rounded-full bg-yellow-400 px-4 py-1 text-sm font-bold text-green-950">
              75Pak New Player Guide
            </span>

            <h2
              id="article7-title"
              className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl"
            >
              75Pak New Player Treasure Map – 30-Day Event, VIP, Missions and Rewards
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-green-50 sm:text-base">
              Explore the promotional categories displayed in the 75Pak
              banner, including the New Player event, VIP section, missions,
              interest benefits, deposit promotions, and rebate information.
            </p>
          </div>

          <div className="p-5 sm:p-8">

            {/* Banner */}
            <figure className="mb-8 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              <img
                src="/pak757.jpeg"
                alt="75Pak promotional banner featuring New Player Treasure Map, newcomer 30-day event, VIP, missions and rebate"
                className="h-auto w-full object-contain"
                loading="lazy"
                decoding="async"
              />

              <figcaption className="border-t border-gray-200 px-4 py-3 text-center text-xs leading-5 text-gray-500">
                75Pak promotional banner showing the New Player Treasure
                Map event and six promotional categories.
              </figcaption>
            </figure>

            <div className="space-y-5 text-gray-700">

              {/* Introduction */}
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Introduction to the 75Pak New Player Event
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                The 75Pak promotional banner highlights a New Player Treasure
                Map and a newcomer event advertised for 30 days. It also
                displays several promotional categories, including Deposit,
                VIP, Interest, Mission, and Rebate. These sections provide
                an overview of the promotional features presented in the
                supplied image.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                New users should understand the conditions of each promotion
                before participating. An event banner may advertise different
                rewards or activities, but the exact eligibility requirements,
                reward calculations, and withdrawal conditions can only be
                confirmed through the current official promotion information.
              </p>

              {/* Treasure Map */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                What Is the 75Pak New Player Treasure Map?
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                The New Player Treasure Map is the main promotional feature
                highlighted on this banner. It is presented as a newcomer
                30-day limited event, suggesting a time-based promotion
                intended for eligible new users. The banner also includes
                a GO button that points users toward the event information.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                The image does not explain the exact treasure map stages,
                task requirements, reward amounts, or completion process.
                Therefore, users should open the event details and review
                all instructions rather than assuming that a particular
                reward is automatically available.
              </p>

              <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-5">
                <h4 className="font-bold text-yellow-900">
                  Newcomer Event Information
                </h4>

                <p className="mt-2 text-sm leading-7 text-gray-700">
                  The supplied banner advertises a 30-day newcomer event.
                  Confirm the event start date, expiry date, eligibility
                  requirements, and participation conditions before joining.
                </p>
              </div>

              {/* Promotional Categories */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Explore the 75Pak Promotional Features
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                Six promotional categories are visible in the supplied
                banner. Each category represents a separate section of
                the displayed interface. Their actual benefits and
                requirements should be checked individually.
              </p>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-green-200 bg-green-50 p-5 transition-shadow hover:shadow-md"
                  >
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-green-800 text-2xl">
                      {feature.icon}
                    </div>

                    <h4 className="text-lg font-bold text-green-900">
                      {feature.title}
                    </h4>

                    <p className="mt-2 text-sm leading-7 text-gray-700">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>

              {/* New Player */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                75Pak New Player Rewards and Eligibility
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                The New Player category is especially relevant to people
                exploring the platform for the first time. Before joining
                a newcomer promotion, check whether it is restricted to
                newly registered accounts, whether a verification process
                is required, and whether there is a participation deadline.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                Some promotional activities may have additional conditions.
                For example, a promotion may require a specific action or
                completion of an activity within a particular time period.
                Always use the official event rules to understand what
                qualifies as successful participation.
              </p>

              {/* VIP */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Understanding the 75Pak VIP Section
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                A VIP category is displayed among the promotional icons.
                VIP programs on gaming platforms can use membership levels
                or eligibility criteria, but the supplied banner does not
                identify any specific VIP levels or benefits.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                If you explore this section, review the membership rules,
                qualification requirements, applicable limits, and any
                conditions connected with promotional benefits. Do not
                spend money simply to obtain a membership status or
                promotional label.
              </p>

              {/* Missions */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                75Pak Mission and Activity Rewards
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                The Mission icon suggests a dedicated area for promotional
                activities or tasks. Users should read the description of
                each available mission before participating. Important
                details can include the completion period, qualifying
                actions, reward conditions, and any restrictions.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                A mission should not be considered completed merely because
                an activity has been opened or viewed. Follow the actual
                instructions and check the account activity or promotion
                page for confirmation.
              </p>

              {/* Interest and Rebate */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Interest and Rebate Promotion Categories
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                Interest and Rebate are two additional categories shown
                in the banner. Their names alone do not explain how rewards
                are calculated or when they become available. Users should
                check the current promotion details for calculation methods,
                qualifying activity, crediting schedules, and withdrawal
                restrictions.
              </p>

              {/* Banner Max Win */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                What Do the 2500x and 7.20x Figures Mean?
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                The promotional graphic prominently displays the phrases
                Explosive Max Win 2500x and 7.20x. These are advertising
                figures shown in the supplied image. However, the banner
                does not provide enough information to establish which
                game, feature, or conditions these figures refer to.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                A maximum multiplier is not a promise of a particular
                outcome. Game results may be unpredictable, and users
                should never treat promotional figures as guaranteed
                winnings or a source of income. Check the relevant game
                rules and participate only where legally permitted.
              </p>

              {/* Safety */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Important Tips for New 75Pak Users
              </h3>

              <ul className="list-disc space-y-3 pl-6 text-sm leading-7 sm:text-base">
                <li>
                  Read the complete terms of a promotion before participating.
                </li>
                <li>
                  Check whether a newcomer event is available to your account.
                </li>
                <li>
                  Confirm the event deadline and any time-based requirements.
                </li>
                <li>
                  Never assume that a promotional multiplier guarantees a win.
                </li>
                <li>
                  Protect your password, PIN, and verification codes.
                </li>
                <li>
                  Avoid spending money just to unlock a promotional category.
                </li>
                <li>
                  Review withdrawal conditions before accepting a reward.
                </li>
                <li>
                  Follow applicable Pakistani laws and age restrictions.
                </li>
                <li>
                  Do not participate if the activity is not legally permitted
                  for you.
                </li>
              </ul>

              {/* FAQ */}
              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Frequently Asked Questions About 75Pak Promotions
              </h3>

              <div className="space-y-3">
                {faqs.map((faq, index) => (
                  <details
                    key={index}
                    className="group rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-gray-900">
                      <span>{faq.question}</span>

                      <span className="text-xl text-green-700 transition-transform group-open:rotate-180">
                        +
                      </span>
                    </summary>

                    <p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-7 text-gray-600">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>

              {/* Conclusion */}
              <div className="mt-8 rounded-xl bg-green-950 p-5 text-white sm:p-6">
                <h3 className="text-xl font-bold">
                  Final Thoughts on the 75Pak New Player Treasure Map
                </h3>

                <p className="mt-3 text-sm leading-8 text-green-50">
                  The 75Pak banner introduces a newcomer 30-day event and
                  highlights New Player, Deposit, VIP, Interest, Mission,
                  and Rebate categories. Understanding the purpose of
                  these sections can help users navigate the promotional
                  interface more carefully. Before participating, always
                  review the current official rules, eligibility requirements,
                  and financial conditions. Responsible decisions should
                  remain more important than promotional claims.
                </p>
              </div>

            </div>
          </div>
        </article>

        {/* Related SEO Topics */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h3 className="text-lg font-bold text-gray-900">
            Related 75Pak Search Topics
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "75Pak New Player",
              "75Pak Treasure Map",
              "75Pak 30 Day Event",
              "75Pak Newcomer Event",
              "75Pak VIP Rewards",
              "75Pak Mission Rewards",
              "75Pak Deposit Promotion",
              "75Pak Interest Benefits",
              "75Pak Rebate",
              "75Pak Promotional Guide",
            ].map((keyword) => (
              <span
                key={keyword}
                className="rounded-full border border-green-200 bg-green-50 px-3 py-2 text-xs font-medium text-green-800"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Article7;

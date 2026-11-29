
import { Link } from "react-router-dom";

function HeroSection() {
  const gameReferralLink = "https://75pak.ai?referralcode=CXZPY7K";

  const gameImage =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuMzI9dGy6eWL0NdgDf_ZGxjlahsURNb8L-9OmVD-S6Q&s=10";

  return (
    <section
      aria-labelledby="pak75-home-title"
      className="relative overflow-hidden bg-gray-200"
    >
      {/* BACKGROUND EFFECTS */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-[-10%] top-[5%] h-[400px] w-[400px] rounded-full bg-yellow-400/20 blur-[120px]" />

        <div className="absolute bottom-[-10%] right-[-5%] h-[450px] w-[450px] rounded-full bg-amber-400/20 blur-[130px]" />

        <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/10 blur-[150px]" />
      </div>

      {/* BACKGROUND GRID */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.25) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* MAIN CONTENT */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">

        {/* GAME IMAGE */}
        <div className="relative mx-auto mb-5 w-full max-w-5xl">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-1/2 h-[260px] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-400/30 blur-[100px]"
          />

          <a
            href={gameReferralLink}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Pak75 platform"
            className="relative z-10 block w-full"
          >
            <div className="relative overflow-hidden rounded-2xl border border-yellow-500/30 bg-white/70 p-2 shadow-2xl shadow-yellow-500/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 sm:rounded-3xl sm:p-3">
              <div className="relative h-[220px] overflow-hidden rounded-xl bg-gray-100 sm:h-[270px] md:h-[320px] lg:h-[360px] sm:rounded-2xl">
                <img
                  src={gameImage}
                  alt="Pak75 platform and game information"
                  width="1200"
                  height="675"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />
              </div>
            </div>
          </a>

          {/* BUTTONS UNDER IMAGE */}
          <div className="relative z-20 mt-5 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">

            {/* ACCESS BUTTON */}
            <a
              href={gameReferralLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Pak75 platform"
              className="inline-flex min-w-[190px] items-center justify-center rounded-xl bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-500 px-7 py-3.5 text-sm font-extrabold text-gray-900 shadow-lg shadow-yellow-500/25 transition duration-300 hover:-translate-y-1 hover:shadow-yellow-500/40"
            >
              Download Game
            </a>

            {/* ABOUT BUTTON */}
            <Link
              to="/about"
              className="inline-flex min-w-[190px] items-center justify-center rounded-xl border border-gray-300 bg-white/80 px-7 py-3.5 text-sm font-bold text-gray-800 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:bg-yellow-50 hover:text-yellow-700"
            >
              About Pak75
            </Link>
          </div>
        </div>

        {/* HOME INFORMATION */}
        <div className="mx-auto max-w-5xl text-center">

          {/* LABEL */}
          <p className="mb-4 inline-flex rounded-full border border-yellow-500/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-yellow-700 shadow-sm backdrop-blur-sm">
            Pak75 Information & Guide
          </p>

          {/* MAIN SEO HEADING */}
          <h1
            id="pak75-home-title"
            className="text-4xl font-black leading-[1.08] tracking-tight text-gray-900 sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Pak75
            <span className="block bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
              Platform Guide
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-gray-600 sm:text-lg">
            Explore Pak75 platform information, gaming features, gameplay
            guides, mobile accessibility, and account management tips. Discover
            useful resources about online gaming navigation, website usability,
            account security, and responsible digital entertainment. You can
            also explore gaming-related resources and information available
            through{" "}
            <a
              href="https://pakarcades.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-blue-600 underline hover:text-blue-800"
            >
              pakarcades.com
            </a>{" "}
            to learn more about online gaming platforms, mobile gaming
            experiences, and important safety considerations.
          </p>

          {/* INFORMATION CARDS */}
          <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3">

            {/* CARD 1 */}
            <article className="rounded-2xl border border-gray-300/70 bg-white/70 p-5 text-left shadow-sm backdrop-blur-sm">
              <h2 className="text-sm font-extrabold text-gray-900">
                Game Information
              </h2>

              <p className="mt-2 text-xs leading-6 text-gray-500">
                Explore Pak75 platform features, available game information,
                gameplay basics, and helpful guides for beginners.
              </p>
            </article>

            {/* CARD 2 */}
            <article className="rounded-2xl border border-gray-300/70 bg-white/70 p-5 text-left shadow-sm backdrop-blur-sm">
              <h2 className="text-sm font-extrabold text-gray-900">
                Mobile Access
              </h2>

              <p className="mt-2 text-xs leading-6 text-gray-500">
                Learn about Pak75 mobile compatibility, browser access, and safe
                application installation practices.
              </p>
            </article>

            {/* CARD 3 */}
            <article className="rounded-2xl border border-gray-300/70 bg-white/70 p-5 text-left shadow-sm backdrop-blur-sm">
              <h2 className="text-sm font-extrabold text-gray-900">
                Safety Information
              </h2>

              <p className="mt-2 text-xs leading-6 text-gray-500">
                Understand Pak75 account security, platform terms, financial
                risks, and responsible gaming practices.
              </p>
            </article>
          </div>
        </div>

        {/* ADDITIONAL SEO CONTENT - PAK75 BLOG & ARTICLES */}
        <section
          aria-labelledby="pak75-blog-title"
          className="mx-auto mt-10 max-w-5xl space-y-8"
        >

          {/* BLOG INTRODUCTION */}
          <div className="rounded-2xl border border-gray-300 bg-white/70 p-6 shadow-sm backdrop-blur-sm sm:p-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-widest text-yellow-700">
              Pak75 Blog and Latest Guides
            </p>

            <h2
              id="pak75-blog-title"
              className="text-2xl font-black text-gray-900 sm:text-3xl"
            >
              Pak75 Blog, Gaming Articles and Platform Updates
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
              Welcome to the Pak75 blog, where visitors can explore useful
              articles, platform information, mobile gaming guides and online
              gaming resources. Our Pak75 articles cover common questions
              about Pak75 login, Pak75 registration, platform accessibility,
              account management and website navigation. Whether you are
              searching for a Pak75 guide, Pak75 game information, or
              general gaming updates in Pakistan, this section provides
              helpful information to understand online gaming platforms.
            </p>
          </div>

          {/* BLOG ARTICLE CARDS */}
          <div>
            <h2 className="mb-5 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Latest Pak75 Articles and Gaming Guides
            </h2>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {/* ARTICLE 1 */}
              <article className="rounded-2xl border border-gray-300 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-700">
                  Platform Guide
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-gray-900">
                  Pak75 Login and Registration Guide
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Learn about the general Pak75 login process, account
                  registration information and common access questions.
                  Understand why account details should remain private
                  and how to identify official platform information.
                </p>
              </article>

              {/* ARTICLE 2 */}
              <article className="rounded-2xl border border-gray-300 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-700">
                  Mobile Gaming
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-gray-900">
                  Pak75 App and Mobile Access Guide
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Explore Pak75 mobile access information, browser
                  compatibility and general app installation guidance.
                  Learn how to check application permissions, device
                  compatibility and download source authenticity.
                </p>
              </article>

              {/* ARTICLE 3 */}
              <article className="rounded-2xl border border-gray-300 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-700">
                  Gaming Information
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-gray-900">
                  Online Gaming Guide in Pakistan
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Discover general online gaming information in Pakistan,
                  mobile gaming trends, website navigation and important
                  considerations before using online gaming platforms.
                </p>
              </article>

              {/* ARTICLE 4 */}
              <article className="rounded-2xl border border-gray-300 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-700">
                  Account Help
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-gray-900">
                  Pak75 Account Security and Privacy Tips
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Understand basic account security practices, password
                  protection, personal information privacy and ways to
                  recognize suspicious links and websites.
                </p>
              </article>

              {/* ARTICLE 5 */}
              <article className="rounded-2xl border border-gray-300 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-700">
                  Gaming Articles
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-gray-900">
                  Mobile Gaming Apps and Features
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Read about mobile gaming applications, browser-based
                  platforms, user interfaces and features commonly found
                  across digital gaming experiences.
                </p>
              </article>

              {/* ARTICLE 6 */}
              <article className="rounded-2xl border border-gray-300 bg-white/80 p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-700">
                  Responsible Gaming
                </span>

                <h3 className="mt-3 text-lg font-extrabold text-gray-900">
                  Online Gaming Risks and Responsible Play
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Understand the financial risks of online gaming,
                  age restrictions, responsible entertainment practices
                  and the importance of checking applicable local laws.
                </p>
              </article>

            </div>
          </div>

          {/* PAK75 INFORMATION ARTICLE */}
          <article className="rounded-2xl border border-gray-300 bg-white/70 p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-extrabold text-gray-900">
              Everything to Know About Pak75 Platform
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              People searching for Pak75 Pakistan may have different
              questions about platform access, login information,
              registration and mobile compatibility. A helpful Pak75
              platform guide should explain these topics clearly without
              making unsupported claims about services or features.
            </p>

            <h3 className="mt-6 text-lg font-bold text-gray-900">
              Pak75 Game and Platform Information
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Understanding a gaming platform starts with learning about
              its website navigation, available information, user
              interface and published terms. Visitors looking for Pak75
              game information should review the available platform
              documentation before making decisions.
            </p>

            <h3 className="mt-6 text-lg font-bold text-gray-900">
              Pak75 Download and Mobile Access
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Mobile users often search for Pak75 download, Pak75 app
              and Pak75 mobile access information. Before installing
              any application, verify its source, review the requested
              permissions and check whether it is compatible with
              your device.
            </p>

            <h3 className="mt-6 text-lg font-bold text-gray-900">
              Gaming Information for Pakistani Users
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              Online gaming in Pakistan includes different categories
              of mobile games, browser-based experiences and digital
              entertainment platforms. Users should understand the
              applicable laws, platform policies, privacy requirements
              and financial risks before accessing any real-money
              gaming service.
            </p>
          </article>

          {/* FAQ SECTION */}
          <div className="rounded-2xl border border-gray-300 bg-white/70 p-6 shadow-sm sm:p-8">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Pak75 Frequently Asked Questions
            </h2>

            <div className="mt-6 space-y-3">

              <details className="rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-gray-900">
                  What is Pak75?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Pak75 is the name of the platform covered by this
                  website. Visitors can explore its available platform
                  information, guides, access details and general
                  gaming-related resources.
                </p>
              </details>

              <details className="rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-gray-900">
                  How can I find Pak75 login information?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Visit the official platform and review its published
                  login instructions. Always verify the website address
                  and keep your account credentials private.
                </p>
              </details>

              <details className="rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-gray-900">
                  Where can I find Pak75 app information?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  You can explore the mobile access and application
                  information available on this website. Check the
                  authenticity of any application before installation.
                </p>
              </details>

              <details className="rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-gray-900">
                  Does Pak75 provide mobile access?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Check the official platform documentation for current
                  mobile browser and application compatibility details.
                </p>
              </details>

              <details className="rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-gray-900">
                  Is online gaming risk-free?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  No. Some online gaming activities involve financial
                  and privacy risks. Check applicable local laws,
                  age restrictions and platform terms. Never risk
                  money you cannot afford to lose.
                </p>
              </details>

              <details className="rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer text-sm font-bold text-gray-900">
                  Where can I read more Pak75 articles?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Explore the guides and informational resources
                  published on this website for more information
                  about Pak75, mobile gaming and account security.
                </p>
              </details>

            </div>
          </div>

          {/* SEO TOPIC COVERAGE */}
          <div className="rounded-2xl border border-yellow-400/40 bg-yellow-50/70 p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-gray-900">
              Explore Pak75 and Online Gaming Topics
            </h2>

            <p className="mt-3 text-sm leading-7 text-gray-700">
              Browse information related to Pak75 Pakistan, Pak75
              game guide, Pak75 login, Pak75 registration, Pak75 app
              information, Pak75 download guide, Pak75 mobile access,
              online gaming Pakistan, mobile gaming applications,
              gaming articles, gaming blog, gaming news, gaming
              updates, account security, online gaming safety and
              responsible gaming information.
            </p>
          </div>

        </section>

        {/* SUPPORTING CONTENT */}
        <div className="mt-10">
          <div className="mx-auto max-w-5xl rounded-2xl border border-gray-300 bg-white/60 p-6 text-center shadow-sm backdrop-blur-sm sm:p-8">
            <h2 className="text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Pak75 Information and Guides
            </h2>

            <div className="mt-6 grid gap-3 text-left sm:grid-cols-2">

              {/* LEFT SIDE */}
              <div className="space-y-3 text-sm leading-6 text-gray-700">
                <p>1. Pak75 Platform Guide 2026</p>
                <p>2. Pak75 Login and Registration Guide</p>
                <p>3. Pak75 App and Access Information</p>
                <p>4. How to Navigate the Pak75 Platform</p>
                <p>5. Pak75 Features Explained</p>
                <p>6. Pak75 Guide for Beginners</p>
                <p>7. Understanding Pak75 Features</p>
                <p>8. Pak75 Mobile Access Guide</p>
              </div>

              {/* RIGHT SIDE */}
              <div className="space-y-3 text-sm leading-6 text-gray-700">
                <p>9. Pak75 Account Security Tips</p>
                <p>10. Online Gaming Risks and Responsible Play</p>
                <p>11. Pak75 Website Access Guide</p>
                <p>12. Common Pak75 Login Problems</p>
                <p>13. Understanding Online Game Rules</p>
                <p>14. Pak75 Frequently Asked Questions</p>
                <p>15. Online Gaming Safety Tips in Pakistan</p>
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM FADE */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-gray-200 to-transparent"
      />
    </section>
  );
}

export default HeroSection;

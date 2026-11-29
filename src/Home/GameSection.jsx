
import {
  FaUserPlus,
  FaGamepad,
  FaGift,
  FaTrophy,
  FaWallet,
  FaMobileAlt,
  FaLayerGroup,
  FaBolt,
  FaHdd,
  FaClipboard,
  FaMicrochip,
  FaStar,
} from "react-icons/fa";

function GameSection() {
  const gameInfo = [
    {
      icon: <FaLayerGroup />,
      title: "Name",
      value: "75Pak Game",
    },
    {
      icon: <FaBolt />,
      title: "Version",
      value: "V3.0",
    },
    {
      icon: <FaHdd />,
      title: "Size",
      value: "8 MB",
    },
    {
      icon: <FaClipboard />,
      title: "Category",
      value: "Mobile Gaming",
    },
    {
      icon: <FaMicrochip />,
      title: "Developer",
      value: "75Pak Team",
    },
    {
      icon: <FaStar />,
      title: "Listed Rating",
      value: "1999+",
    },
  ];

  const features = [
    {
      icon: <FaUserPlus />,
      title: "Pak75 Account Guide",
      text: "Learn about account registration, login procedures, account security, and the information users should review before accessing the Pak75 gaming platform.",
    },
    {
      icon: <FaGamepad />,
      title: "Pak75 Features & Rules",
      text: "Explore general Pak75 platform features, available game information, gameplay basics, and the rules provided by individual game developers.",
    },
    {
      icon: <FaGift />,
      title: "Bonuses & Promotions",
      text: "Understand promotional offers, eligibility requirements, expiry dates, and applicable terms before using any advertised Pak75 offer.",
    },
    {
      icon: <FaTrophy />,
      title: "Game Features & Results",
      text: "Learn about game features and round results available through the platform. Outcomes can be unpredictable, and winning is never guaranteed.",
    },
    {
      icon: <FaWallet />,
      title: "Payments & Transactions",
      text: "Review general information about deposits, withdrawals, payment methods, processing times, and transaction security where applicable.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Pak75 Mobile Access",
      text: "Explore Pak75 mobile access information, device compatibility, browser requirements, and safe application installation practices.",
    },
  ];

  return (
    <section
      aria-labelledby="pak75-features-title"
      className="relative overflow-hidden bg-gray-200 py-16 sm:py-20 lg:py-8"
    >
      {/* BACKGROUND GLOW */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-120px] top-20 h-80 w-80 rounded-full bg-yellow-400/10 blur-[120px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-120px] right-[-100px] h-96 w-96 rounded-full bg-amber-400/10 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-300/5 blur-[150px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ================================= */}
        {/* TOP GAME INFORMATION CARDS */}
        {/* ================================= */}

        <div className="mb-14">

          {/* TOP LABEL */}
          <div className="mb-6 text-center">
            <span className="inline-flex items-center rounded-full border border-yellow-500/30 bg-white/70 px-5 py-2 text-xs font-extrabold uppercase tracking-[0.18em] text-yellow-700 shadow-sm">
              Platform Details
            </span>

            <h2 className="mt-4 text-2xl font-black text-gray-900 sm:text-3xl">
              Pak75 Game Information
              <span className="block mt-1 bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
                Technical Overview
              </span>
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
              Review the available reference information about the
              platform name, version, category, and other listed details.
            </p>
          </div>

          {/* INFORMATION GRID */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

            {gameInfo.map((item) => (
              <article
                key={item.title}
                className="group flex min-h-[175px] flex-col items-center justify-center rounded-2xl border border-gray-300/70 bg-white/85 px-3 py-6 text-center shadow-sm backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg sm:min-h-[190px] sm:px-4"
              >

                {/* ICON */}
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400/10 text-3xl text-yellow-500 transition duration-300 group-hover:scale-110 group-hover:bg-yellow-400/20">
                  {item.icon}
                </div>

                {/* TITLE */}
                <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                  {item.title}
                </h3>

                {/* VALUE */}
                <p className="mt-4 break-words text-sm font-medium text-gray-700 sm:text-base">
                  {item.value}
                </p>

              </article>
            ))}

          </div>

          {/* INFORMATION NOTE */}
          <p className="mt-4 text-center text-xs leading-5 text-gray-500">
            Listed specifications are based on the supplied reference
            and should be verified with an official source.
          </p>

        </div>

        {/* ================================= */}
        {/* SECTION HEADER */}
        {/* ================================= */}

        <header className="mx-auto max-w-3xl text-center">

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-yellow-500/30 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-yellow-700 shadow-sm backdrop-blur-sm">
            <FaTrophy className="text-sm" />
            Pak75 Features
          </div>

          <h2
            id="pak75-features-title"
            className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl md:text-5xl"
          >
            Pak75 Features

            <span className="block bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
              Gameplay & Platform Information
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base">
            Explore Pak75 platform information, gaming features, account
            access, mobile compatibility, payment guidance, and responsible
            gaming practices. Review the available information and understand
            potential risks before participating.
          </p>

        </header>

        {/* ================================= */}
        {/* FEATURES GRID */}
        {/* ================================= */}

        <div className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-gray-300 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg"
            >

              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-400/15 text-xl text-yellow-600">
                {feature.icon}
              </div>

              <h3 className="text-lg font-extrabold text-gray-900 sm:text-xl">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {feature.text}
              </p>

            </article>
          ))}

        </div>

        {/* ================================= */}
        {/* MAIN ARTICLE */}
        {/* ================================= */}

        <article className="mx-auto mt-12 max-w-5xl rounded-3xl border border-gray-300 bg-white/70 p-6 shadow-lg backdrop-blur-sm sm:p-8 lg:p-10">

          <div className="space-y-7 text-sm leading-7 text-gray-600 sm:text-base">

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 Platform Overview
              </h3>

              <p className="mt-3">
                Pak75 is the subject of this website's platform information
                and gaming guides. This section provides general information
                about platform navigation, available game features, mobile
                access, and important considerations for users. Specific
                features and availability may vary depending on the service
                provider and location.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 Account Registration and Login
              </h3>

              <p className="mt-3">
                Review the relevant Pak75 registration instructions, account
                requirements, age restrictions, and terms before creating an
                account. Use a strong, unique password, protect personal
                information, and access accounts only through verified
                websites or applications.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Understanding Pak75 Game Features
              </h3>

              <p className="mt-3">
                Explore the instructions and rules supplied with each
                available game to understand its features and controls.
                Game mechanics can differ between providers. Read the
                relevant instructions carefully and remember that previous
                results do not guarantee future outcomes.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 Bonuses and Promotions
              </h3>

              <p className="mt-3">
                Some gaming platforms may advertise promotional offers or
                account bonuses. Availability and conditions can vary.
                Review eligibility rules, wagering requirements, expiry
                dates, and withdrawal restrictions before accepting an offer.
                Never assume that a promotion guarantees a profit.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Payments, Deposits, and Withdrawals
              </h3>

              <p className="mt-3">
                Payment options and transaction procedures depend on the
                platform and services available in your location. Before
                making a transaction, check applicable fees, minimum amounts,
                processing times, identity verification requirements, and
                withdrawal terms. Never share your PIN, password, or payment
                verification codes.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 Mobile Access
              </h3>

              <p className="mt-3">
                Users looking for Pak75 mobile access should check device
                compatibility, browser requirements, and whether an official
                application is available from a trusted source. Avoid
                downloading unknown APK files or granting unnecessary device
                permissions. Availability may vary across devices and
                regions.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Responsible Gaming and Online Safety
              </h3>

              <p className="mt-3">
                Online games involving real money may carry financial risks
                and can lead to losses. Set personal limits, never gamble
                with borrowed money, and avoid chasing losses. Check
                applicable local laws and age requirements before accessing
                any real-money gaming service. Do not treat gaming as a
                reliable way to earn income.
              </p>
            </div>

          </div>

        </article>

        {/* ========================================= */}
        {/* ADDITIONAL 75PAK SEO KEYWORD CONTENT */}
        {/* ========================================= */}

        <section className="mx-auto mt-12 max-w-5xl rounded-3xl border border-gray-300 bg-white/80 p-6 shadow-lg sm:p-8 lg:p-10">

          <div className="mb-8 text-center">
            <span className="inline-flex rounded-full border border-yellow-500/30 bg-yellow-400/10 px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-yellow-700">
              Additional Platform Guide
            </span>

            <h2 className="mt-4 text-2xl font-black text-gray-900 sm:text-3xl md:text-4xl">
              75Pak Game Pakistan - Complete Guide
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Find additional information about 75Pak Game, Pak75 Game
              Pakistan, account access, mobile gaming, application
              installation, and online gaming safety.
            </p>
          </div>

          <div className="space-y-7 text-sm leading-7 text-gray-600 sm:text-base">

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                What Is 75Pak Game?
              </h3>

              <p className="mt-3">
                75Pak Game is another search term associated with Pak75
                Game and 75 Pak Game. Visitors searching for Pak75 Game
                Pakistan can use this guide to understand the general
                platform information, navigation, account-related topics,
                and available mobile gaming information. Always verify the
                identity and authenticity of a website before providing
                personal details or accessing an online gaming service.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 Game Features and Platform Navigation
              </h3>

              <p className="mt-3">
                Users searching for Pak75 features, 75Pak Game features,
                or a Pak75 platform guide should review the available
                instructions before using any service. Understand the
                navigation options, account settings, game descriptions,
                platform rules, and relevant terms. Features may differ
                according to the provider, device, and location.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 App Download and Installation Information
              </h3>

              <p className="mt-3">
                People searching for Pak75 App, Pak75 Download, 75Pak
                APK Download, or Pak75 Android App should verify that
                an application is provided by a trusted and authorized
                source. Check the app version, file details, device
                compatibility, and requested permissions before
                installation. Do not install modified APK files or
                applications from unknown websites.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 Login and Registration Information
              </h3>

              <p className="mt-3">
                Visitors searching for Pak75 Login, 75Pak Login,
                Pak75 Register, Pak75 Registration, or a Pak75 Account
                Guide should first confirm that they are visiting the
                correct and verified platform. Follow the official
                registration requirements, use secure login details,
                and never share passwords, PINs, or one-time verification
                codes with anyone.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Pak75 Mobile Gaming Experience in Pakistan
              </h3>

              <p className="mt-3">
                Users looking for 75Pak Game Pakistan, Pakistan Mobile
                Gaming, Android Gaming Pakistan, or Pak75 Mobile Access
                should consider device compatibility, internet
                connectivity, browser security, and applicable local
                requirements. A secure mobile experience starts with
                using trusted sources and understanding the platform's
                terms and conditions.
              </p>
            </div>

          </div>

          {/* ADDITIONAL KEYWORD CARDS */}
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            {[
              {
                title: "Pak75 Login Guide",
                text: "General information about Pak75 login, account access, password safety, and secure sign-in practices.",
              },
              {
                title: "75Pak App Guide",
                text: "Information about the 75Pak mobile application, compatibility, installation checks, and application safety.",
              },
              {
                title: "Pak75 Download Guide",
                text: "Learn what to verify before downloading an APK file, checking its source, and installing an application.",
              },
              {
                title: "Pak75 Registration Guide",
                text: "Understand account registration information, account requirements, privacy, and security considerations.",
              },
              {
                title: "Pakistan Mobile Gaming Guide",
                text: "Explore mobile gaming information, Android compatibility, online safety, and responsible gaming practices.",
              },
              {
                title: "Online Gaming Safety",
                text: "Learn about account protection, privacy, payment safety, age restrictions, and responsible gaming.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-gray-300 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-md"
              >
                <h3 className="text-lg font-extrabold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  {item.text}
                </p>
              </article>
            ))}

          </div>

          {/* FAQ SECTION */}
          <div className="mt-10">

            <h2 className="mb-6 text-center text-2xl font-black text-gray-900 sm:text-3xl">
              75Pak Game Frequently Asked Questions
            </h2>

            <div className="space-y-3">

              <details className="group rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer font-bold text-gray-900">
                  What is Pak75 Game?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Pak75 Game is a platform-related search term. This
                  website provides general information and guides about
                  its features, account topics, mobile access, and
                  online gaming safety.
                </p>
              </details>

              <details className="group rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer font-bold text-gray-900">
                  How can I find Pak75 Login information?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Look for verified platform instructions and confirm
                  the website address before entering your account
                  details. Never share your password or verification
                  codes.
                </p>
              </details>

              <details className="group rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer font-bold text-gray-900">
                  Where can I find 75Pak Game Download information?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Check whether an authorized application is available
                  from a trusted source. Verify the APK file, version,
                  compatibility, and permissions before installing it.
                </p>
              </details>

              <details className="group rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer font-bold text-gray-900">
                  Is Pak75 available on Android?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Availability depends on the official service and
                  supported devices. Check verified platform information
                  before downloading or installing an Android application.
                </p>
              </details>

              <details className="group rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer font-bold text-gray-900">
                  What should I check before using a Pak75 account?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  Review the platform's terms, age requirements, privacy
                  information, account security practices, and applicable
                  local laws before using any service.
                </p>
              </details>

              <details className="group rounded-xl border border-gray-300 bg-white p-4">
                <summary className="cursor-pointer font-bold text-gray-900">
                  Can online gaming guarantee income?
                </summary>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  No. Gaming outcomes are uncertain and financial losses
                  are possible. Do not consider online gaming a guaranteed
                  source of income or use money you cannot afford to lose.
                </p>
              </details>

            </div>

          </div>

          {/* RELATED SEARCH TERMS */}
          <div className="mt-9 rounded-2xl border border-yellow-400/40 bg-yellow-50/70 p-5">

            <h3 className="text-lg font-extrabold text-gray-900">
              Related 75Pak Game Topics
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-700">
              75Pak Game, 75 Pak Game Pakistan, Pak75 Game Pakistan,
              Pak75 Online Game, 75Pak Gaming Platform, Pak75 Login,
              75Pak Login Guide, Pak75 Register, Pak75 Registration,
              Pak75 Account Guide, Pak75 App, 75Pak App, Pak75 Download,
              75Pak APK, 75Pak APK Download, Pak75 Android App,
              Pak75 Latest Version, Pak75 Installation Guide,
              Pak75 Mobile Access, Pak75 Features, Pak75 Game Guide,
              Pakistan Online Gaming, Pakistan Mobile Gaming,
              Android Gaming Pakistan, Online Gaming Safety,
              Mobile Gaming Guide, and Pak75 Platform Information.
            </p>

          </div>

        </section>

      </div>

    </section>
  );
}

export default GameSection;

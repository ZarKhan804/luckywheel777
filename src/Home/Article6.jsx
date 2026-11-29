
import React from "react";

const Article6 = () => {
  const depositAmounts = [
    { amount: "Rs 100", reward: "Rs 179" },
    { amount: "Rs 500", reward: "Rs 2,787" },
    { amount: "Rs 1,000", reward: "Rs 4,802" },
    { amount: "Rs 3,000", reward: "Rs 8,852" },
    { amount: "Rs 5,000", reward: "Rs 17,927" },
    { amount: "Rs 10,000", reward: "Rs 38,077" },
    { amount: "Rs 20,000", reward: "Rs 66,254" },
    { amount: "Rs 50,000", reward: "Rs 257,554" },
  ];

  const depositSteps = [
    {
      number: "01",
      title: "Open the Deposit Section",
      description:
        "Start by opening the 75Pak platform and locating its deposit section. Review the available payment options before proceeding with any transaction.",
    },
    {
      number: "02",
      title: "Choose a Payment Method",
      description:
        "The supplied banner displays JazzCash and a Jazz QR payment option. Select only a payment method that is available and officially supported inside your account.",
    },
    {
      number: "03",
      title: "Select Your Deposit Amount",
      description:
        "Choose an amount from the available options or enter a custom amount if the platform allows it. Check the minimum and maximum transaction limits before continuing.",
    },
    {
      number: "04",
      title: "Review the Payment Details",
      description:
        "Carefully verify the account information, payment recipient, amount, and any applicable transaction charges. Never send money to an unverified account.",
    },
    {
      number: "05",
      title: "Keep Your Transaction Record",
      description:
        "After completing a payment, save the transaction ID or receipt. If the balance does not update, use the official support channel and provide the relevant transaction details.",
    },
  ];

  const faqs = [
    {
      question: "How can I deposit money on 75Pak?",
      answer:
        "Open the deposit section, review the available payment methods, select an amount, and carefully follow the instructions displayed inside your account. Always verify the recipient before sending money.",
    },
    {
      question: "Does the 75Pak deposit banner show JazzCash?",
      answer:
        "Yes. The supplied 75Pak banner displays JazzCash and a Jazz QR payment option. Actual payment availability should be confirmed inside the official platform.",
    },
    {
      question: "What deposit amounts are displayed in the banner?",
      answer:
        "The banner shows example amounts of Rs 100, Rs 500, Rs 1,000, Rs 3,000, Rs 5,000, Rs 10,000, Rs 20,000, and Rs 50,000. These displayed amounts do not guarantee that every option will be available to every account.",
    },
    {
      question: "Are the displayed deposit rewards guaranteed?",
      answer:
        "No. Promotional figures shown in an image should not be treated as guaranteed rewards or cash returns. Always read the current promotion rules, eligibility requirements, and withdrawal conditions before participating.",
    },
    {
      question: "What should I do if my deposit is pending?",
      answer:
        "Keep your payment receipt and transaction ID. Check your account history and contact the platform through its verified support channel. Do not make another payment until the first transaction has been checked.",
    },
    {
      question: "Is it safe to share my JazzCash PIN or OTP?",
      answer:
        "No. Never share your PIN, password, OTP, or banking credentials with anyone. A legitimate support representative should not need your private security codes.",
    },
  ];

  return (
    <section
      id="75pak-deposit-guide"
      className="w-full bg-gray-100 py-10 px-4 sm:px-6 lg:px-8"
      aria-labelledby="deposit-guide-title"
    >
      <div className="mx-auto max-w-6xl space-y-8">

        {/* Main Article */}
        <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">

          <div className="bg-gradient-to-r from-green-900 via-green-700 to-green-600 px-5 py-8 text-white sm:px-8">
            <span className="mb-3 inline-block rounded-full bg-yellow-400 px-4 py-1 text-sm font-bold text-green-950">
              75Pak Payment Guide
            </span>

            <h2
              id="deposit-guide-title"
              className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl"
            >
              75Pak Deposit Method – JazzCash, QR Payment and Deposit Guide
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-green-50 sm:text-base">
              Learn about the deposit options displayed in the 75Pak banner,
              understand payment steps, review example deposit amounts, and
              learn important precautions before making an online transaction.
            </p>
          </div>

          <div className="p-5 sm:p-8">

            {/* Banner Image */}
            <figure className="mb-8 overflow-hidden rounded-xl border border-gray-200 bg-gray-50">
              <img
                src="/pak756.jpeg"
                alt="75Pak deposit banner showing JazzCash, Jazz QR payment, deposit amounts and promotional information"
                className="h-auto w-full object-contain"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="border-t border-gray-200 px-4 py-3 text-center text-xs leading-5 text-gray-500">
                75Pak deposit banner showing the payment methods and promotional
                figures displayed in the supplied image.
              </figcaption>
            </figure>

            <div className="space-y-5 text-gray-700">

              <h3 className="text-xl font-bold text-gray-900 sm:text-2xl">
                Introduction to the 75Pak Deposit System
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                Understanding the deposit process is important before using
                any online gaming platform. The 75Pak deposit banner displays
                a payment interface with JazzCash and Jazz QR options, several
                deposit amount choices, and a promotional rewards section.
                These visual elements provide an overview of the payment
                interface shown in the supplied image.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                Users should always review the payment instructions available
                in their own account before making a transaction. Payment
                availability, account requirements, transaction limits, and
                promotional conditions may change. A banner alone cannot
                confirm that a payment has been processed or that a reward
                will be credited.
              </p>

              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Which Deposit Methods Are Displayed on 75Pak?
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                The supplied banner displays two payment choices: JazzCash
                and Jazz QR code. These are presented as payment options in
                the graphic. Before using either option, verify that the
                payment details match the instructions shown inside your
                account.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">

                <div className="rounded-xl border border-green-200 bg-green-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-green-700 text-xl text-white">
                    <span aria-hidden="true">J</span>
                  </div>

                  <h4 className="text-lg font-bold text-green-900">
                    JazzCash Payment
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-gray-700">
                    The banner includes a JazzCash payment option. If this
                    method is available in your account, follow the displayed
                    instructions and verify the recipient and amount before
                    confirming the transfer.
                  </p>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50 p-5">
                  <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-blue-700 text-xl text-white">
                    <span aria-hidden="true">QR</span>
                  </div>

                  <h4 className="text-lg font-bold text-blue-900">
                    Jazz QR Payment
                  </h4>

                  <p className="mt-2 text-sm leading-7 text-gray-700">
                    A Jazz QR payment option is also visible in the supplied
                    image. Scan a QR code only after checking its destination
                    and confirming that it belongs to the intended payment
                    recipient.
                  </p>
                </div>

              </div>

              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                75Pak Deposit Amount Options
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                The banner displays different deposit amounts ranging from
                Rs 100 to Rs 50,000. It also shows promotional figures beside
                these amounts. The following table records the figures visible
                in the supplied banner for reference only. They should not be
                interpreted as guaranteed returns, cash rewards, or confirmed
                account credits.
              </p>

              <div className="overflow-x-auto rounded-xl border border-gray-200">
                <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-green-800 text-white">
                      <th className="px-4 py-3 font-bold">
                        Displayed Deposit
                      </th>
                      <th className="px-4 py-3 font-bold">
                        Banner Promotion Figure
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {depositAmounts.map((item, index) => (
                      <tr
                        key={item.amount}
                        className={
                          index % 2 === 0 ? "bg-green-50" : "bg-white"
                        }
                      >
                        <td className="border-t border-gray-200 px-4 py-3 font-semibold text-gray-900">
                          {item.amount}
                        </td>
                        <td className="border-t border-gray-200 px-4 py-3 font-bold text-green-800">
                          {item.reward}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="rounded-xl border border-yellow-300 bg-yellow-50 p-4">
                <h4 className="font-bold text-yellow-900">
                  Important Promotion Notice
                </h4>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  The promotional figures above are copied from the supplied
                  banner. Actual eligibility, reward calculations, conditions,
                  and availability have not been independently verified.
                  Check the current official terms before making a deposit.
                </p>
              </div>

              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                How to Follow the 75Pak Deposit Process
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                If a deposit feature is available in your account, the
                following checklist can help you understand the general
                payment process. The exact steps may differ depending on
                the payment method and platform instructions.
              </p>

              <div className="space-y-4">
                {depositSteps.map((step) => (
                  <div
                    key={step.number}
                    className="flex gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-700 font-extrabold text-white">
                      {step.number}
                    </div>

                    <div>
                      <h4 className="font-bold text-gray-900">
                        {step.title}
                      </h4>
                      <p className="mt-1 text-sm leading-7 text-gray-600">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Understanding the 75Pak Deposit Promotion
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                Another section of the banner is labelled Deposit Promotion.
                It displays several reward conditions, including first deposit,
                single deposit, each deposit, and total deposit categories.
                The figures shown beside these categories are promotional
                information from the image, not proof of an approved reward.
              </p>

              <p className="text-sm leading-8 sm:text-base">
                Before participating in any promotion, carefully check its
                eligibility rules, minimum deposit requirements, expiry date,
                wagering or usage conditions, and withdrawal restrictions.
                Do not deposit money simply to qualify for a promotional
                figure that you have not verified.
              </p>

              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                Important Safety Tips Before Making a Deposit
              </h3>

              <ul className="list-disc space-y-3 pl-6 text-sm leading-7 sm:text-base">
                <li>
                  Verify the platform and payment recipient before sending
                  money.
                </li>
                <li>
                  Never share your JazzCash PIN, password, or one-time
                  verification code.
                </li>
                <li>
                  Check the transaction amount and payment details carefully.
                </li>
                <li>
                  Save your payment receipt and transaction reference number.
                </li>
                <li>
                  Read the complete promotion and withdrawal conditions.
                </li>
                <li>
                  Never assume that a deposit guarantees winnings or profit.
                </li>
                <li>
                  Follow applicable Pakistani laws and age restrictions.
                  Avoid participating if the activity is not lawful for you.
                </li>
              </ul>

              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                What to Do When a Deposit Does Not Appear
              </h3>

              <p className="text-sm leading-8 sm:text-base">
                A delayed balance update can happen for different reasons,
                including payment processing delays or incorrect transaction
                details. First, check your payment application and confirm
                whether the transaction was completed. Keep the receipt,
                transaction ID, date, and amount available when contacting
                verified support. Avoid sending another payment until the
                original transaction has been investigated.
              </p>

              <h3 className="pt-3 text-xl font-bold text-gray-900 sm:text-2xl">
                75Pak Deposit Guide – Frequently Asked Questions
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

              <div className="mt-8 rounded-xl bg-green-900 p-5 text-white sm:p-6">
                <h3 className="text-xl font-bold">
                  Final Thoughts on the 75Pak Deposit Method
                </h3>

                <p className="mt-3 text-sm leading-8 text-green-50">
                  The supplied 75Pak banner highlights JazzCash, Jazz QR
                  payment, multiple deposit amounts, and promotional
                  information. Understanding these elements can help users
                  review the displayed payment interface. Always verify
                  current payment instructions, promotional conditions, and
                  applicable rules before making any financial transaction.
                  Responsible decisions and payment security should come
                  before any promotional offer.
                </p>
              </div>

            </div>
          </div>
        </article>

        {/* SEO Related Topics */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
          <h3 className="text-lg font-bold text-gray-900">
            Related 75Pak Deposit Search Topics
          </h3>

          <div className="mt-4 flex flex-wrap gap-2">
            {[
              "75Pak Deposit",
              "75Pak Deposit Method",
              "75Pak JazzCash",
              "75Pak QR Payment",
              "75Pak Payment Guide",
              "75Pak Deposit Amount",
              "75Pak Deposit Promotion",
              "JazzCash Deposit Guide",
              "Online Payment Safety",
              "75Pak Transaction Guide",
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

export default Article6;

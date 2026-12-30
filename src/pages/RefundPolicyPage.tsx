export function RefundPolicyPage() {
  return (
    <div className="animate-page-in pt-16">
      <section className="bg-teal-deep py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-4xl font-bold">Refund &amp; Cancellation Policy</h1>
          <p className="mt-2 text-sm text-white/80">Last updated: December 2026</p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl space-y-8 px-4 py-14 text-sm leading-relaxed text-gray-700 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#faf7f2] p-6">
          <h2 className="font-display text-xl font-bold text-[#0a2e38]">1. Flight Bookings</h2>
          <p className="mt-2">
            Airline cancellations, date changes, and refunds strictly follow the fare rules of the
            operating carrier. Refundable fares are processed back to the original payment method
            within 5–7 working days after airline settlement.
          </p>
        </div>

        <div className="rounded-3xl bg-[#faf7f2] p-6">
          <h2 className="font-display text-xl font-bold text-[#0a2e38]">2. Holiday Packages</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>30+ days before departure: 90% refund of land package cost (less deposits).</li>
            <li>15–29 days before departure: 50% refund or full credit note option.</li>
            <li>Under 15 days before departure: Non-refundable depending on hotel partner rules.</li>
          </ul>
        </div>

        <div className="rounded-3xl bg-[#faf7f2] p-6">
          <h2 className="font-display text-xl font-bold text-[#0a2e38]">
            3. Visa &amp; Embassy Fees
          </h2>
          <p className="mt-2">
            Once submitted to the respective embassy, consulate, or e-visa portal, official visa
            fees and documentation handling charges are non-refundable regardless of approval
            outcome.
          </p>
        </div>

        <div className="rounded-3xl bg-[#faf7f2] p-6">
          <h2 className="font-display text-xl font-bold text-[#0a2e38]">4. Cruises &amp; Hotels</h2>
          <p className="mt-2">
            Cruise lines and luxury resorts enforce seasonal cancellation windows. Your exact
            cancellation schedule will always be shared transparently on your quote prior to
            payment.
          </p>
        </div>
      </section>
    </div>
  );
}

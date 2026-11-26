import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Curtisy Privacy | Joseph Carothers",
    description:
        "Learn what Curtisy stores, how the family log is shared, and how to contact support.",
};

const supportEmail = "joseph.samuel.carothers@gmail.com";

export default function CurtisyPrivacyPage() {
    return (
        <main className='dark:text-neutral-200'>
            <section className='mx-auto max-w-4xl px-4 pb-16 pt-12 md:px-8'>
                <p className='mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400'>
                    Curtisy
                </p>
                <h1 className='text-4xl font-bold tracking-tight md:text-5xl'>
                    Privacy
                </h1>
                <p className='mt-5 max-w-[62ch] text-lg leading-relaxed text-neutral-700 dark:text-neutral-300'>
                    Curtisy keeps a family log of feeds, diapers, and sleep.
                    This page explains what the app stores and how that
                    information is used and shared.
                </p>
                <p className='mt-3 text-sm text-neutral-600 dark:text-neutral-400'>
                    Last updated November 26, 2026
                </p>

                <div className='mt-10 space-y-10'>
                    <section aria-labelledby='information'>
                        <h2 id='information' className='text-2xl font-semibold'>
                            Information Curtisy stores
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            The shared family log can include a baby’s name
                            and birthdate, feed, diaper, and sleep events,
                            event times and details, and an identifier for the
                            parent who created each event. These records let
                            Curtisy show the log and calculate its summaries.
                        </p>
                    </section>

                    <section aria-labelledby='where'>
                        <h2 id='where' className='text-2xl font-semibold'>
                            Where information is kept
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            Curtisy keeps its on-device log in an App Group
                            container shared by the Curtisy app and its
                            Messages extension. When iCloud is available,
                            Apple CloudKit syncs the family’s private and
                            shared log data across devices and with parents
                            who have accepted the share. If iCloud is
                            unavailable, Curtisy falls back to a local store;
                            entries saved in that mode stay on that phone and
                            are not in the shared log. Per-device preferences,
                            such as display and reminder settings, are also
                            stored on that device in the App Group.
                        </p>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            This policy covers the Curtisy iOS app and its
                            Messages extension. The app does not operate a
                            separate account service or server for the family
                            log, and it does not use third-party analytics or
                            advertising tools. Apple provides iCloud and
                            Messages; their handling of information is
                            governed by Apple’s terms and privacy information.
                            The separate josephcarothers.com website uses
                            Vercel Analytics and Speed Insights for website
                            usage; those tools are not part of the Curtisy app
                            or its family log.
                        </p>
                    </section>

                    <section aria-labelledby='messages-notifications'>
                        <h2 id='messages-notifications' className='text-2xl font-semibold'>
                            Messages and notifications
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            When a parent logs or changes an event, Curtisy
                            can post a readable event summary or correction
                            to the open Messages conversation. People in that
                            conversation may see those messages. Deleting a
                            message does not delete the event from the
                            shared log.
                        </p>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            If feed reminders are enabled and allowed, iOS
                            local notifications may display the baby’s name
                            and the time of the last feed on that device. You
                            can turn off feed reminders in Curtisy settings
                            or manage notification previews and permissions
                            in iOS settings.
                        </p>
                    </section>

                    <section aria-labelledby='export'>
                        <h2 id='export' className='text-2xl font-semibold'>
                            Exporting information
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            Curtisy can create a CSV export of active log
                            events. The export includes event details and the
                            identifier of the parent who logged each event.
                            The Messages conversation itself is not included.
                            The export is shared through the iOS share sheet;
                            check the destination before sending or saving.
                        </p>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            Curtisy does not provide medical advice. It is a
                            record-keeping tool for caregivers.
                        </p>
                    </section>

                    <section aria-labelledby='retention'>
                        <h2 id='retention' className='text-2xl font-semibold'>
                            Deletion and retention
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            Deleting an event in Curtisy marks it deleted in
                            the saved log and removes it from the active
                            views and totals. When iCloud is available, that
                            change syncs to the family’s shared log; in
                            local-only mode it stays on that phone. The app
                            uses a soft delete; it does not physically erase
                            the event record. Uninstalling Curtisy removes the local copy on
                            that device, but does not automatically delete
                            the shared CloudKit data. Deleting a message or
                            its conversation also does not delete the event.
                        </p>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            For questions about privacy or deletion, contact
                            <a
                                className='ml-1 font-semibold text-blue-700 underline decoration-2 underline-offset-4 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:text-blue-300 dark:hover:text-blue-200 dark:focus-visible:outline-blue-300'
                                href={`mailto:${supportEmail}?subject=Curtisy%20privacy%20question`}
                            >
                                {supportEmail}
                            </a>
                            .
                        </p>
                    </section>
                </div>

                <p className='mt-12 border-t border-neutral-200 pt-6 text-sm text-neutral-600 dark:border-neutral-700 dark:text-neutral-400'>
                    Need help using Curtisy? Visit{" "}
                    <a
                        className='font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:text-blue-300 dark:hover:text-blue-200 dark:focus-visible:outline-blue-300'
                        href='/curtisy/support'
                    >
                        Curtisy support
                    </a>
                    .
                </p>
            </section>
        </main>
    );
}

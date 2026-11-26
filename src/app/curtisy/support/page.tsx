import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Curtisy Support | Joseph Carothers",
    description:
        "Support and contact information for Curtisy, a shared baby log for Messages.",
};

const supportEmail = "joseph.samuel.carothers@gmail.com";

export default function CurtisySupportPage() {
    return (
        <main className='dark:text-neutral-200'>
            <section className='mx-auto max-w-4xl px-4 pb-16 pt-12 md:px-8'>
                <p className='mb-3 text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400'>
                    Curtisy
                </p>
                <h1 className='text-4xl font-bold tracking-tight md:text-5xl'>
                    Support
                </h1>
                <p className='mt-5 max-w-[62ch] text-lg leading-relaxed text-neutral-700 dark:text-neutral-300'>
                    Curtisy is a shared baby log for parents and caregivers. Log
                    feeds, diapers, and sleep from the Messages app, then review
                    the shared day in Curtisy.
                </p>

                <div className='mt-8 rounded-lg border-2 border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-900'>
                    <h2 className='text-xl font-semibold'>Contact support</h2>
                    <p className='mt-2 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                        Email{" "}
                        <a
                            className='font-semibold text-blue-700 underline decoration-2 underline-offset-4 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:text-blue-300 dark:hover:text-blue-200 dark:focus-visible:outline-blue-300'
                            href={`mailto:${supportEmail}?subject=Curtisy%20support`}
                        >
                            {supportEmail}
                        </a>{" "}
                        for help. Including the Curtisy version, your iOS
                        version, and a short description of what happened can
                        help us understand the issue. Please leave baby names
                        and log details out of your message unless they are
                        needed to explain the problem.
                    </p>
                </div>

                <div className='mt-12 space-y-10'>
                    <section aria-labelledby='how-it-works'>
                        <h2 id='how-it-works' className='text-2xl font-semibold'>
                            How the log works
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            The app stores a log entry on this device. When
                            iCloud is available, Curtisy syncs it with the
                            family’s shared iCloud log. If iCloud is
                            unavailable, Curtisy indicates that it is logging
                            to this phone only, and those entries are not in
                            the shared log. A readable summary can also be
                            posted to the Messages conversation, depending
                            on posting preferences and quiet hours. The saved
                            log—not a message bubble—is the source of the
                            app’s totals. When iCloud is available, that log
                            is shared with the family. New entries are made from the
                            Messages extension; the companion app shows the
                            log.
                        </p>
                    </section>

                    <section aria-labelledby='syncing'>
                        <h2 id='syncing' className='text-2xl font-semibold'>
                            Sharing and syncing
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            Curtisy uses an Apple iCloud share for the family
                            log. The invited parent needs to accept the share
                            in Curtisy. Syncing depends on iCloud and network
                            availability, so changes may take time to appear
                            on another device. Opening the app can refresh
                            what that device has received.
                        </p>
                    </section>

                    <section aria-labelledby='editing-deleting'>
                        <h2 id='editing-deleting' className='text-2xl font-semibold'>
                            Editing and deleting an entry
                        </h2>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            Edit or delete an entry from its editor in
                            Curtisy. Deleting an entry is a soft delete: it
                            leaves the active log and totals. When iCloud is
                            available, the change syncs to the family’s
                            shared log; in local-only mode it stays on that
                            phone. Deleting, unsending, or
                            removing a message bubble—or deleting the
                            conversation—does not delete its log entry. The
                            current app does not have a delete-all control.
                        </p>
                        <p className='mt-3 leading-relaxed text-neutral-700 dark:text-neutral-300'>
                            Uninstalling Curtisy removes the local copy on
                            that device, but it does not remove the family’s
                            shared iCloud data. Contact support if you need
                            help understanding the available deletion
                            options.
                        </p>
                    </section>
                </div>

                <p className='mt-12 border-t border-neutral-200 pt-6 text-sm text-neutral-600 dark:border-neutral-700 dark:text-neutral-400'>
                    See the{" "}
                    <a
                        className='font-semibold text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700 dark:text-blue-300 dark:hover:text-blue-200 dark:focus-visible:outline-blue-300'
                        href='/curtisy/privacy'
                    >
                        Curtisy privacy policy
                    </a>
                    .
                </p>
            </section>
        </main>
    );
}

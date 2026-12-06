import { CircleAlert, CircleCheck, Info } from 'lucide-react';

type Notice = { title: string; text: string };

type Props = {
  hasErrors: boolean;
  status: string;
  texts: { summary: string; notConnected: Notice; sent: Notice; failed: Notice };
};

/**
 * Live regions announcing the result of a submission: an error summary or delivery failure
 * (alert), a confirmation once the request was really delivered, or a "not sent" notice
 * when delivery is not configured on the server (status).
 */
export function FormStatus({ hasErrors, status, texts }: Props) {
  return (
    <>
      <div role="alert">
        {hasErrors && (
          <p className="flex items-center gap-2 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-fg">
            <CircleAlert aria-hidden className="size-4 shrink-0 text-danger" />
            {texts.summary}
          </p>
        )}
        {!hasErrors && status === 'error' && (
          <div className="flex gap-3 rounded-2xl border border-danger/40 bg-danger/10 px-5 py-4 text-sm">
            <CircleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-danger" />
            <div>
              <p className="font-medium text-fg">{texts.failed.title}</p>
              <p className="mt-1 text-muted">{texts.failed.text}</p>
            </div>
          </div>
        )}
      </div>
      <div role="status">
        {status === 'sent' && (
          <div className="flex gap-3 rounded-2xl border border-sky/40 bg-sky/10 px-5 py-4 text-sm">
            <CircleCheck aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />
            <div>
              <p className="font-medium text-fg">{texts.sent.title}</p>
              <p className="mt-1 text-muted">{texts.sent.text}</p>
            </div>
          </div>
        )}
        {status === 'not-configured' && (
          <div className="flex gap-3 rounded-2xl border border-sky/40 bg-sky/10 px-5 py-4 text-sm">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />
            <div>
              <p className="font-medium text-fg">{texts.notConnected.title}</p>
              <p className="mt-1 text-muted">{texts.notConnected.text}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

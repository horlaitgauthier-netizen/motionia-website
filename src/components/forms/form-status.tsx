import { CircleAlert, Info } from 'lucide-react';

type Props = {
  hasErrors: boolean;
  status: string;
  summary: string;
  notConnected: { title: string; text: string };
};

/**
 * Live regions announcing the result of a submission: an error summary (alert) or,
 * while submission is not connected, an honest "not sent" notice (status).
 */
export function FormStatus({ hasErrors, status, summary, notConnected }: Props) {
  return (
    <>
      <div role="alert">
        {hasErrors && (
          <p className="flex items-center gap-2 rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-fg">
            <CircleAlert aria-hidden className="size-4 shrink-0 text-danger" />
            {summary}
          </p>
        )}
      </div>
      <div role="status">
        {status === 'not-configured' && (
          <div className="flex gap-3 rounded-2xl border border-sky/40 bg-sky/10 px-5 py-4 text-sm">
            <Info aria-hidden className="mt-0.5 size-5 shrink-0 text-sky" />
            <div>
              <p className="font-medium text-fg">{notConnected.title}</p>
              <p className="mt-1 text-muted">{notConnected.text}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

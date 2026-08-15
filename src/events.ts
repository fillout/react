import { EmbedType } from "./embed.js";
import { useMessageListener } from "./messages.js";

export type EventProps = {
  onInit?: (submissionUuid: string) => void;
  onPageChange?: (submissionUuid: string, pageId: string) => void;
  onSubmit?: (submissionUuid: string, data?: Record<string, unknown>) => void;
  // Fired once the embed has finished loading and the form is visible.
  // Unlike the events above, this is not driven by a postMessage from the
  // form — each embed component calls it when its iframe fires `load`,
  // at the same moment the built-in loading indicator is hidden.
  onReady?: () => void;
};

// Display options shared by every embed component.
export type LoadingProps = {
  // Skip rendering the built-in <Loading /> indicator, so the consumer can
  // show their own while waiting for `onReady`.
  hideLoading?: boolean;
};

export const useFilloutEvents = (
  embed: EmbedType | undefined,
  events: EventProps
) => {
  useMessageListener(
    embed,
    "form_init",
    (data) => events.onInit?.(data.submissionUuid),
    { disabled: !events.onInit }
  );

  useMessageListener(
    embed,
    "page_change",
    (data) => events.onPageChange?.(data.submissionUuid, data.stepId),
    { disabled: !events.onPageChange }
  );

  useMessageListener(
    embed,
    "form_submit",
    (data) => {
      // Pass through any additional data from the embed (e.g. submission answers)
      // as the second parameter. This is backward compatible — existing consumers
      // that only use submissionUuid will ignore the second param.
      const { type, embedId, submissionUuid, ...rest } = data;
      events.onSubmit?.(submissionUuid, Object.keys(rest).length > 0 ? rest : undefined);
    },
    { disabled: !events.onSubmit }
  );
};

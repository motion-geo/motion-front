import { isRichText } from "@/lib/rich-text";

/** Site texts are sanitized by the API on save, so formatted values are safe to inject. */
export function RichText({ html }: { html: string }) {
  if (!isRichText(html)) return <>{html}</>;
  return (
    <span className="rich-text" dangerouslySetInnerHTML={{ __html: html }} />
  );
}

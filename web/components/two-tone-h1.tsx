/**
 * Page heading in the site's two-tone style: black, with the tail in green.
 * The tail is the text after " — ", or an explicit `accent` that ends the text.
 */
export function TwoToneH1({ text, accent }: { text: string; accent?: string }) {
  let lead = text;
  let tail = "";
  let sep = " ";
  if (accent && text.endsWith(accent)) {
    lead = text.slice(0, -accent.length).trimEnd();
    tail = accent;
  } else if (text.includes("—")) {
    const [a, ...rest] = text.split("—");
    lead = a.trim();
    tail = rest.join("—").trim();
    sep = " — ";
  }
  return (
    <h1 className="an-h1">
      {lead}
      {tail ? (
        <>
          {sep}
          <span className="text-green-bright">{tail}</span>
        </>
      ) : null}
    </h1>
  );
}

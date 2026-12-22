// A Mission Card's paragraphs: capitalised headings like "START OF THE ROUND 5:" in bold, and
// lines starting "• " as a list.
import KeywordText from "./KeywordText";
import { textBlocks } from "../scCards";

const ScenarioText = ({ paragraphs }: { paragraphs: string[] }) => (
  <div className="sc-scenario-text">
    {textBlocks(paragraphs).map((b, i) =>
      b.kind === "ul" ? (
        <ul key={i}>
          {b.items.map((item) => (
            <li key={item}>
              <KeywordText text={item} game="starcraft" />
            </li>
          ))}
        </ul>
      ) : (
        <p key={i}>
          {b.lead && <strong>{b.lead}</strong>} <KeywordText text={b.text} game="starcraft" />
        </p>
      ),
    )}
  </div>
);

export default ScenarioText;

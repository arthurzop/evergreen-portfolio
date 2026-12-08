import { SKIP, visit } from "unist-util-visit";
import type { Element, ElementContent, Root, Text } from "hast";

const HEX = /(?<![&\w])#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})\b/g;
const SKIP_TAGS = new Set(["code", "pre"]);

export function rehypeColorSwatch() {
  return (tree: Root) => {
    visit(tree, (node, index, parent) => {
      if (node.type === "element" && SKIP_TAGS.has(node.tagName)) {
        return SKIP;
      }

      if (node.type !== "text" || !parent || index === undefined) return;

      const value = (node as Text).value;
      HEX.lastIndex = 0;
      if (!HEX.test(value)) return;
      HEX.lastIndex = 0;

      const parts: ElementContent[] = [];
      let last = 0;
      let match: RegExpExecArray | null;

      while ((match = HEX.exec(value))) {
        const hex = match[0];
        const start = match.index;

        if (start > last) {
          parts.push({ type: "text", value: value.slice(last, start) });
        }

        parts.push({
          type: "element",
          tagName: "span",
          properties: { className: ["hex-swatch"] },
          children: [
            {
              type: "element",
              tagName: "span",
              properties: {
                className: ["hex-swatch__dot"],
                style: `background-color:${hex}`,
                ariaHidden: "true",
              },
              children: [],
            },
            { type: "text", value: hex },
          ],
        });

        last = start + hex.length;
      }

      if (last === 0) return;
      if (last < value.length) {
        parts.push({ type: "text", value: value.slice(last) });
      }

      ((parent as Element | Root).children as ElementContent[]).splice(index, 1, ...parts);
      return [SKIP, index + parts.length];
    });
  };
}

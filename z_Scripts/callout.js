function formatAsCallout(text, type = "note") {
  const blockQuoteLines = text.split("\n").map((line) => `> ${line}`);
  return `> [!${type}]\n${blockQuoteLines.join("\n")}`;
}

function formatAsNestedEmbeddedCallout(title, nestedText, type = "note", collapse = "") {
  let template = '> [!' + type + ']' + collapse + ' ' + title + '\n';
  nestedText.forEach(element => {
    template += '>> [!' + type + ']- ' + element + '\n'
              + '> ![[' + element + ']]\n'
              + '>\n';
  });
  return template.trimEnd();
}

module.exports = {
  note: (text) => formatAsCallout(text, "note"),
  tip: (text) => formatAsCallout(text, "tip"),
  warning: (text) => formatAsCallout(text, "warning"),
  nestEmbedNote: (title, strArray, collapse) => formatAsNestedEmbeddedCallout(title, strArray, "note", collapse),
  nestEmbedTip: (title, strArray, collapse) => formatAsNestedEmbeddedCallout(title, strArray, "tip", collapse),
  nestEmbedWarning: (title, strArray, collapse) => formatAsNestedEmbeddedCallout(title, strArray, "warning", collapse)
};


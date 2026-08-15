function formatAsCallout(text, type = "note") {
  const blockQuoteLines = text.split("\n").map((line) => `> ${line}`);
  return `> [!${type}]\n${blockQuoteLines.join("\n")}`;
}

function formatAsNestedEmbeddedCallout(title, nestedText, type = "note", collapse = "-") {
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
  nestEmbedNote: (title, strArray) => formatAsNestedEmbeddedCallout(title, strArray, "note"),
  nestEmbedTip: (title, strArray) => formatAsNestedEmbeddedCallout(title, strArray, "tip"),
  nestEmbedWarning: (title, strArray) => formatAsNestedEmbeddedCallout(title, strArray, "warning"),
  nestEmbedInfo: (title, strArray) => formatAsNestedEmbeddedCallout(title, strArray, "info")
};


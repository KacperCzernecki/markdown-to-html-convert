function convertMarkdown() {
  const markdownInputValue = document.querySelector("#markdown-input").value;

  const inlineRegex =
    /\*\*(?<bold>.+?)\*\*|__(?<bold2>.+?)__|\*(?<italic>.+?)\*|_(?<italic2>.+?)_|!\[(?<alt>[^\]]*)\]\((?<src>[^)]+)\)|\[(?<linkText>[^\]]*)\]\((?<href>[^)]+)\)/g;

  function parseInline(text) {
    return text.replace(inlineRegex, (m, ...args) => {
      const g = args[args.length - 1];
      if (g.bold) return `<strong>${g.bold}</strong>`;
      if (g.bold2) return `<strong>${g.bold2}</strong>`;
      if (g.italic) return `<em>${g.italic}</em>`;
      if (g.italic2) return `<em>${g.italic2}</em>`;
      if (g.src) return `<img src="${g.src}" alt="${g.alt}">`;
      if (g.linkText) return `<a href="${g.href}">${g.linkText}</a>`;
      return m;
    });
  }

  let html = markdownInputValue.replace(
    /^(?<heading>#{1,3})\s*(?<headingText>.+)$/gm,
    (match, ...args) => {
      const groups = args[args.length - 1];
      const level = groups.heading.length;
      const headingContent = parseInline(groups.headingText.trim());
      return `<h${level}>${headingContent}</h${level}>`;
    }
  );

  html = html.replace(/^>\s*(?<quoteText>.+)$/gm, (match, ...args) => {
    const groups = args[args.length - 1];
    const quoteContent = parseInline(groups.quoteText.trim());
    return `<blockquote>${quoteContent}</blockquote>`;
  });

  html = parseInline(html);

  return html;
}

const markdownInput = document.querySelector("#markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

markdownInput.addEventListener("input", () => {
  const html = convertMarkdown();

  htmlOutput.textContent = html;
  preview.innerHTML = html;
});

function sanitizeFileName(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\u0400-\u04FF]+/gi, '-')
    .replace(/^-+|-+$/g, '');
}

function buildBookPlainText(book) {
  const divider = '='.repeat(60);
  const subDivider = '-'.repeat(40);

  const chaptersText = book.chapters
    .map(
      (ch, idx) =>
        `\n${subDivider}\n${idx + 1}-BOB. ${ch.title.toUpperCase()}\n${subDivider}\n\n${ch.content.join('\n\n')}`
    )
    .join('\n\n');

  const quotesText = book.quotes.map((q) => `• "${q}"`).join('\n');

  return [
    divider,
    `MUTOLAA — ELEKTRON KUTUBXONA`,
    divider,
    `Kitob: ${book.title}`,
    `Taglavha: ${book.subtitle}`,
    `Muallif: ${book.author}`,
    `Janr: ${book.categoryLabel}`,
    `Nashr yili: ${book.year} | Nashriyot: ${book.publisher}`,
    `Til: ${book.language} | Sahifalar: ${book.pages} bet | ISBN: ${book.isbn}`,
    divider,
    `\nANNOTATSIYA:\n${book.fullDescription.join('\n\n')}`,
    `\nASOSIY G'OYALAR:\n${book.keyTakeaways.map((k, i) => `${i + 1}. ${k}`).join('\n')}`,
    `\nMASHHUR IQTIBOSLAR:\n${quotesText}`,
    chaptersText,
    `\n${divider}`,
    `Mutolaa Elektron Kutubxonasidan yuklab olindi.`,
  ].join('\n');
}

function buildBookHtmlDocument(book) {
  const chaptersHtml = book.chapters
    .map(
      (ch, idx) => `
      <section class="chapter">
        <h2><span>${idx + 1}-bob.</span> ${ch.title}</h2>
        ${ch.content.map((p) => `<p>${p}</p>`).join('')}
      </section>
    `
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${book.title} — ${book.author}</title>
  <style>
    body {
      font-family: Georgia, 'Times New Roman', serif;
      line-height: 1.8;
      max-width: 760px;
      margin: 40px auto;
      padding: 0 24px 60px;
      background: #fbf8f1;
      color: #1f2430;
    }
    .cover {
      padding: 40px 32px;
      border-radius: 20px;
      background: ${book.coverTheme.gradient};
      color: #fff;
      margin-bottom: 36px;
      box-shadow: 0 18px 40px rgba(0,0,0,0.18);
    }
    .badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 999px;
      background: rgba(255,255,255,0.2);
      font-family: system-ui, sans-serif;
      font-size: 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    h1 { font-size: 2.2rem; margin: 14px 0 8px; line-height: 1.2; }
    .subtitle { opacity: 0.9; font-size: 1.05rem; margin-bottom: 18px; }
    .author { font-family: system-ui, sans-serif; font-weight: 600; font-size: 1rem; }
    .meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 12px;
      padding: 18px;
      background: #f1ece0;
      border-radius: 14px;
      font-family: system-ui, sans-serif;
      font-size: 0.88rem;
      margin-bottom: 32px;
    }
    .chapter { margin-top: 36px; padding-top: 24px; border-top: 1px solid #e2dac9; }
    .chapter h2 { font-family: system-ui, sans-serif; font-size: 1.35rem; margin-bottom: 14px; color: #0f172a; }
    .chapter h2 span { color: #0a84ff; }
    p { margin-bottom: 16px; text-align: justify; }
    .quotes {
      background: #fff;
      border-left: 4px solid #0a84ff;
      padding: 16px 20px;
      border-radius: 0 12px 12px 0;
      margin: 24px 0;
      font-style: italic;
    }
    @media print {
      body { background: #fff; margin: 0; padding: 20px; }
      .cover { break-after: page; }
    }
  </style>
</head>
<body>
  <div class="cover">
    <span class="badge">${book.categoryLabel}</span>
    <h1>${book.title}</h1>
    <div class="subtitle">${book.subtitle}</div>
    <div class="author">Muallif: ${book.author}</div>
  </div>
  <div class="meta">
    <div><strong>Nashr yili:</strong> ${book.year}</div>
    <div><strong>Nashriyot:</strong> ${book.publisher}</div>
    <div><strong>Sahifalar:</strong> ${book.pages} bet</div>
    <div><strong>Til:</strong> ${book.language}</div>
    <div><strong>ISBN:</strong> ${book.isbn}</div>
  </div>
  <section>
    <h2>Kitob haqida</h2>
    ${book.fullDescription.map((p) => `<p>${p}</p>`).join('')}
  </section>
  <div class="quotes">
    <strong>Mashhur iqtiboslar:</strong>
    ${book.quotes.map((q) => `<p>"${q}"</p>`).join('')}
  </div>
  ${chaptersHtml}
</body>
</html>`;
}

export function triggerBookDownload(book, format = 'HTML') {
  const safeName = sanitizeFileName(book.title);

  if (format === 'PDF') {
    const html = buildBookHtmlDocument(book);
    const printWin = window.open('', '_blank', 'width=900,height=700');
    if (printWin) {
      printWin.document.open();
      printWin.document.write(html);
      printWin.document.close();
      setTimeout(() => {
        printWin.focus();
        printWin.print();
      }, 350);
      return `${safeName}.pdf`;
    }
  }

  const isTxt = format === 'TXT';
  const content = isTxt ? buildBookPlainText(book) : buildBookHtmlDocument(book);
  const mime = isTxt ? 'text/plain;charset=utf-8' : 'text/html;charset=utf-8';
  const ext = isTxt ? 'txt' : 'html';
  const filename = `${safeName}-mutolaa.${ext}`;

  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);

  return filename;
}

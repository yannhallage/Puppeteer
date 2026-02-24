const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// ========== DONNÉES FACTURE (style Nuum) ==========
const issuer = {
  name: 'Nuum',
  address: 'Abidjan, Cocody, Angré, Djorogobité 1',
  phone: '+225 07 69 26 25 26',
  email: 'assistance@nuum-ci.com',
};

const client = {
  name: 'Yann Hallage',
  email: 'contact.yannhallage@gmail.com',
  address: 'Abidjan, Côte d\'Ivoire',
  emailAlt: 'contact.devhllg@gmail.com',
};

const invoice = {
  number: 'HKXLFTBC-0006',
  dateOfIssue: 'February 20, 2026',
  dateDue: 'February 20, 2026',
  amountDue: '$20.00 USD',
  payOnlineUrl: '#',
};

const items = [
  {
    description: 'Nuum Pro',
    detail: 'Feb 20-Mar 20, 2026',
    qty: 1,
    unitPrice: '$20.00',
    amount: '$20.00',
  },
];

const totals = {
  subtotal: '$20.00',
  total: '$20.00',
  amountDue: '$20.00 USD',
};

const footer = {
  company: 'Nuum, Inc.',
  ein: 'CI EIN 87-4436547',
};

// Logo : image nuum (ChatGPT Image 24 févr. 2026, 16_54_26.png)
const LOGO_FILENAME = 'c__Users_HP_Documents_Puppeteer_ChatGPT_Image_24_f_vr._2026__16_54_26.png';
const logoImagePaths = [
  path.join(__dirname, 'assets', LOGO_FILENAME),
  path.join(__dirname, 'assets', 'nuum-logo.png'),
  path.join(process.env.USERPROFILE || '', '.cursor', 'projects', 'c-Users-HP-Documents-Puppeteer', 'assets', LOGO_FILENAME),
];

function getLogoDataURI() {
  for (const logoPath of logoImagePaths) {
    if (fs.existsSync(logoPath)) {
      const buffer = fs.readFileSync(logoPath);
      return 'data:image/png;base64,' + buffer.toString('base64');
    }
  }
  throw new Error(
    'Image logo introuvable. Placez le fichier "' + LOGO_FILENAME + '" dans le dossier "assets" du projet (ex. ' + path.join(__dirname, 'assets') + ').'
  );
}

// ========== HTML FACTURE STYLE Nuum ==========
function buildInvoiceHTML() {
  const itemsRows = items
    .map(
      (item) => `
    <tr>
      <td>
        <strong>${item.description}</strong><br>
        <span class="item-detail">${item.detail}</span>
      </td>
      <td class="col-qty">${item.qty}</td>
      <td class="col-num">${item.unitPrice}</td>
      <td class="col-num">${item.amount}</td>
    </tr>`
    )
    .join('');

  const logoDataURI = getLogoDataURI();

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice ${invoice.number}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      background: #fff;
      color: #1a1a1a;
      font-size: 14px;
      line-height: 1.5;
    }
    .invoice {
      max-width: 800px;
      margin: 0 auto;
      padding: 40px 48px 32px;
      width: 100%;
      page-break-inside: avoid;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      flex-wrap: nowrap;
    }
    .invoice-title {
      font-size: 28px;
      font-weight: 700;
      color: #1a1a1a;
      letter-spacing: -0.5px;
      margin: 0;
      line-height: 1;
    }
    .logo-wrap {
      width: 200px;
      height: 90px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
    }
    .logo-wrap img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 32px 48px;
      margin-bottom: 28px;
    }
    .meta-label {
      font-size: 12px;
      color: #666;
      margin-bottom: 4px;
    }
    .meta-value { color: #1a1a1a; }
    .issuer-name, .client-name { font-weight: 600; margin-bottom: 2px; }
    .amount-due-big {
      font-size: 18px;
      font-weight: 700;
      margin: 20px 0 6px;
      color: #1a1a1a;
    }
    .pay-online {
      color: #0066cc;
      text-decoration: none;
      font-size: 14px;
    }
    .pay-online:hover { text-decoration: underline; }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 24px 0;
      font-size: 14px;
    }
    thead {
      background: #000;
      color: #fff;
    }
    thead th {
      text-align: left;
      padding: 12px 10px;
      border-bottom: 1px solid #e0e0e0;
      font-weight: 600;
      color: #fff;
    }
    thead th.col-qty, thead th.col-num { text-align: right; }
    tbody td {
      padding: 12px 10px;
      border-bottom: 1px solid #eee;
      color: #333;
    }
    .item-detail { font-size: 12px; color: #666; }
    .col-qty, .col-num { text-align: right; }
    .totals {
      display: flex;
      justify-content: flex-end;
      margin: 24px 0 32px;
    }
    .totals-inner {
      width: 240px;
      font-size: 14px;
    }
    .totals-inner .row {
      display: flex;
      justify-content: space-between;
      padding: 4px 0;
    }
    .totals-inner .row.amount-due {
      font-weight: 700;
      font-size: 15px;
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px solid #e0e0e0;
    }
    .footer-info {
      margin-top: 32px;
      padding-top: 16px;
      border-top: 1px solid #eee;
      font-size: 12px;
      color: #666;
      display: flex;
      justify-content: space-between;
    }
    .page-num { color: #999; }
  </style>
</head>
<body>
  <div class="invoice">
    <div class="header">
      <h1 class="invoice-title">FACTURE</h1>
      <div class="logo-wrap" id="invoice-logo">
        <img src="${logoDataURI}" alt="Logo" />
      </div>
    </div>

    <div class="meta-grid">
      <div>
        <div class="meta-label">Invoice number</div>
        <div class="meta-value">${invoice.number}</div>
      </div>
      <div></div>
      <div>
        <div class="meta-label">Date of issue</div>
        <div class="meta-value">${invoice.dateOfIssue}</div>
      </div>
      <div>
        <div class="meta-label">Date due</div>
        <div class="meta-value">${invoice.dateDue}</div>
      </div>
    </div>

    <div class="meta-grid">
      <div>
        <div class="issuer-name">${issuer.name}</div>
        <div>${issuer.address}</div>
        <div>${issuer.phone}</div>
        <div>${issuer.email}</div>
      </div>
      <div>
        <div class="meta-label">Bill to</div>
        <div class="client-name">${client.name}</div>
        <div>${client.email}</div>
        <div>${client.address}</div>
        <div>${client.emailAlt}</div>
      </div>
    </div>

    <div class="amount-due-big">${invoice.amountDue} due ${invoice.dateDue}</div>
    <a href="${invoice.payOnlineUrl}" class="pay-online">Pay online</a>

    <table>
      <thead>
        <tr>
          <th>Description</th>
          <th class="col-qty">Qty</th>
          <th class="col-num">Unit price</th>
          <th class="col-num">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${itemsRows}
      </tbody>
    </table>

    <div class="totals">
      <div class="totals-inner">
        <div class="row"><span>Subtotal</span><span>${totals.subtotal}</span></div>
        <div class="row"><span>Total</span><span>${totals.total}</span></div>
        <div class="row amount-due"><span>Amount due</span><span>${totals.amountDue}</span></div>
      </div>
    </div>

    <div style="height: 180px;"></div>
    <div class="footer-info">
      <div>${footer.company}<br>${footer.ein}</div>
      <div class="page-num">Page 1 of 1</div>
    </div>
  </div>
</body>
</html>`;
}

function getChromePath() {
  const defaultPath = puppeteer.executablePath();
  if (defaultPath && fs.existsSync(defaultPath)) return defaultPath;
  const winPaths = [
    process.env.LOCALAPPDATA + '\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  for (const p of winPaths) {
    if (p && fs.existsSync(p)) return p;
  }
  return null;
}

// ========== GÉNÉRATION PDF + RÉCUPÉRATION DU LOGO ==========
async function run() {
  const executablePath = getChromePath();
  const launchOptions = {
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  };
  if (executablePath) launchOptions.executablePath = executablePath;

  const browser = await puppeteer.launch(launchOptions);

  try {
    const page = await browser.newPage();
    const html = buildInvoiceHTML();

    await page.setContent(html, {
      waitUntil: 'networkidle0',
      timeout: 30000,
    });

    const outDir = __dirname;

    // 1) Récupérer le logo : screenshot de l'élément #invoice-logo
    const logoEl = await page.$('#invoice-logo');
    if (logoEl) {
      const logoPath = path.join(outDir, 'invoice-logo.png');
      await logoEl.screenshot({ path: logoPath });
      console.log('Logo enregistré :', logoPath);
    }

    // 2) Générer le PDF
    const pdfPath = path.join(outDir, 'invoice-nuum.pdf');
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '16px', right: '16px', bottom: '16px', left: '16px' },
    });
    console.log('PDF généré :', pdfPath);
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Erreur :', err);
  process.exit(1);
});

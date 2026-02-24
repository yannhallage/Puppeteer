const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

// Logo Nuum (noir) : chemins possibles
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
  return null; // fallback sans logo si fichier absent
}

// Logo CinetPay (Payment Method)
const CINETPAY_FILENAME = 'c__Users_HP_AppData_Roaming_Cursor_User_workspaceStorage_13f7f03677aa1d7037fc2b8e6086fbbc_images_image-6b8c6d48-7093-44f6-a647-07f854e293b4.png';
const cinetPayImagePaths = [
  path.join(__dirname, 'assets', CINETPAY_FILENAME),
  path.join(process.env.USERPROFILE || '', '.cursor', 'projects', 'c-Users-HP-Documents-Puppeteer', 'assets', CINETPAY_FILENAME),
];

function getCinetPayDataURI() {
  for (const imgPath of cinetPayImagePaths) {
    if (fs.existsSync(imgPath)) {
      const buffer = fs.readFileSync(imgPath);
      return 'data:image/png;base64,' + buffer.toString('base64');
    }
  }
  return null;
}

// ========== DONNÉES PAR DÉFAUT (variables) ==========
const company = {
  name: 'Your Logo',
  tagline: 'Tagline Goes Here',
  phone: '+000 123 456789',
  email: 'info@websiteurl.com',
  website: 'www.websiteurl.com',
  address: '123 street address here',
  city: 'city here-1234',
};

const client = {
  name: 'M.H. Studio',
  phone: '000 123 456789',
  email: 'hello@example.com',
  address: '123 street address, city here-1234',
};

const project = {
  name: 'Corporate Brand Identity Design',
};

const invoice = {
  number: '1234',
  date: '01 November, 2023',
  dueDate: '25 November, 2023',
};

const items = [
  { sl: 1, description: 'Logo and Brand Design', qty: 1, rate: 150, amount: 150 },
  // { sl: 2, description: 'Web Development', qty: 1, rate: 100, amount: 100 },
  // { sl: 3, description: 'App Redesign', qty: 1, rate: 40, amount: 40 },
  // { sl: 4, description: 'Tri-fold Design', qty: 2, rate: 20, amount: 40 },
  // { sl: 5, description: 'Packaging Design', qty: 3, rate: 40, amount: 120 },
];

const totals = {
  subtotal: 450,
  taxRate: 15,
  taxAmount: 0,
  total: 450,
};

const payment = {
  account: '0000123456789',
  swift: '123456789',
  paypal: 'yourname@mail.com',
};

const terms = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy nibh euismod tincidunt ut laoreet dolore magna';

const footer = {
  company: 'Nuum, Inc.',
  ein: 'CI EIN 87-4436547',
};

// ========== GÉNÉRATION HTML DE LA FACTURE ==========
function buildInvoiceHTML() {
  const itemsRows = items
    .map(
      (item) => `
    <tr>
      <td>${item.sl}</td>
      <td>${item.description}</td>
      <td>${item.qty}</td>
      <td>$${item.rate}</td>
      <td>$${item.amount}</td>
    </tr>`
    )
    .join('');

  const logoDataURI = getLogoDataURI();
  const cinetPayDataURI = 0;

  return `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Invoice ${invoice.number}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Arial, Helvetica, sans-serif;
      background: #fff;
      color: #1a1a1a;
    }
    .invoice-card {
      max-width: 850px;
      margin: 0 auto;
      background: #fff;
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: nowrap;
      padding: 32px 40px 28px;
      border-bottom: 1px solid #ddd;
      margin-bottom: 28px;
    }
    .header-left { display: flex; flex-direction: column; gap: 24px; }
    .logo-area {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }
    .logo-box {
      width: 160px;
      height: 56px;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      flex-shrink: 0;
    }
    .logo-box img { width: 100%; height: 100%; object-fit: contain; object-position: left center; }
    .company-name { font-size: 20px; font-weight: 700; color: #000; }
    .billing-section strong { color: #000; }
    .label { font-size: 11px; color: #444; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 6px; }
    .project-name { margin-top: 16px; font-size: 13px; color: #222; }
    .project-name strong { color: #000; }
    .invoice-side { text-align: right; }
    .invoice-title { font-size: 28px; font-weight: 700; color: #000; margin: 0 0 16px 0; line-height: 1; letter-spacing: 1px; }
    .invoice-details { font-size: 13px; color: #333; line-height: 1.8; }
    .table-wrap { padding: 0 40px 24px; }
    table { width: 100%; border-collapse: collapse; font-size: 13px; }
    thead { background: #000; color: #fff; }
    th { padding: 12px 14px; text-align: left; font-weight: 600; text-transform: uppercase; font-size: 11px; letter-spacing: 0.5px; }
    th:nth-child(1) { width: 40px; text-align: center; }
    th:nth-child(3), th:nth-child(4), th:nth-child(5) { text-align: right; }
    td { padding: 12px 14px; border-bottom: 1px solid #ddd; color: #222; }
    td:nth-child(1) { text-align: center; }
    td:nth-child(3), td:nth-child(4), td:nth-child(5) { text-align: right; }
    .totals-isolated-wrap { padding: 0 40px 0; margin-bottom: 0; display: flex; justify-content: flex-end; }
    .totals-isolated {
      width: 220px;
      padding: 14px 0;
      font-size: 13px;
      color: #222;
    }
    .totals-isolated .row { display: flex; justify-content: space-between; margin-bottom: 4px; }
    .totals-isolated .total-row { font-size: 16px; font-weight: 700; color: #000; margin-top: 8px; padding-top: 8px; border-top: 1px solid #ddd; }
    .bottom-block { display: flex; justify-content: space-between; align-items: flex-start; padding: 0 40px 28px; margin-top: 120px; gap: 40px; }
    .bottom-left { flex: 1; display: flex; flex-direction: column; gap: 24px; max-width: 50%; }
    .bottom-right { display: flex; flex-direction: column; align-items: flex-end; gap: 28px; min-width: 280px; }
    .section-title { font-size: 12px; font-weight: 700; color: #000; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 0.5px; }
    .payment-box p, .terms-box p { font-size: 12px; color: #333; line-height: 1.6; }
    .cinetpay-logo { max-width: 200px; height: auto; display: block; }
    .thank-you { font-size: 14px; font-weight: 700; color: #000; margin-top: 12px; letter-spacing: 0.5px; }
    .footer-container {
      padding: 0 40px 32px;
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
  <div class="invoice-card">
    <div class="header">
      <div class="header-left">
        <div class="logo-area">
          <div class="logo-box" id="invoice-logo">
            ${logoDataURI ? `<img src="${logoDataURI}" alt="Nuum" />` : `<span class="company-name">${company.name}</span>`}
          </div>
        </div>
        <div class="billing-section">
          <div class="label">Billing To:</div>
          <p><strong>${client.name}</strong></p>
          <p>P: ${client.phone}</p>
          <p>E: ${client.email}</p>
          <p>A: ${client.address}</p>
        </div>
      </div>
      <div class="invoice-side">
        <h1 class="invoice-title">FACTURE</h1>
        <div class="invoice-details">
          Facture : ${invoice.number}<br>
          Date : ${invoice.date}<br>
          Due Date : ${invoice.dueDate}
        </div>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>SL</th>
            <th>Item Description</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRows}
        </tbody>
      </table>
    </div>
    <div class="totals-isolated-wrap">
      <div class="totals-isolated">
        <div class="row"><span>Subtotal</span><span>$${totals.subtotal}</span></div>
        <div class="row"><span>Tax vat ${totals.taxRate}%</span><span>$${totals.taxAmount}</span></div>
        <div class="row total-row"><span>Total</span><span>$${totals.total}</span></div>
      </div>
    </div>
    <div style="height: 490px;"></div>
    <div class="footer-container">
      <div class="footer-info">
        <div>${footer.company}<br>${footer.ein}</div>
        <div class="page-num">Page 1 of 1</div>
      </div>
    </div>
  </div>
</body>
</html>`;
}

// Utilise le Chrome du système si Chromium de Puppeteer n'est pas installé (économie d'espace disque)
function getChromePath() {
  const fs = require('fs');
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

// ========== GÉNÉRATION DU PDF AVEC PUPPETEER ==========
async function generatePDF() {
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

    const pdfPath = path.join(__dirname, 'invoice.pdf');
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      margin: { top: '10px', right: '10px', bottom: '10px', left: '10px' },
    });

    console.log('PDF généré avec succès :', pdfPath);
  } finally {
    await browser.close();
  }
}

generatePDF().catch((err) => {
  console.error('Erreur lors de la génération du PDF:', err);
  process.exit(1);
});

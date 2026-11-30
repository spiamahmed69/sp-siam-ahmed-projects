/* SP Siam Ahmed Projects — project data (single source of truth for the portfolio).
   Status rule: only projects with live: true have a verified live demo link.
   Projects with live: false are built locally but NOT yet published — they get
   a "Coming soon" badge, a GitHub repo link, and NO live demo link.
   Update a project's live flag only after its live URL has been verified to load. */
'use strict';

var PROJECTS = [
  { n: 1,  name: 'SP Periodic Table',      repo: 'sp-periodic-table',      cat: 'education',  live: true,  desc: 'Explore all 118 chemical elements with details, search and filters.' },
  { n: 2,  name: 'SP Flashcards',          repo: 'sp-flashcards',          cat: 'education',  live: true,  desc: 'Create flashcard decks and study them with flip, shuffle and progress tracking.' },
  { n: 3,  name: 'SP Physics Lab',         repo: 'sp-physics-lab',         cat: 'education',  live: true,  desc: 'Physics calculators and simulations with the working shown step by step.' },
  { n: 4,  name: 'SP MindMap',             repo: 'sp-mindmap',             cat: 'education',  live: true,  desc: 'Draw branching mind maps to organise ideas, notes and plans.' },
  { n: 5,  name: 'SP Seat Planner',        repo: 'sp-seat-planner',        cat: 'education',  live: true,  desc: 'Arrange classroom and exam seating plans and export them.' },
  { n: 6,  name: 'SP Vocabulary Builder',  repo: 'sp-vocabulary-builder',  cat: 'education',  live: true,  desc: 'Build and practise English vocabulary with saved word lists.' },
  { n: 7,  name: 'SP Lab Report',          repo: 'sp-lab-report',          cat: 'education',  live: true,  desc: 'Write structured science lab reports with tables and calculations.' },
  { n: 8,  name: 'SP Citation Maker',      repo: 'sp-citation-maker',      cat: 'education',  live: true,  desc: 'Generate APA 7th, MLA 9th and Chicago citations and bibliographies.' },
  { n: 9,  name: 'SP QR Studio',           repo: 'sp-qr-studio',           cat: 'tools',      live: true,  desc: 'Create real, scannable QR codes for text, links, Wi-Fi and contacts.' },
  { n: 10, name: 'SP Image Compressor',    repo: 'sp-image-compressor',    cat: 'tools',      live: true,  desc: 'Compress JPEG, PNG and WebP images in your browser and download a ZIP.' },
  { n: 11, name: 'SP Password Studio',     repo: 'sp-password-studio',     cat: 'tools',      live: false, desc: 'Generate strong passwords and memorable passphrases, kept only in your session.' },
  { n: 12, name: 'SP Text Studio',         repo: 'sp-text-studio',         cat: 'tools',      live: false, desc: 'Count words, change case, clean up and transform text.' },
  { n: 13, name: 'SP Color Studio',        repo: 'sp-color-studio',        cat: 'tools',      live: false, desc: 'Pick colours, build palettes and check contrast ratios.' },
  { n: 14, name: 'SP Photo Collage',       repo: 'sp-photo-collage',       cat: 'tools',      live: false, desc: 'Arrange your photos into collages and export them as images.' },
  { n: 15, name: 'SP Business Card',       repo: 'sp-business-card',       cat: 'tools',      live: false, desc: 'Design business cards and export print-ready files and vCards.' },
  { n: 16, name: 'SP Screenshot Studio',   repo: 'sp-screenshot-studio',   cat: 'tools',      live: false, desc: 'Capture and annotate screenshots of your own images and designs.' },
  { n: 17, name: 'SP Audio Studio',        repo: 'sp-audio-studio',        cat: 'tools',      live: false, desc: 'Record, trim and export audio as WAV files in your browser.' },
  { n: 18, name: 'SP Barcode Generator',   repo: 'sp-barcode-generator',   cat: 'tools',      live: false, desc: 'Generate EAN-13 and UPC-A barcodes and download them.' },
  { n: 19, name: 'SP Invoice Maker',       repo: 'sp-invoice-maker',       cat: 'business',   live: false, desc: 'Create professional invoices in Taka with VAT and export options.' },
  { n: 20, name: 'SP Stock Manager',       repo: 'sp-stock-manager',       cat: 'business',   live: false, desc: 'Track stock levels, sales and low-stock alerts for a small shop.' },
  { n: 21, name: 'SP Expense Manager',     repo: 'sp-expense-manager',     cat: 'business',   live: false, desc: 'Record daily expenses and see where the money goes.' },
  { n: 22, name: 'SP Project Board',       repo: 'sp-project-board',       cat: 'business',   live: false, desc: 'Organise work on a kanban board with drag-and-drop cards.' },
  { n: 23, name: 'SP Quotation Maker',     repo: 'sp-quotation-maker',     cat: 'business',   live: false, desc: 'Prepare quotations with items, totals and validity dates.' },
  { n: 24, name: 'SP Employee Desk',       repo: 'sp-employee-desk',       cat: 'business',   live: false, desc: 'Keep an employee directory with attendance, leave and payslips.' },
  { n: 25, name: 'SP JSON Studio',         repo: 'sp-json-studio',         cat: 'technology', live: false, desc: 'Validate, format, query and compare JSON data.' },
  { n: 26, name: 'SP Regex Tester',        repo: 'sp-regex-tester',        cat: 'technology', live: false, desc: 'Test regular expressions with live matches and plain-language explanations.' },
  { n: 27, name: 'SP Code Playground',     repo: 'sp-code-playground',     cat: 'technology', live: false, desc: 'Write HTML, CSS and JavaScript and see the live result instantly.' },
  { n: 28, name: 'SP Responsive Preview',  repo: 'sp-responsive-preview',  cat: 'technology', live: false, desc: 'Preview a page at phone, tablet and desktop sizes side by side.' },
  { n: 29, name: 'SP Website Mockup',      repo: 'sp-website-mockup',      cat: 'technology', live: false, desc: 'Sketch website layouts with a drag-and-drop wireframe builder.' },
  { n: 30, name: 'SP SVG Studio',          repo: 'sp-svg-studio',          cat: 'technology', live: false, desc: 'Create and edit SVG graphics and export them.' }
];

var CATEGORIES = {
  all: 'All projects',
  education: 'Education & Learning',
  tools: 'Online Tools',
  business: 'Business & Professional',
  technology: 'Technology & Creative'
};

var GITHUB_BASE = 'https://github.com/spiamahmed69/';
var LIVE_BASE = 'https://spiamahmed69.github.io/';

/* Pure filter used by the page and by the Node test harness. */
function filterProjects(list, opts) {
  var q = (opts.query || '').trim().toLowerCase();
  var cat = opts.category || 'all';
  var liveOnly = !!opts.liveOnly;
  return list.filter(function (p) {
    if (liveOnly && !p.live) return false;
    if (cat !== 'all' && p.cat !== cat) return false;
    if (q) {
      var hay = (p.name + ' ' + p.desc + ' ' + (CATEGORIES[p.cat] || '')).toLowerCase();
      if (hay.indexOf(q) === -1) return false;
    }
    return true;
  });
}

function liveUrl(p) { return p.live ? LIVE_BASE + p.repo + '/' : null; }
function repoUrl(p) { return GITHUB_BASE + p.repo; }

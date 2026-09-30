const fs = require("fs");
const XLSX = require("xlsx");
const cheerio = require("cheerio");

const SITEMAP_URL = "https://www.simranshrirehab.com/sitemap.xml";
const LIVE_DOMAIN = "https://www.simranshrirehab.com";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/151 Safari/537.36",
    },
  });

  return {
    status: response.status,
    html: await response.text(),
  };
}

function normalizeUrl(url) {
  try {
    const parsed = new URL(url);

    return (
      LIVE_DOMAIN +
      parsed.pathname +
      parsed.search
    );
  } catch {
    return url;
  }
}

function getMeta($, selector) {
  return $(selector).attr("content")?.trim() || "";
}

function getCanonical($) {
  return (
    $('link[rel="canonical"]')
      .attr("href")
      ?.trim() || ""
  );
}

function getRobots($) {
  return (
    $('meta[name="robots"]')
      .attr("content")
      ?.trim() ||
    "index, follow"
  );
}

/* =====================================================
   DYNAMIC KEYWORD GENERATOR
   ===================================================== */

function cleanText(text) {
  return text
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[|:;,!?()[\]{}'"`]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function removeStopWords(text) {
  const stopWords = new Set([
    "the",
    "a",
    "an",
    "and",
    "or",
    "of",
    "in",
    "on",
    "for",
    "to",
    "with",
    "from",
    "by",
    "at",
    "is",
    "are",
    "was",
    "were",
    "this",
    "that",
    "our",
    "your",
    "best",
    "top",
    "about",
    "official",
    "home",
    "page",
    "india",
    "near",
    "you",
    "we",
    "us",
  ]);

  return text
    .split(/\s+/)
    .filter(
      (word) =>
        word &&
        !stopWords.has(word) &&
        word.length > 2
    )
    .join(" ");
}

function getDynamicKeywords($, url, title, h1) {
  const keywordSet = new Set();

  /* -----------------------------------------------
     1. Existing meta keywords
     ----------------------------------------------- */

  const metaKeywords = getMeta(
    $,
    'meta[name="keywords"]'
  );

  if (metaKeywords) {
    metaKeywords
      .split(",")
      .map((keyword) => cleanText(keyword))
      .filter(Boolean)
      .forEach((keyword) => {
        keywordSet.add(keyword);
      });
  }

  /* -----------------------------------------------
     2. URL SLUG
     ----------------------------------------------- */

  try {
    const parsed = new URL(url);

    const slug = parsed.pathname
      .split("/")
      .filter(Boolean)
      .pop();

    if (slug) {
      const slugKeyword = cleanText(
        decodeURIComponent(slug).replace(/-/g, " ")
      );

      if (slugKeyword) {
        keywordSet.add(slugKeyword);
      }
    }
  } catch {
    // Ignore invalid URL
  }

  /* -----------------------------------------------
     3. TITLE
     ----------------------------------------------- */

  if (title) {
    const cleanTitle = cleanText(title);

    if (cleanTitle) {
      keywordSet.add(cleanTitle);

      const titleKeyword =
        removeStopWords(cleanTitle);

      if (
        titleKeyword &&
        titleKeyword !== cleanTitle
      ) {
        keywordSet.add(titleKeyword);
      }
    }
  }

  /* -----------------------------------------------
     4. H1
     ----------------------------------------------- */

  if (h1) {
    const firstH1 = h1
      .split("|")[0]
      .trim();

    const cleanH1 = cleanText(firstH1);

    if (cleanH1) {
      keywordSet.add(cleanH1);

      const h1Keyword =
        removeStopWords(cleanH1);

      if (
        h1Keyword &&
        h1Keyword !== cleanH1
      ) {
        keywordSet.add(h1Keyword);
      }
    }
  }

  /* -----------------------------------------------
     5. LIMIT + CLEAN
     ----------------------------------------------- */

  return [...keywordSet]
    .filter(Boolean)
    .slice(0, 6)
    .join(", ");
}

/* =====================================================
   PAGE AUDIT
   ===================================================== */

async function auditPage(url) {
  try {
    const { status, html } =
      await fetchText(url);

    if (status !== 200) {
      return {
        URL: url,
        Status: status,
        Keywords: "",
        Title: "",
        "Title Length": 0,
        "Meta Description": "",
        "Meta Description Length": 0,
        Canonical: "",
        Robots: "",
        H1: "",
        "H1 Count": 0,
        "OG Title": "",
        "OG Description": "",
        "OG Image": "",
        "Twitter Title": "",
        "Twitter Description": "",
        "Content Type": "",
        "SEO Status": `HTTP ${status}`,
      };
    }

    const $ = cheerio.load(html);

    /* TITLE */

    const title = $("title")
      .first()
      .text()
      .trim();

    /* META DESCRIPTION */

    const metaDescription = getMeta(
      $,
      'meta[name="description"]'
    );

    /* CANONICAL */

    const canonical = getCanonical($);

    /* ROBOTS */

    const robots = getRobots($);

    /* H1 */

    const h1Count = $("h1").length;

    const h1 = $("h1")
      .map((i, el) =>
        $(el)
          .text()
          .replace(/\s+/g, " ")
          .trim()
      )
      .get()
      .join(" | ");

    /* -----------------------------------------------
       DYNAMIC KEYWORDS
       ----------------------------------------------- */

    const keywords =
      getDynamicKeywords(
        $,
        url,
        title,
        h1
      );

    /* OG */

    const ogTitle = getMeta(
      $,
      'meta[property="og:title"]'
    );

    const ogDescription = getMeta(
      $,
      'meta[property="og:description"]'
    );

    const ogImage = getMeta(
      $,
      'meta[property="og:image"]'
    );

    /* TWITTER */

    const twitterTitle = getMeta(
      $,
      'meta[name="twitter:title"]'
    );

    const twitterDescription = getMeta(
      $,
      'meta[name="twitter:description"]'
    );

    /* CONTENT TYPE */

    const contentType =
      $(
        'meta[http-equiv="Content-Type"]'
      ).attr("content") ||
      "text/html";

    /* SEO STATUS */

    let seoStatus = "OK";

    if (!title) {
      seoStatus = "Missing Title";
    } else if (!metaDescription) {
      seoStatus =
        "Missing Meta Description";
    } else if (!canonical) {
      seoStatus =
        "Missing Canonical";
    } else if (h1Count === 0) {
      seoStatus = "Missing H1";
    } else if (h1Count > 1) {
      seoStatus = "Multiple H1";
    }

    return {
      URL: url,
      Status: status,

      /* KEYWORDS BEFORE TITLE */
      Keywords: keywords,

      Title: title,
      "Title Length": title.length,

      "Meta Description": metaDescription,
      "Meta Description Length":
        metaDescription.length,

      Canonical: canonical,
      Robots: robots,

      H1: h1,
      "H1 Count": h1Count,

      "OG Title": ogTitle,
      "OG Description": ogDescription,
      "OG Image": ogImage,

      "Twitter Title": twitterTitle,
      "Twitter Description":
        twitterDescription,

      "Content Type": contentType,

      "SEO Status": seoStatus,
    };
  } catch (error) {
    return {
      URL: url,
      Status: "ERROR",
      Keywords: "",
      Title: "",
      "Title Length": 0,
      "Meta Description": "",
      "Meta Description Length": 0,
      Canonical: "",
      Robots: "",
      H1: "",
      "H1 Count": 0,
      "OG Title": "",
      "OG Description": "",
      "OG Image": "",
      "Twitter Title": "",
      "Twitter Description": "",
      "Content Type": "",
      "SEO Status": error.message,
    };
  }
}

/* =====================================================
   SITEMAP
   ===================================================== */

async function getSitemapUrls() {
  console.log("📡 Reading sitemap...");

  const { status, html } =
    await fetchText(SITEMAP_URL);

  if (status !== 200) {
    throw new Error(
      `Sitemap returned HTTP ${status}`
    );
  }

  const matches = [
    ...html.matchAll(
      /<loc>(.*?)<\/loc>/g
    ),
  ];

  const urls = matches
    .map((match) => match[1].trim())
    .filter(Boolean)
    .map(normalizeUrl);

  return [...new Set(urls)];
}

/* =====================================================
   EXCEL REPORT
   ===================================================== */

async function createExcel(results) {
  console.log(
    "\n📊 Creating Excel report..."
  );

  const workbook =
    XLSX.utils.book_new();

  /* -----------------------------------------------
     MAIN SEO AUDIT
     ----------------------------------------------- */

  const worksheet =
    XLSX.utils.json_to_sheet(results);

  worksheet["!cols"] = [
    { wch: 65 }, // URL
    { wch: 10 }, // Status
    { wch: 55 }, // Keywords
    { wch: 60 }, // Title
    { wch: 15 }, // Title Length
    { wch: 75 }, // Meta Description
    { wch: 25 }, // Meta Description Length
    { wch: 60 }, // Canonical
    { wch: 25 }, // Robots
    { wch: 60 }, // H1
    { wch: 12 }, // H1 Count
    { wch: 45 }, // OG Title
    { wch: 60 }, // OG Description
    { wch: 60 }, // OG Image
    { wch: 45 }, // Twitter Title
    { wch: 60 }, // Twitter Description
    { wch: 20 }, // Content Type
    { wch: 25 }, // SEO Status
  ];

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "SEO Audit"
  );

  /* -----------------------------------------------
     SUMMARY
     ----------------------------------------------- */

  const total = results.length;

  const success = results.filter(
    (r) => r.Status === 200
  ).length;

  const errors = results.filter(
    (r) => r.Status !== 200
  ).length;

  const missingTitle =
    results.filter(
      (r) => !r.Title
    ).length;

  const missingDescription =
    results.filter(
      (r) => !r["Meta Description"]
    ).length;

  const missingCanonical =
    results.filter(
      (r) => !r.Canonical
    ).length;

  const missingH1 =
    results.filter(
      (r) => r["H1 Count"] === 0
    ).length;

  const multipleH1 =
    results.filter(
      (r) => r["H1 Count"] > 1
    ).length;

  const summary = [
    ["SEO AUDIT SUMMARY", ""],
    ["Website", LIVE_DOMAIN],
    [
      "Audit Date",
      new Date().toLocaleString(),
    ],
    ["", ""],

    ["Total URLs", total],
    ["200 Status", success],
    ["Errors / Non-200", errors],

    ["Missing Title", missingTitle],
    [
      "Missing Meta Description",
      missingDescription,
    ],
    [
      "Missing Canonical",
      missingCanonical,
    ],
    ["Missing H1", missingH1],
    ["Multiple H1", multipleH1],
  ];

  const summarySheet =
    XLSX.utils.aoa_to_sheet(summary);

  summarySheet["!cols"] = [
    { wch: 30 },
    { wch: 60 },
  ];

  XLSX.utils.book_append_sheet(
    workbook,
    summarySheet,
    "Summary"
  );

  /* -----------------------------------------------
     SAVE
     ----------------------------------------------- */

  const filename =
    "simranshrirehab-seo-audit.xlsx";

  XLSX.writeFile(
    workbook,
    filename
  );

  console.log("\n✅ DONE!");
  console.log(
    `📁 Excel file: ${filename}`
  );
}

/* =====================================================
   MAIN
   ===================================================== */

async function main() {
  console.log(
    "\n🔍 SEO AUDIT STARTED...\n"
  );

  const urls =
    await getSitemapUrls();

  console.log(
    `📄 Found ${urls.length} URLs\n`
  );

  const results = [];

  for (
    let i = 0;
    i < urls.length;
    i++
  ) {
    const url = urls[i];

    process.stdout.write(
      `\rChecking ${i + 1}/${urls.length}: ${url}`
    );

    const result =
      await auditPage(url);

    results.push(result);

    await sleep(100);
  }

  console.log("\n");

  await createExcel(results);
}

main().catch((error) => {
  console.error(
    "\n❌ ERROR:",
    error.message
  );

  process.exit(1);
});
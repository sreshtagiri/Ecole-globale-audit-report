// All figures were measured on the live site on 7 Dec 2026 (PageSpeed Insights, Lighthouse, direct
// requests, a 149-page crawl) or are Semrush estimates for India. Never add a number that was not measured.
export type Priority = "Critical" | "High" | "Medium" | "Low";
export type Status = "Verified" | "Needs testing";
export type Issue = {
  id: string;
  title: string;
  problem: string;
  impact: string;
  solution: string;
  benefit: string;
  priority: Priority;
  status: Status;
};
type Rows = string[][];

export const meta = {
  site: "https://www.ecoleglobale.com",
  school: "Ecole Globale International Girls' School",
  keyword: "School in Dehradun",
  author: "Giri Sreshta",
  date: "7 December 2026",
  submittedTo: "Internshala",
};

export const deadlines: Record<Priority, string> = {
  Critical: "Fix immediately",
  High: "Fix within 7 days",
  Medium: "Fix within 15 days",
  Low: "Fix within 30 days",
};

/* ---------- Executive summary ---------- */

export const execSummary: string[] = [
  "Ecole Globale already has strong search visibility. Semrush estimates that the site ranks first in India for “schools in Dehradun” and “boarding school in Dehradun”, and it has more ranking keywords and referring domains than the four competing schools reviewed.",
  "That position is at risk. Google's real-user data shows the home page fails the Core Web Vitals assessment on both mobile and desktop, and a site-wide configuration error has caused Google to rank a malformed address (www.ecoleglobale.com/ecoleglobale.com/) that only reaches the home page through two redirects.",
  "The home page transfers 16–18 MB on first load and up to 66 MB once the hero video downloads fully. Images are not compressed or lazy-loaded, and six tracking tags delay interaction.",
  "On-page SEO is weaker than competitors: the home page has no H1, about 930 words, no schema markup and only two mentions of Dehradun. The same meta description is used on 123 of 149 pages.",
  "Four critical faults (canonical tags, sitemap addresses, social images and missing-page handling) appear to share one cause and can be corrected quickly. Speed work and content improvements should follow within 7 to 30 days.",
];

export const headline: { value: string; label: string; tone: "bad" | "warn" | "good" }[] = [
  { value: "Failed", label: "Core Web Vitals assessment (real users, mobile and desktop)", tone: "bad" },
  { value: "3.2 s", label: "Real-user LCP on mobile (target 2.5 s)", tone: "warn" },
  { value: "258 ms", label: "Real-user INP on mobile (target 200 ms)", tone: "warn" },
  { value: "16–66 MB", label: "Home page download size", tone: "bad" },
  { value: "0 / 149", label: "Pages with a valid canonical tag", tone: "bad" },
  { value: "#1", label: "Semrush-estimated position for “schools in Dehradun”", tone: "good" },
];

/* ---------- Overview and method ---------- */

export const overview: Rows = [
  ["Website", "https://www.ecoleglobale.com"],
  ["Organisation", "Ecole Globale International Girls' School, Dehradun"],
  ["Target keyword", "School in Dehradun"],
  ["Platform (from response headers)", "Next.js with Payload CMS on nginx; a separate WordPress blog at /blog/"],
  ["Media hosting", "Cloudinary CDN for images and most videos; the hero video is on the main server"],
  ["Protocol and compression", "HTTPS, HTTP/2, Brotli and gzip"],
  ["Pages crawled", "149 (all 147 sitemap URLs plus pages linked from the home page)"],
  ["Home page title", "No. 1 Girls Boarding school in Dehradun | Admissions 2027-28"],
  ["Estimated organic keywords (Semrush, India)", "3,597"],
  ["Audit date", "7 December 2026"],
];

export const methods: Rows = [
  ["Google PageSpeed Insights", "Lab scores (Lighthouse 13.6.0) and real-user Chrome UX Report data for the home page, mobile and desktop, captured 7 Dec 2026, 4:05 PM UTC."],
  ["Independent Lighthouse 12.8.2 run", "A second lab test from a different test server, used for detailed diagnostics and as a cross-check."],
  ["Direct server requests (curl)", "Response headers, redirects, response times, robots.txt, sitemap.xml and SSL certificate."],
  ["Crawl of 149 URLs", "Status code, title, description, H1, canonical, Open Graph, schema and image alt text for every page."],
  ["Phone-size browser test (390 px)", "Layout overflow, text size and tap-target size."],
  ["Semrush (India database)", "Keyword volumes, estimated rankings and competitor comparison. These are estimates, not measured visits."],
];

/* ---------- Performance ---------- */

export const psiScores = [
  { label: "Performance", mobile: 85, desktop: 72 },
  { label: "Accessibility", mobile: 87, desktop: 87 },
  { label: "Best Practices", mobile: 96, desktop: 96 },
  { label: "SEO", mobile: 75, desktop: 75 },
];

export const fieldData: Rows = [
  ["Largest Contentful Paint (LCP)", "3.2 s", "Needs improvement", "2.8 s", "Needs improvement", "≤ 2.5 s"],
  ["Interaction to Next Paint (INP)", "258 ms", "Needs improvement", "145 ms", "Good", "≤ 200 ms"],
  ["Cumulative Layout Shift (CLS)", "0.03", "Good", "0.01", "Good", "≤ 0.1"],
  ["First Contentful Paint (FCP)", "3.0 s", "Poor", "2.1 s", "Needs improvement", "≤ 1.8 s"],
  ["Time to First Byte (TTFB)", "2.3 s", "Poor", "1.6 s", "Needs improvement", "≤ 0.8 s"],
  ["Core Web Vitals assessment", "Failed", "—", "Failed", "—", "Pass"],
];

export const labCompare: Rows = [
  ["Performance score", "85", "72", "38", "67"],
  ["First Contentful Paint", "1.2 s", "0.5 s", "3.1 s", "1.1 s"],
  ["Largest Contentful Paint", "1.2 s", "0.7 s", "5.5 s", "5.9 s"],
  ["Total Blocking Time", "310 ms", "400 ms", "1,950 ms", "0 ms"],
  ["Cumulative Layout Shift", "0.027", "0", "0.025", "0"],
  ["Speed Index", "8.1 s", "7.5 s", "9.5 s", "3.1 s"],
  ["Total page size", "66,072 KiB", "66,668 KiB", "16,054 KiB", "18,290 KiB"],
];

export const labNote =
  "Why the two lab tests differ: lab scores depend on the test server's location, hardware and how long it waits. PageSpeed Insights ran from Google's servers and waited long enough to download the whole hero video (66 MB); the independent run stopped earlier (16 MB) on a slower connection to the site. Neither replaces the real-user data above, which is what Google uses for its page experience assessment and which shows the page failing.";

export const diagnostics: Rows = [
  ["Render-blocking resources", "PageSpeed Insights estimates 420 ms (mobile) and 250 ms (desktop) could be saved. The page head loads 2 stylesheets (18 KB); 17 of 18 script files are async.", "Minor issue"],
  ["Unused JavaScript", "437 KiB unused (PageSpeed Insights); 415 KiB in the independent run, mostly from tracking tags.", "Fail"],
  ["Unused CSS", "No unused-CSS finding in either test.", "Pass"],
  ["Code minification", "JavaScript and CSS are minified.", "Pass"],
  ["Text compression", "Brotli and gzip are enabled (HTML 476 KB → 79 KB).", "Pass"],
  ["Image compression", "644 KiB could be saved by better encoding of 9 images.", "Fail"],
  ["Next-generation formats (WebP/AVIF)", "Not used. Estimated saving 7,468 KiB across 31 images. Test: one 1,479 KB PNG became a 54 KB WebP when f_auto,q_auto,w_800 was added to its Cloudinary address.", "Fail"],
  ["Correctly sized images", "31 images are larger than displayed; estimated saving 6,737 KiB. No srcset is used.", "Fail"],
  ["Lazy loading", "0 of 49 images use loading=\"lazy\"; 48 images are preloaded in the page head.", "Fail"],
  ["Browser caching", "Static JS/CSS: 1 year, immutable (good). Cloudinary images: 30 days. HTML: no-store. Hero video: no cache header. PageSpeed Insights: 210 KiB affected by short cache lifetimes.", "Partial"],
  ["CDN", "Images are on Cloudinary's CDN. HTML, JS, CSS and the hero video come straight from the origin nginx server; no CDN headers were present.", "Partial"],
  ["Main-thread work", "PageSpeed Insights: 2.5 s main-thread work, 1.7 s JavaScript execution, 12 long tasks (mobile).", "Fail"],
];

export const weight: Rows = [
  ["Images", "83", "12,558 KB"],
  ["Video", "21", "2,184 KB (PageSpeed Insights, which waited longer, recorded 66 MB for the whole page)"],
  ["JavaScript", "29", "1,103 KB"],
  ["HTML document", "1", "78 KB (476 KB uncompressed)"],
  ["Fonts", "2", "49 KB"],
  ["CSS", "2", "18 KB"],
];

export const largest: Rows = [
  ["ecole-home-video.mp4 (hero video)", "38.5 MB full file"],
  ["culture-traditions-768x1024.png", "1,446 KB"],
  ["life-at-ecole-768x1024.png", "1,207 KB"],
  ["inner-page-hero-img.jpg", "888 KB"],
  ["creative-pursuits-768x1024.png", "871 KB"],
  ["latest-updates-image-4.jpg", "678 KB"],
  ["latest-updates-image-5.jpg", "607 KB"],
];

export const thirdParty: Rows = [
  ["Google Tag Manager and Google Ads (2 GTM containers + 1 Ads tag)", "446 KB", "778 ms"],
  ["Facebook (Meta Pixel)", "197 KB", "232 ms"],
  ["Contentsquare", "170 KB", "212 ms"],
  ["Microsoft Clarity", "28 KB", "74 ms"],
];

export const serverChecks: Rows = [
  ["Real-user TTFB (Chrome UX Report)", "2.3 s mobile, 1.6 s desktop"],
  ["TTFB from the test server (3 direct requests)", "0.88 s – 0.95 s"],
  ["HTML cache header", "private, no-cache, no-store, max-age=0, must-revalidate"],
  ["Back/forward cache", "Blocked, because the page is served with no-store"],
  ["Hero video cache header", "None"],
];

export const performanceIssues: Issue[] = [
  {
    id: "P1", title: "Images are not compressed, resized or served in WebP/AVIF", priority: "High", status: "Verified",
    problem: "83 images totalling 12.6 MB load on the mobile home page. Several are PNG photographs of 0.9–1.4 MB. Cloudinary addresses carry no format, quality or width settings and no image uses srcset. PageSpeed Insights estimates 11,078 KiB of savings from better image delivery.",
    impact: "The largest single cause of slow loading. It pushes real-user LCP to 3.2 s on mobile and wastes visitors' mobile data.",
    solution: "Add f_auto,q_auto and a width (for example w_800) to every Cloudinary address, and output responsive sizes with srcset and sizes. The Next.js Image component with a Cloudinary loader does this automatically.",
    benefit: "About 11 MB less to download. In a test, one image fell from 1,479 KB to 54 KB (96% smaller) with no code change beyond the address.",
  },
  {
    id: "P2", title: "No lazy loading, and 48 images are preloaded", priority: "High", status: "Verified",
    problem: "None of the 49 images in the home page HTML use loading=\"lazy\", and the page head holds 48 image preload hints, including university logos and testimonial photos near the bottom of the page.",
    impact: "Every image downloads at once at high priority, so the logo and hero image compete with dozens of files the visitor has not reached.",
    solution: "Preload only the logo and first hero image with fetchpriority=\"high\". Add loading=\"lazy\" to all images below the first screen and remove the priority flag from them.",
    benefit: "Faster LCP and far fewer requests in the first seconds of loading.",
  },
  {
    id: "P3", title: "38.5 MB autoplaying hero video", priority: "High", status: "Verified",
    problem: "The hero video (/wp-content/uploads/2026/08/ecole-home-video.mp4) is 38.5 MB, autoplays, is served from the main server instead of the CDN and has no cache header. PageSpeed Insights recorded a total page size of 66 MB. The page has 12 video elements.",
    impact: "Very high data use on every visit, repeated on each return visit because the file is not cached.",
    solution: "Re-encode to 720p at a lower bitrate (target under 4 MB), add a poster image, host it on Cloudinary with long caching, and show only the poster on phones and slow connections.",
    benefit: "Cuts total page size by more than half and removes the heaviest request from the server.",
  },
  {
    id: "P4", title: "Six tracking tags delay interaction", priority: "High", status: "Verified",
    problem: "The page loads two Google Tag Manager containers (GTM-5XGQBB5M, GTM-5KNK3MPH), a Google Ads tag, the Meta Pixel, Contentsquare and Microsoft Clarity. In the independent run they blocked the main thread for 1,300 ms. PageSpeed Insights reports 437 KiB of unused JavaScript and 12 long tasks.",
    impact: "Directly linked to the real-user INP of 258 ms on mobile, which is above Google's 200 ms target and is one reason the page fails Core Web Vitals.",
    solution: "Merge the two GTM containers, keep one session-recording tool (Clarity or Contentsquare), and load all tags after the page is interactive (Next.js Script with the lazyOnload strategy).",
    benefit: "Lower INP and Total Blocking Time; realistic route to passing INP on mobile.",
  },
  {
    id: "P5", title: "Slow server response and no page caching", priority: "High", status: "Verified",
    problem: "Real users wait 2.3 s (mobile) and 1.6 s (desktop) for the first byte. The HTML is sent with Cache-Control: no-store, so every request is rebuilt by the server, and HTML is not served through a CDN.",
    impact: "TTFB is part of every other loading metric: LCP cannot be good when the first byte takes 2.3 s. It also blocks the browser's back/forward cache.",
    solution: "Use static generation or incremental revalidation for public pages and put a CDN (for example Cloudflare) in front of the site with s-maxage and stale-while-revalidate.",
    benefit: "TTFB under 0.8 s is achievable for cached pages, improving FCP and LCP for every visitor.",
  },
  {
    id: "P6", title: "Heavy JavaScript on the home page", priority: "Medium", status: "Verified",
    problem: "The HTML document is 476 KB uncompressed, about 370 KB of it inline script data. The independent mobile run measured 5.0 s of JavaScript execution and 14.0 s Time to Interactive.",
    impact: "Menus, sliders and forms respond late on mid-range phones.",
    solution: "Keep static sections server-rendered, load sliders and video players below the first screen on demand (dynamic import), and reduce the page data embedded in the HTML.",
    benefit: "Shorter main-thread work and quicker response to taps.",
  },
  {
    id: "P7", title: "Render-blocking stylesheets", priority: "Medium", status: "Verified",
    problem: "PageSpeed Insights reports render-blocking requests with an estimated saving of 420 ms on mobile and 250 ms on desktop. Two stylesheets are loaded in the page head.",
    impact: "Delays the first paint slightly; real-user FCP on mobile is 3.0 s.",
    solution: "Inline the small amount of critical CSS needed for the first screen and load the rest without blocking.",
    benefit: "Up to 0.4 s faster first paint on mobile.",
  },
  {
    id: "P8", title: "Possible extra round trip on first request", priority: "Medium", status: "Needs testing",
    problem: "The independent Lighthouse run recorded a redirect of about 840 ms on the final URL although the server answers 200 directly. The server sends Critical-CH: Sec-CH-Prefers-Color-Scheme, which makes Chrome repeat its first request; this is the likely cause but was not confirmed.",
    impact: "May add close to a second for first-time Chrome visitors and could explain part of the high real-user TTFB.",
    solution: "Confirm in Chrome DevTools, then remove the Critical-CH header unless the colour-scheme hint is truly needed on the first request.",
    benefit: "Potentially removes one full round trip from every first visit.",
  },
  {
    id: "P9", title: "Images have no width and height", priority: "Low", status: "Verified",
    problem: "48 of 49 images in the HTML lack width and height attributes; both tests flag this, and the logo has an incorrect aspect ratio.",
    impact: "CLS is currently good (0.03 for real users) but remains at risk when images load late.",
    solution: "Set width and height, or a CSS aspect-ratio, on every image.",
    benefit: "Keeps CLS in the good range as the page changes.",
  },
];

/* ---------- SEO ---------- */

export const onPage: Rows = [
  ["Title tag", "No. 1 Girls Boarding school in Dehradun | Admissions 2027-28 (60 characters)", "Good length and keyword; lower-case “school”, no brand name"],
  ["Meta description", "151 characters; says “Admissions for 2026-27”", "Conflicts with the title (2027-28)"],
  ["H1", "None on the home page", "Missing"],
  ["H2", "None on the home page", "Missing"],
  ["H3 / H4 / H5", "27 / 7 / 1", "Paragraph text is tagged as H4; “Welcome to” is an H5"],
  ["Visible words", "About 930, including menus", "Thin; competitors have 1,300–2,400"],
  ["“school in Dehradun” in body text", "0 exact matches; “Dehradun” appears 2 times", "Under-optimised"],
  ["Images / empty alt", "49 / 6, plus generic alts (“Slide 1”, “Logo”, “Press Release”)", "Needs improvement"],
  ["Links", "67 links, 33 unique internal pages, 5 external press links", "8 links point to “#”; 11 use paths without a leading slash"],
  ["Robots meta tag", "index, follow, max-image-preview:large", "Correct"],
];

export const siteWide: Rows = [
  ["Pages crawled", "149"],
  ["Pages returning 200", "149"],
  ["Pages with the same meta description", "123"],
  ["Pages without an H1", "4"],
  ["Pages with more than one H1", "1"],
  ["Titles longer than 60 characters", "6"],
  ["Descriptions longer than 160 characters", "12"],
  ["Images found / missing or empty alt", "701 / 12"],
  ["Pages with a valid absolute canonical", "0"],
  ["Pages with structured data", "0"],
  ["Pages with a localhost social image", "148"],
];

export const titleRewrites: Rows = [
  ["Home page", "No. 1 Girls Boarding school in Dehradun | Admissions 2027-28", "Ecole Globale | Girls Boarding School in Dehradun, India"],
  ["/academic/about-cbse-programme", "Best CBSE School in Dehradun, India", "CBSE Girls Boarding School in Dehradun | Ecole Globale"],
  ["/academic/about-cie-programme", "About CI Curriculum", "Cambridge (CIE) Curriculum in Dehradun | Ecole Globale"],
  ["/admission/admission-procedure", "Admission procedure in boarding school", "Admission Procedure 2027-28 | Ecole Globale, Dehradun"],
  ["/admission/fees-structure", "Ecole Globale Fees Structure | Boarding school fees", "Boarding School Fees Structure 2027-28 | Ecole Globale"],
  ["/admission/online-fee-payment", "Online Fee Payment", "Online Fee Payment | Ecole Globale, Dehradun"],
];

export const metaRewrite = {
  current: "Exceptional academics, world-class faculty, and a nurturing environment. Admissions for 2026-27 are open at the best girls boarding school in Dehradun.",
  proposed: "Ecole Globale is a leading girls' boarding school in Dehradun offering CBSE and Cambridge curricula, pastoral care and sport. Admissions open for 2027-28.",
};

export const headingPlan: Rows = [
  ["H1 (one only)", "Ecole Globale – International Girls' Boarding School in Dehradun"],
  ["H2", "Welcome to Ecole Globale"],
  ["H2", "Academic Excellence: CBSE and Cambridge Programmes"],
  ["H3", "About CBSE Programme · About Cambridge Programme · Placements"],
  ["H2", "Campus, Facilities and Pastoral Care"],
  ["H3", "Safety & Wellbeing · Dining Hall · Infirmary"],
  ["H2", "Life at Ecole: Sports, Activities and Culture"],
  ["H2", "Admissions 2027-28"],
  ["H3", "Admission Procedure · Fees Structure · Apply Online"],
  ["H2", "What Parents and Alumnae Say"],
  ["H2", "Latest Updates and Press"],
  ["H2", "Frequently Asked Questions"],
];

export const keywords: Rows = [
  ["boarding school in dehradun", "Primary", "4,400", "39", "Home page"],
  ["best school in dehradun", "Primary", "2,900", "34", "Home page"],
  ["school in dehradun / schools in dehradun", "Primary (assignment keyword)", "1,600", "41", "Home page"],
  ["girls boarding school in dehradun", "Primary", "880", "19", "Home page"],
  ["best girls boarding school in india", "Secondary", "1,900", "10", "Home page / About School"],
  ["cbse school in dehradun", "Secondary", "1,300", "39", "About CBSE Programme"],
  ["best boarding school in dehradun", "Secondary", "880", "43", "Home page"],
  ["boarding school in dehradun fees", "Secondary", "480", "10", "Fees Structure"],
  ["residential school in dehradun", "Secondary", "480", "64", "About School"],
  ["top 10 schools in dehradun", "Secondary", "390", "31", "Blog article"],
  ["girls school in dehradun", "Secondary", "320", "30", "Home page"],
  ["international school in dehradun", "Secondary", "320", "51", "Internationalism overview"],
  ["igcse schools in dehradun", "Secondary", "90", "0", "About Cambridge Programme"],
];

export const rankings: Rows = [
  ["boarding school in dehradun", "1", "4,400", "www.ecoleglobale.com/ecoleglobale.com/ (malformed)"],
  ["schools in dehradun", "1", "1,600", "www.ecoleglobale.com/ecoleglobale.com/ (malformed)"],
  ["ecole globale international girls school", "1", "1,900", "www.ecoleglobale.com/ecoleglobale.com/ (malformed)"],
  ["ecole globale school dehradun", "1", "720", "www.ecoleglobale.com/ecoleglobale.com/ (malformed)"],
  ["school in dehradun (singular)", "No data", "1,600", "Semrush returned no results page for this exact phrase"],
];

export const intent: Rows = [
  ["Who searches", "Parents comparing schools; the search is local and at the comparison stage, before an enquiry."],
  ["What Google shows", "Semrush's top 10 for “schools in Dehradun” mixes school home pages (Ecole Globale, Tons Bridge, Hopetown, Kasiga) with list and directory pages (kelvinschool.org “best schools”, schoolsofdehradun.com, uniapply.com)."],
  ["What the page should answer", "Type of school, classes and boards, location, fees, facilities, safety, results and how to apply."],
  ["Gap on the current home page", "No fees summary, no location section, no FAQ and little descriptive text. Most of this information exists only on inner pages."],
];

export const seoIssues: Issue[] = [
  {
    id: "S1", title: "Home page has no H1 or H2", priority: "High", status: "Verified",
    problem: "Headings start at H3 (“ENQUIRE NOW” is first), descriptive paragraphs are tagged as H4 and “Welcome to” is an H5. Both tests flag the heading order.",
    impact: "The H1 is the clearest on-page statement of a page's topic. All three competitor home pages reviewed have one.",
    solution: "Apply the heading structure recommended in this section: one H1 with the main keyword, H2 for sections, H3 for sub-items, and plain paragraphs instead of H4.",
    benefit: "Clearer topical relevance for “school in Dehradun” searches and a correct outline for screen readers.",
  },
  {
    id: "S2", title: "One meta description reused on 123 pages", priority: "High", status: "Verified",
    problem: "123 of 149 pages carry the home page description, including most news updates and staff profiles.",
    impact: "Google often ignores duplicated descriptions and writes its own snippet, which lowers click-through rate.",
    solution: "Write unique 140–155 character descriptions for the main pages and generate one from the first sentence for news posts and team profiles in Payload CMS.",
    benefit: "More relevant search snippets and better click-through on inner pages.",
  },
  {
    id: "S3", title: "Title and description disagree; brand missing from titles", priority: "Medium", status: "Verified",
    problem: "The home title says “Admissions 2027-28” while the description says “2026-27”. Several inner titles are generic and carry no brand or location (“Online Fee Payment”, “About CI Curriculum”).",
    impact: "Conflicting snippets reduce trust; generic titles miss keyword and brand relevance.",
    solution: "Use the rewritten titles and description in this section.",
    benefit: "Consistent, keyword-led snippets across the main landing pages.",
  },
  {
    id: "S4", title: "Target keyword is nearly absent from home page content", priority: "Medium", status: "Verified",
    problem: "The exact phrase “school in Dehradun” does not appear in the visible body text and “Dehradun” appears twice in about 930 words. Competitor home pages mention Dehradun 12–24 times in 1,300–2,400 words.",
    impact: "The current ranking rests mainly on the title and the site's authority, which leaves it exposed to better-optimised competitors.",
    solution: "Add a 150–200 word introduction using the primary keywords naturally, a location section (address, map, distance from the city, airport and station), key facts and a short FAQ.",
    benefit: "Stronger relevance for the primary keywords and coverage of the questions parents search for.",
  },
  {
    id: "S5", title: "Missing and generic image alt text", priority: "Medium", status: "Verified",
    problem: "6 content images on the home page have empty alt text; others use “Slide 1”, “Slide 2”, “Logo” and five images all labelled “Press Release”. Site-wide, 12 of 701 images have missing or empty alt text.",
    impact: "Lost image-search visibility and weaker accessibility. The five press links contain only an image, so “Press Release” is their entire link text.",
    solution: "Write descriptive alt text, for example “Students playing tennis at Ecole Globale girls' boarding school, Dehradun”, and name each press article.",
    benefit: "Better image search coverage and descriptive link text for press mentions.",
  },
  {
    id: "S6", title: "Weak internal links", priority: "Medium", status: "Verified",
    problem: "8 home page links point to “#”, 11 use paths without a leading slash (for example “about-us/about-school”), “Learn More” is flagged as non-descriptive by both tests, and one link points to the old /registration/pay.php address.",
    impact: "Placeholder links waste crawl paths, relative paths can break on inner pages and generic anchors pass no keyword relevance.",
    solution: "Replace “#” with real destinations, start every internal link with “/”, and use descriptive anchors such as “Explore our CBSE programme”.",
    benefit: "Cleaner crawl paths and more relevance passed to the key landing pages.",
  },
  {
    id: "S7", title: "The blog is disconnected from the main site", priority: "Medium", status: "Verified",
    problem: "A WordPress blog at /blog/ lists 2,128 posts in its own sitemap and, by Semrush's estimate, earns many of the site's rankings. The home page has no link to it, and the main robots.txt and sitemap do not reference the blog sitemap (/blog/sitemap_index.xml). Many top-ranking posts cover unrelated topics such as 2020–2021 exam results.",
    impact: "The blog's authority is not being passed to admission pages, and its traffic is largely unrelated to choosing a school.",
    solution: "Link the blog from the main menu or footer, add its sitemap to robots.txt, add links from popular posts to admission and programme pages, and publish Dehradun school-choice articles (for example “top 10 schools in Dehradun”).",
    benefit: "Turns existing blog visibility into support for the school's commercial keywords.",
  },
  {
    id: "S8", title: "Inner-page headings, lengths and slugs", priority: "Low", status: "Verified",
    problem: "4 pages have no H1, 1 has more than one, 6 titles exceed 60 characters and 12 descriptions exceed 160. Some slugs lost the letter “É” (for example /latest-updates/cole-girls-put-up-a-spirited-show…), and /about-us/directors-message is titled “President Message”.",
    impact: "Truncated snippets and minor loss of clarity.",
    solution: "Add one H1 per page, shorten long titles and descriptions, make the slug generator convert É to E and 301-redirect the old slugs.",
    benefit: "Consistent, complete snippets on every page.",
  },
];

/* ---------- Mobile ---------- */

export const mobileChecks: Rows = [
  ["Viewport meta tag", "width=device-width, initial-scale=1", "Pass"],
  ["Horizontal scrolling at 390 px", "None", "Pass"],
  ["Legible text", "99.99% of text is 12 px or larger", "Pass"],
  ["Sticky call / WhatsApp bar", "Present", "Pass"],
  ["Same content for Googlebot Smartphone", "Identical HTML: same title, robots tag, 35 headings, 67 links, 49 images, 928 words", "Pass"],
  ["Core Web Vitals on mobile (real users)", "Failed: LCP 3.2 s, INP 258 ms", "Fail"],
  ["Tap targets smaller than 24 × 24 px", "9 of 41 visible links and buttons", "Fail"],
  ["Buttons without an accessible name", "8 (slider dots and arrows)", "Fail"],
  ["Colour contrast", "Flagged by PageSpeed Insights", "Fail"],
];

export const mobileIssues: Issue[] = [
  {
    id: "M1", title: "Small tap targets, unlabelled buttons and low contrast", priority: "Medium", status: "Verified",
    problem: "9 of 41 visible controls are smaller than 24 × 24 px at 390 px width (hero slider dots are 8 px high). 8 slider buttons have no text or aria-label. PageSpeed Insights also flags insufficient colour contrast.",
    impact: "Controls are hard to tap and are announced only as “button” by screen readers; the accessibility score is 87.",
    solution: "Give every control a tap area of at least 44 × 44 px, add aria-labels such as “Go to slide 2”, and darken low-contrast text.",
    benefit: "Easier use on phones and a higher accessibility score.",
  },
];

/* ---------- Technical ---------- */

export const technicalChecks: Rows = [
  ["HTTPS certificate", "Valid, Let's Encrypt, expires 8 Feb 2027", "Pass"],
  ["HTTP → HTTPS and non-www → www", "301 in a single step", "Pass"],
  ["Trailing-slash URLs", "308 to the version without a slash, single step", "Pass"],
  ["Broken internal links", "0 of 149 URLs (all return 200)", "Pass"],
  ["Mobile-first indexing", "Same content served to Googlebot Smartphone", "Pass"],
  ["robots.txt", "Found; Sitemap line is invalid", "Fail"],
  ["XML sitemap", "Found, 147 URLs, all without https://", "Fail"],
  ["Canonical tags", "Invalid on 149 of 149 pages", "Fail"],
  ["404 handling", "Unknown URLs redirect (307) to the home page", "Fail"],
  ["Redirect chain", "Google's ranked URL /ecoleglobale.com/ takes 2 redirects (308 then 307)", "Fail"],
  ["Structured data", "None on 149 main-site pages (blog posts do have it)", "Fail"],
  ["Open Graph image", "Points to http://localhost:3000 on 148 pages", "Fail"],
  ["Security headers", "No HSTS, CSP, X-Frame-Options or X-Content-Type-Options", "Fail"],
  ["External links", "3 of 5 press links return 200; 2 returned 403 to the automated check", "Check manually"],
];

export const redirects: Rows = [
  ["http://ecoleglobale.com/", "301 → https://www.ecoleglobale.com/", "1", "Correct"],
  ["https://ecoleglobale.com/academic/pedagogy", "301 → https://www.ecoleglobale.com/academic/pedagogy", "1", "Correct"],
  ["https://www.ecoleglobale.com/about-us/about-school/", "308 → /about-us/about-school", "1", "Correct"],
  ["https://www.ecoleglobale.com/ecoleglobale.com/", "308 → /ecoleglobale.com, then 307 → /", "2", "Chain with a temporary redirect"],
  ["https://www.ecoleglobale.com/this-page-should-not-exist-xyz", "307 → /", "1", "Should be 404"],
  ["https://www.ecoleglobale.com/ABOUT-US/about-school", "307 → /", "1", "Should be 301 to the lower-case page or 404"],
  ["https://www.ecoleglobale.com/index.php", "307 → /", "1", "Should be 301"],
];

export const evidence: { title: string; note: string; code: string }[] = [
  {
    title: "Evidence 1 — canonical and social tags in the home page source",
    note: "The canonical and og:url lack https://, and the social image points to a developer's local machine.",
    code: `<link rel="canonical" href="ecoleglobale.com/"/>
<meta property="og:url" content="ecoleglobale.com/"/>
<meta property="og:image" content="http://localhost:3000/ecoleglobale.com/api/media/file/ecole-globale-international-girls-school.jpg"/>`,
  },
  {
    title: "Evidence 2 — robots.txt as served",
    note: "The Sitemap line is not a full URL, and Disallow: /admin applies only to Googlebot.",
    code: `User-agent: *
Allow: /

# Google
User-agent: Googlebot
Allow: /

# Block Admin
Disallow: /admin

# Sitemap
Sitemap: ecoleglobale.com/sitemap.xml`,
  },
  {
    title: "Evidence 3 — first entries of sitemap.xml",
    note: "Every <loc> is missing the protocol and www.",
    code: `<url>
<loc>ecoleglobale.com</loc>
<lastmod>2026-11-27T10:12:11.956Z</lastmod>
</url>
<url>
<loc>ecoleglobale.com/team/ms-pooja-s-dixit</loc>
<lastmod>2026-08-14T06:33:59.052Z</lastmod>
</url>`,
  },
  {
    title: "Evidence 4 — response headers of the home page",
    note: "No caching, no security headers, and the technology stack is disclosed.",
    code: `HTTP/2 200
server: nginx
x-powered-by: Next.js, Payload
critical-ch: Sec-CH-Prefers-Color-Scheme
cache-control: private, no-cache, no-store, max-age=0, must-revalidate`,
  },
];

export const fixes: { title: string; code: string }[] = [
  {
    title: "Corrected robots.txt",
    code: `User-agent: *
Allow: /
Disallow: /admin

Sitemap: https://www.ecoleglobale.com/sitemap.xml
Sitemap: https://www.ecoleglobale.com/blog/sitemap_index.xml`,
  },
  {
    title: "Corrected canonical and social tags",
    code: `<link rel="canonical" href="https://www.ecoleglobale.com/"/>
<meta property="og:url" content="https://www.ecoleglobale.com/"/>
<meta property="og:image" content="https://www.ecoleglobale.com/api/media/file/ecole-globale-international-girls-school.jpg"/>`,
  },
  {
    title: "Optimised Cloudinary image address",
    code: `Before (1,479 KB PNG):
.../image/upload/v1782727570/payload-media/culture-traditions-768x1024_1782727568577.png

After (54 KB WebP):
.../image/upload/f_auto,q_auto,w_800/v1782727570/payload-media/culture-traditions-768x1024_1782727568577.png`,
  },
  {
    title: "School schema template for the home page (fill in the bracketed values)",
    code: `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "School",
  "name": "Ecole Globale International Girls' School",
  "url": "https://www.ecoleglobale.com/",
  "logo": "[logo URL]",
  "telephone": "[phone number]",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "[street address]",
    "addressLocality": "Dehradun",
    "addressRegion": "Uttarakhand",
    "postalCode": "[PIN code]",
    "addressCountry": "IN"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": "[lat]", "longitude": "[long]" },
  "sameAs": ["[Facebook URL]", "[Instagram URL]", "[YouTube URL]"]
}
</script>`,
  },
];

export const technicalIssues: Issue[] = [
  {
    id: "T1", title: "Invalid canonical tags have put a malformed URL into Google", priority: "Critical", status: "Verified",
    problem: "Every page outputs a canonical such as href=\"ecoleglobale.com/\" with no https://. Crawlers read it as a relative path, giving https://www.ecoleglobale.com/ecoleglobale.com/. Semrush shows exactly this address as the site's ranking URL for “boarding school in Dehradun”, “schools in Dehradun” and brand searches. That address reaches the home page only through two redirects (308, then a temporary 307). The og:url tag has the same fault.",
    impact: "The site's most valuable rankings are attached to an address that does not exist as a page. Ranking signals pass through a temporary redirect chain and can be lost or split.",
    solution: "Set the site URL in the CMS to https://www.ecoleglobale.com so canonicals are absolute, add a single 301 from /ecoleglobale.com and /ecoleglobale.com/ to /, then request re-indexing of the home page in Search Console.",
    benefit: "Protects the existing first-place rankings and consolidates all signals on the real home page.",
  },
  {
    id: "T2", title: "XML sitemap URLs are not valid", priority: "Critical", status: "Verified",
    problem: "All 147 <loc> entries are written as “ecoleglobale.com/…” without protocol or www. The sitemap also lists /thank-you, a form confirmation page.",
    impact: "Search engines can reject the whole file, slowing the discovery of new pages such as news updates.",
    solution: "Output full https://www.ecoleglobale.com/… addresses, remove /thank-you and set it to noindex, then resubmit the sitemap in Search Console.",
    benefit: "Reliable discovery and faster indexing of new and updated pages.",
  },
  {
    id: "T3", title: "Missing pages redirect to the home page instead of returning 404", priority: "Critical", status: "Verified",
    problem: "Made-up addresses, upper-case variants and /index.php all return a 307 temporary redirect to the home page.",
    impact: "Google treats these as soft 404s. Broken links go unnoticed, crawl budget is wasted and old URLs do not pass their value to the right new page.",
    solution: "Return a real 404 status with a helpful page, and add 301 redirects from old WordPress URLs to their closest new pages.",
    benefit: "Accurate index coverage and preserved value from old links.",
  },
  {
    id: "T4", title: "Social sharing images point to localhost", priority: "Critical", status: "Verified",
    problem: "og:image and twitter:image are set to http://localhost:3000/… on 148 of 149 pages.",
    impact: "Links shared on WhatsApp, Facebook, LinkedIn and X show no preview image, reducing clicks from the channels parents use most.",
    solution: "Correct the server URL setting in the CMS so image addresses use https://www.ecoleglobale.com, then re-test with the Facebook Sharing Debugger.",
    benefit: "Working link previews on every shared page.",
  },
  {
    id: "T5", title: "No structured data on the main site", priority: "High", status: "Verified",
    problem: "No JSON-LD was found on any of the 149 main-site pages. All three competitor home pages reviewed carry EducationalOrganization or School schema with a postal address.",
    impact: "Google has no machine-readable name, address, phone or organisation type, which weakens local results and rich snippets.",
    solution: "Add the School schema template from this section to the home page, BreadcrumbList on inner pages, FAQPage on admission pages and NewsArticle on latest updates.",
    benefit: "Eligibility for rich results and stronger local signals for Dehradun searches.",
  },
  {
    id: "T6", title: "robots.txt has an invalid sitemap line and a misplaced rule", priority: "High", status: "Verified",
    problem: "“Sitemap: ecoleglobale.com/sitemap.xml” is not a valid URL (flagged by Lighthouse), and “Disallow: /admin” sits under the Googlebot group only. The blog's own /blog/robots.txt has no effect, because crawlers only read robots.txt at the site root.",
    impact: "Crawlers cannot find the sitemaps from robots.txt, and the admin path is open to other bots.",
    solution: "Replace the file with the corrected version in this section.",
    benefit: "Both sitemaps become discoverable and the admin area is excluded for all crawlers.",
  },
  {
    id: "T7", title: "Security headers are missing", priority: "Medium", status: "Verified",
    problem: "No Strict-Transport-Security, Content-Security-Policy, X-Frame-Options or X-Content-Type-Options header is sent, and X-Powered-By reveals “Next.js, Payload”. PageSpeed Insights lists the same gaps.",
    impact: "Not a direct ranking factor, but it weakens protection for visitors on enquiry and fee-payment pages.",
    solution: "Add the headers in nginx or the Next.js configuration and switch off X-Powered-By.",
    benefit: "Better protection against downgrade, clickjacking and script-injection attacks.",
  },
  {
    id: "T8", title: "Leftovers from the old website", priority: "Low", status: "Verified",
    problem: "The hero video is served from /wp-content/uploads/ and the footer links to /registration/pay.php.",
    impact: "Mixed old and new paths complicate maintenance.",
    solution: "Move the video to the CDN and point payment links to /admission/online-fee-payment.",
    benefit: "A single, consistent URL structure.",
  },
];

/* ---------- Competitors ---------- */

export const competitorDomains: Rows = [
  ["Ecole Globale (ecoleglobale.com)", "3,597", "20,502", "33", "3,378", "17,600"],
  ["The Asian School (theasianschool.net)", "1,856", "12,997", "37", "1,598", "19,916"],
  ["The TonsBridge School (thetonsbridge.com)", "1,054", "13,269", "33", "3,974", "14,714"],
  ["Kasiga School (kasigaschool.com)", "868", "8,487", "24", "2,769", "6,127"],
  ["Hopetown Girls' School (hopetown.in)", "172", "5,893", "27", "446", "1,576"],
];

export const competitorOnPage: Rows = [
  ["Title tag", "No. 1 Girls Boarding school in Dehradun | Admissions 2027-28", "Best Girls Boarding school in Dehradun | Admissions 2027-28", "Kasiga School - Best CBSE Boarding School in Dehradun", "Best Day Cum Boarding School in Dehradun, India: Asian School"],
  ["H1", "None", "“Learning”", "“Kāsiga - Best CBSE Boarding School in Dehradun”", "“The Asian School”"],
  ["H2 headings", "0", "3", "3", "4"],
  ["Visible words", "928", "2,299", "1,293", "2,417"],
  ["Mentions of “Dehradun”", "2", "15", "12", "24"],
  ["Exact “school in Dehradun”", "0", "0", "4", "5"],
  ["Canonical tag", "Invalid", "Valid", "Valid", "Valid"],
  ["Schema types", "None", "EducationalOrganization, FAQPage, BreadcrumbList", "School, EducationalOrganization, GeoCoordinates, VideoObject", "EducationalOrganization, AggregateRating, GeoCoordinates"],
  ["Sitemap in robots.txt", "Invalid URL", "Valid", "Valid", "Valid"],
  ["Lazy-loaded images", "0 of 49", "4 of 38", "48 of 63", "0 of 57"],
  ["Images with empty or no alt", "6 of 49", "11 of 38", "38 of 63", "17 of 57"],
];

export const competitorSpeed: Rows = [
  ["Ecole Globale", "38", "5.5 s", "1,950 ms", "0.025", "16,054 KiB"],
  ["Hopetown Girls' School", "29", "16.4 s", "1,930 ms", "0.057", "3,860 KiB"],
  ["The Asian School", "71", "4.3 s", "450 ms", "0.061", "1,332 KiB"],
  ["Kasiga School", "Not tested", "—", "—", "—", "Site blocked the automated test (403)"],
  ["The TonsBridge School", "Not tested", "—", "—", "—", "Site blocked the automated test (403)"],
];

export const serp: Rows = [
  ["1", "ecoleglobale.com (malformed URL)", "ecoleglobale.com (malformed URL)"],
  ["2", "kelvinschool.org (best schools list)", "euttaranchal.com (directory)"],
  ["3", "thetonsbridge.com", "hopetown.in"],
  ["4", "hopetown.in", "kasigaschool.com"],
  ["5", "schoolsofdehradun.com (directory)", "thetonsbridge.com"],
  ["6", "kasigaschool.com", "theasianschool.net"],
  ["7", "uniapply.com (directory)", "welhamboys.org"],
  ["8", "instagram.com (reel)", "doonglobalschool.edu.in (best boarding schools list)"],
  ["9", "bisdehradun.com", "misindia.net (top 10 girls boarding schools)"],
  ["10", "uniapply.com (directory)", "misindia.net (top 10 boarding schools)"],
];

export const swot: Rows = [
  ["Advantage", "Largest keyword footprint of the five schools (3,597 keywords) and the highest estimated organic traffic."],
  ["Advantage", "Second-highest number of referring domains (3,378) and an authority score of 33, level with TonsBridge and above Kasiga and Hopetown."],
  ["Advantage", "Estimated first position for “schools in Dehradun” and “boarding school in Dehradun”."],
  ["Advantage", "A large blog (2,128 posts) that already ranks for many education searches."],
  ["Weakness", "The only site of the four compared on-page with no H1, no schema markup, an invalid canonical and an invalid sitemap reference."],
  ["Weakness", "Least home page text (928 words) and fewest mentions of Dehradun (2)."],
  ["Weakness", "Heaviest home page: 16 MB against 1.3 MB (Asian School) and 3.9 MB (Hopetown) in the same test."],
  ["Weakness", "Rankings are attached to a malformed URL behind a two-step redirect."],
];

export const opportunities: Rows = [
  ["girls boarding school in dehradun", "880 searches/month, low difficulty (19). Hopetown targets it in its title; Ecole Globale should use it in the H1 and introduction."],
  ["best girls boarding school in india", "1,900 searches/month, low difficulty (10). Supports the school's “No. 1” positioning; add a section citing the award source."],
  ["boarding school in dehradun fees", "480 searches/month, low difficulty (10). Add a fees summary to the home page linking to the fees page."],
  ["Listicle searches (“top 10 schools in Dehradun”, “best schools in Dehradun”)", "List and directory pages hold several top-10 places. Publish an honest comparison guide on the blog; misindia.net and doonglobalschool.edu.in already rank with such articles."],
  ["best school in india / top boarding schools in india", "14,800 and 9,900 searches/month, difficulty 18 and 22. Competitors rank for these and Ecole Globale does not (Semrush keyword gap)."],
  ["FAQ and review rich results", "Hopetown uses FAQPage schema and The Asian School uses AggregateRating. Ecole Globale has testimonials on the page but no markup."],
  ["Content depth", "Competitor home pages carry 1,300–2,400 words. Expanding to a similar depth closes the largest on-page gap."],
];

/* ---------- Limits ---------- */

export const furtherTesting: Rows = [
  ["Exact position for “school in Dehradun” (singular)", "Semrush had no results page for this exact phrase. Confirm in the Search Console Performance report."],
  ["Semrush figures", "Traffic, positions, authority and backlinks are Semrush estimates for India, not measured visits."],
  ["Index coverage", "The number of pages Google has indexed was not checked. Review the Pages report in Search Console."],
  ["Google Business Profile", "Not reviewed."],
  ["Inner-page speed", "PageSpeed Insights and Lighthouse were run on the home page only."],
  ["Two press links", "dnaindia.com and business-standard.com returned 403 to the automated check, which is usually bot protection. Open them in a browser to confirm."],
  ["Competitor speed", "Kasiga and TonsBridge blocked the automated test. Hopetown and Asian School were each tested once."],
  ["Cause of the extra first-request round trip (P8)", "Likely the Critical-CH header; needs confirmation in Chrome DevTools."],
  ["Lab scores", "Single runs; scores vary between runs and test locations."],
];

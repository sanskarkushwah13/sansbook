const seedBooks = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    title: "Gitanjali",
    author: "Rabindranath Tagore",
    category: "Poetry",
    tags: ["public domain", "devotional", "nobel"],
    language: "English, 1912",
    license: "Public Domain",
    doc_format: "text",
    folder_path: "repository/public-domain/poetry/notes-text",
    description: "A public-domain collection of devotional prose poems exploring stillness, nature, and human spirit.",
    status: "approved",
    owner_id: "system",
    views: 42,
    downloads: 18,
    chapters: [
      {
        title: "Song I - Endless Renewal",
        text: "Thou hast made me endless, such is thy pleasure. This frail vessel thou emptiest again and again, and fillest it ever with fresh life.\n\nThis little flute of a reed thou hast carried over hills and dales, and hast breathed through it melodies eternally new."
      },
      {
        title: "Song XXXV - Where the Mind Is Without Fear",
        text: "Where the mind is without fear and the head is held high;\nWhere knowledge is free;\nWhere the world has not been broken up into fragments by narrow domestic walls;\nWhere words come out from the depth of truth;\nWhere tireless striving stretches its arms towards perfection;\nInto that heaven of freedom, my Father, let my country awake."
      },
      {
        title: "Song XI - Leave This Chanting",
        text: "Leave this chanting and singing and telling of beads! Whom dost thou worship in this lonely dark corner of a temple with doors all shut?\n\nOpen thine eyes and see thy God is not before thee! He is there where the tiller is tilling the hard ground and where the pathmaker is breaking stones."
      }
    ]
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    title: "The Adventures of Sherlock Holmes",
    author: "Arthur Conan Doyle",
    category: "Mystery",
    tags: ["detective", "classic", "london"],
    language: "English, 1892",
    license: "Public Domain",
    doc_format: "text",
    folder_path: "repository/public-domain/mystery/notes-text",
    description: "Classic detective fiction featuring Sherlock Holmes and Dr. Watson solving unforgettable Victorian mysteries.",
    status: "approved",
    owner_id: "system",
    views: 68,
    downloads: 31,
    chapters: [
      {
        title: "A Scandal in Bohemia",
        text: "To Sherlock Holmes she is always the woman. I have seldom heard him mention her under any other name. In his eyes she eclipses and predominates the whole of her sex.\n\nIt was not that he felt any emotion akin to love for Irene Adler. All emotions, and that one particularly, were abhorrent to his cold, precise but admirably balanced mind."
      },
      {
        title: "The Art of Observation",
        text: "I see it, I deduce it. You see, but you do not observe. The distinction is clear. For example, you have frequently seen the steps which lead up from the hall to this room.\n\nFrequently. How often? Well, some hundreds of times. Then how many are there? How many? I don't know. Quite so! You have not observed. And yet you have seen."
      }
    ]
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    title: "The Time Machine",
    author: "H. G. Wells",
    category: "Science Fiction",
    tags: ["time travel", "speculative", "classic"],
    language: "English, 1895",
    license: "Public Domain",
    doc_format: "text",
    folder_path: "repository/public-domain/science-fiction/notes-text",
    description: "A visionary science-fiction classic following a Victorian inventor's journey into the distant future.",
    status: "approved",
    owner_id: "system",
    views: 54,
    downloads: 24,
    chapters: [
      {
        title: "The Time Traveller",
        text: "The Time Traveller (for so it will be convenient to speak of him) was expounding a recondite matter to us. His grey eyes shone and twinkled, and his usually pale face was flushed and animated.\n\nYou must follow me carefully. I shall have to controvert one or two ideas that are almost universally accepted. The geometry, for instance, they taught you at school is founded on a misconception."
      },
      {
        title: "The Fourth Dimension",
        text: "Clearly, any real body must have extension in four directions: it must have Length, Breadth, Thickness, and Duration. But through a natural infirmity of the flesh, we incline to overlook this fact.\n\nThere are really four dimensions, three which we call the three planes of Space, and a fourth, Time."
      }
    ]
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    title: "Meditations",
    author: "Marcus Aurelius",
    category: "Philosophy",
    tags: ["stoicism", "ethics", "public domain"],
    language: "English, 167 AD",
    license: "Public Domain",
    doc_format: "text",
    folder_path: "repository/public-domain/philosophy/notes-text",
    description: "Personal reflections on duty, resilience, focus, and Stoic clarity by Roman Emperor Marcus Aurelius.",
    status: "approved",
    owner_id: "system",
    views: 79,
    downloads: 40,
    chapters: [
      {
        title: "Book II - Morning Focus",
        text: "Begin the morning by saying to thyself, I shall meet with the busybody, the ungrateful, arrogant, deceitful, envious, unsocial. All these things happen to them by reason of their ignorance of what is good and evil.\n\nWaste no more time arguing about what a good man should be. Be one."
      },
      {
        title: "Book IV - The Inner Citadel",
        text: "Men seek retreats for themselves, houses in the country, sea-shores, and mountains; and thou too art wont to desire such things very much.\n\nBut this is altogether a mark of the most common sort of men, for it is in thy power whenever thou shalt choose to retire into thyself."
      }
    ]
  },
  {
    id: "55555555-5555-4555-8555-555555555555",
    title: "Alice's Adventures in Wonderland",
    author: "Lewis Carroll",
    category: "Fantasy",
    tags: ["whimsy", "adventure", "classic"],
    language: "English, 1865",
    license: "Public Domain",
    doc_format: "text",
    folder_path: "repository/public-domain/fantasy/notes-text",
    description: "Follow Alice down the rabbit hole into a surreal world of riddles, tea parties, and curiosity.",
    status: "approved",
    owner_id: "system",
    views: 36,
    downloads: 15,
    chapters: [
      {
        title: "Down the Rabbit-Hole",
        text: "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do: once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it.\n\nSuddenly a White Rabbit with pink eyes ran close by her, muttering to itself, 'Oh dear! Oh dear! I shall be late!'"
      },
      {
        title: "Advice from a Caterpillar",
        text: "The Caterpillar and Alice looked at each other for some time in silence: at last the Caterpillar took the hookah out of its mouth, and addressed her in a languid, sleepy voice.\n\n'Who are you?' said the Caterpillar. Alice replied, rather shyly, 'I—I hardly know, sir, just at present—at least I know who I was when I got up this morning, but I think I must have been changed several times since then.'"
      }
    ]
  },
  {
    id: "66666666-6666-4666-8666-666666666666",
    title: "Web & Digital Library Architecture Slides",
    author: "SansBook Editorial",
    category: "Presentations",
    tags: ["slides", "architecture", "pptx demo"],
    language: "English, 2026",
    license: "Creative Commons (CC-BY)",
    doc_format: "pptx",
    file_name: "digital-library-architecture.pptx",
    folder_path: "repository/public-domain/presentations/presentations",
    description: "Interactive slide deck demonstrating built-in PPTX presentation reading right inside SansBook.",
    status: "approved",
    owner_id: "system",
    views: 25,
    downloads: 12,
    chapters: [
      {
        title: "Slide 1: Welcome to Built-In Slides",
        text: "Welcome to Built-In Slides\nRead PPTX presentations directly in SansBook\nNo external PowerPoint viewer required",
        slide: {
          number: 1,
          title: "Welcome to Built-In Slides",
          bullets: [
            "Upload any .pptx deck and SansBook parses slides directly in your browser.",
            "Navigate slide-by-slide with Prev/Next buttons or keyboard arrows.",
            "Supports speaker notes, inline highlights, bookmarks, and Listen mode."
          ],
          notes: "This sample deck shows how uploaded PPTX files render natively inside SansBook."
        }
      },
      {
        title: "Slide 2: Smart Repository Routing",
        text: "Smart Repository Routing\nFiles auto-route by author, section, and format",
        slide: {
          number: 2,
          title: "Smart Repository Routing",
          bullets: [
            "PPTX decks route automatically to repository/authors/<author>/presentations/.",
            "PDFs, EPUBs, DOCX, and TXT/MD each organize into clean section folders.",
            "Authors and Admins can inspect, move, preview, or download files anytime."
          ],
          notes: "Try uploading a .pptx, .pdf, .epub, .docx, or .txt file in Author & Repo!"
        }
      }
    ]
  }
];

const DEMO_ACCOUNTS = {
  guest: { id: "guest", email: "guest@sansbook.local", display_name: "Guest", role: "guest" },
  reader: { id: "reader@sansbook.local", email: "reader@sansbook.local", display_name: "Demo Reader", role: "reader" },
  author: { id: "author@sansbook.local", email: "author@sansbook.local", display_name: "Demo Author", role: "author" },
  admin: { id: "admin@sansbook.local", email: "admin@sansbook.local", display_name: "Demo Admin", role: "admin" }
};

const coverPairs = [
  ["#1f7a5b", "#d89d2b"],
  ["#375f8c", "#b84d31"],
  ["#17201d", "#1f7a5b"],
  ["#b84d31", "#d89d2b"],
  ["#375f8c", "#1f7a5b"]
];

const VALID_VIEWS = ["home", "guest", "library", "reader", "author", "admin", "login", "legal"];
const config = window.SANSBOOK_CONFIG || {};
const hasSupabaseConfig = Boolean(
  config.supabaseUrl &&
  config.supabaseAnonKey &&
  !String(config.supabaseUrl).includes("YOUR_")
);
const supabaseClient = hasSupabaseConfig && window.supabase
  ? window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey)
  : null;

const state = {
  books: [],
  library: [],
  shelves: {},
  reports: [],
  bookmarks: [],
  notes: [],
  highlights: [],
  reviews: [],
  progress: {},
  currentBookId: null,
  detailBookId: null,
  currentPage: 0,
  currentShelf: "all",
  readerSize: 18,
  readerTheme: "paper",
  readingGoal: 5,
  user: null,
  profile: null,
  speaking: false,
  authTab: "login",
  pendingUploadAnalysis: null,
  pendingUploadFile: null,
  activeBlobUrl: null
};

const els = {
  toast: document.querySelector("#toast"),
  backendStatus: document.querySelector("#backendStatus"),
  pageTitle: document.querySelector("#pageTitle"),
  navLinks: document.querySelectorAll(".nav-link"),
  views: document.querySelectorAll(".view"),
  accountLabel: document.querySelector("#accountLabel"),
  guestQuickBtn: document.querySelector("#guestQuickBtn"),
  openAuthBtn: document.querySelector("#openAuthBtn"),
  logoutBtn: document.querySelector("#logoutBtn"),
  authForm: document.querySelector("#authForm"),
  tabLoginBtn: document.querySelector("#tabLoginBtn"),
  tabSignupBtn: document.querySelector("#tabSignupBtn"),
  authNameWrap: document.querySelector("#authNameWrap"),
  authRoleWrap: document.querySelector("#authRoleWrap"),
  authName: document.querySelector("#authName"),
  authEmail: document.querySelector("#authEmail"),
  authPassword: document.querySelector("#authPassword"),
  authRole: document.querySelector("#authRole"),
  loginSubmitBtn: document.querySelector("#loginSubmitBtn"),
  signupSubmitBtn: document.querySelector("#signupSubmitBtn"),
  continueReadingBar: document.querySelector("#continueReadingBar"),
  continueTitle: document.querySelector("#continueTitle"),
  continueMeta: document.querySelector("#continueMeta"),
  continueReadBtn: document.querySelector("#continueReadBtn"),
  searchInput: document.querySelector("#searchInput"),
  categoryFilter: document.querySelector("#categoryFilter"),
  sortFilter: document.querySelector("#sortFilter"),
  categoryChips: document.querySelector("#categoryChips"),
  bookGrid: document.querySelector("#bookGrid"),
  emptyHome: document.querySelector("#emptyHome"),
  clearFiltersBtn: document.querySelector("#clearFiltersBtn"),
  guestGrid: document.querySelector("#guestGrid"),
  guestCatalogCount: document.querySelector("#guestCatalogCount"),
  activateGuestBtn: document.querySelector("#activateGuestBtn"),
  libraryGrid: document.querySelector("#libraryGrid"),
  bookCount: document.querySelector("#bookCount"),
  libraryCount: document.querySelector("#libraryCount"),
  heroShelfCount: document.querySelector("#heroShelfCount"),
  heroRepoBadge: document.querySelector("#heroRepoBadge"),
  emptyLibrary: document.querySelector("#emptyLibrary"),
  shelfTabs: document.querySelectorAll("#shelfTabs .chip"),
  libStatSaved: document.querySelector("#libStatSaved"),
  libStatReading: document.querySelector("#libStatReading"),
  libStatFinished: document.querySelector("#libStatFinished"),
  libStatNotes: document.querySelector("#libStatNotes"),
  goalLabel: document.querySelector("#goalLabel"),
  goalBar: document.querySelector("#goalBar"),
  editGoalBtn: document.querySelector("#editGoalBtn"),
  readerShell: document.querySelector("#readerShell"),
  readerFormatBadge: document.querySelector("#readerFormatBadge"),
  readerTitle: document.querySelector("#readerTitle"),
  readerMeta: document.querySelector("#readerMeta"),
  readerProgressBar: document.querySelector("#readerProgressBar"),
  readerPane: document.querySelector("#readerPane"),
  readerThemeSelect: document.querySelector("#readerThemeSelect"),
  ttsBtn: document.querySelector("#ttsBtn"),
  fullscreenBtn: document.querySelector("#fullscreenBtn"),
  readerSaveBtn: document.querySelector("#readerSaveBtn"),
  readerDownloadBtn: document.querySelector("#readerDownloadBtn"),
  readerSearchInput: document.querySelector("#readerSearchInput"),
  readerSearchResults: document.querySelector("#readerSearchResults"),
  chapterList: document.querySelector("#chapterList"),
  bookmarkList: document.querySelector("#bookmarkList"),
  highlightList: document.querySelector("#highlightList"),
  noteForm: document.querySelector("#noteForm"),
  noteText: document.querySelector("#noteText"),
  noteList: document.querySelector("#noteList"),
  authorGate: document.querySelector("#authorGate"),
  authorContent: document.querySelector("#authorContent"),
  authorLoginBtn: document.querySelector("#authorLoginBtn"),
  makeAuthorBtn: document.querySelector("#makeAuthorBtn"),
  dropZone: document.querySelector("#dropZone"),
  autoDetectBox: document.querySelector("#autoDetectBox"),
  autoDetectSummary: document.querySelector("#autoDetectSummary"),
  bookForm: document.querySelector("#bookForm"),
  bookFormHeading: document.querySelector("#bookFormHeading"),
  bookTitle: document.querySelector("#bookTitle"),
  bookAuthor: document.querySelector("#bookAuthor"),
  bookCategory: document.querySelector("#bookCategory"),
  bookFolder: document.querySelector("#bookFolder"),
  bookLicense: document.querySelector("#bookLicense"),
  bookTags: document.querySelector("#bookTags"),
  bookLanguage: document.querySelector("#bookLanguage"),
  bookDescription: document.querySelector("#bookDescription"),
  bookContentText: document.querySelector("#bookContentText"),
  bookFile: document.querySelector("#bookFile"),
  rightsCheck: document.querySelector("#rightsCheck"),
  bookSubmitBtn: document.querySelector("#bookSubmitBtn"),
  cancelEditBtn: document.querySelector("#cancelEditBtn"),
  authorRepoRootLabel: document.querySelector("#authorRepoRootLabel"),
  authorBooks: document.querySelector("#authorBooks"),
  authorBookCount: document.querySelector("#authorBookCount"),
  authorFolderCount: document.querySelector("#authorFolderCount"),
  authorRepoTree: document.querySelector("#authorRepoTree"),
  adminGate: document.querySelector("#adminGate"),
  adminContent: document.querySelector("#adminContent"),
  diskSyncStatus: document.querySelector("#diskSyncStatus"),
  pendingBooks: document.querySelector("#pendingBooks"),
  pendingCount: document.querySelector("#pendingCount"),
  adminReportList: document.querySelector("#adminReportList"),
  openReportCount: document.querySelector("#openReportCount"),
  adminUserList: document.querySelector("#adminUserList"),
  adminUserCount: document.querySelector("#adminUserCount"),
  adminRepoTree: document.querySelector("#adminRepoTree"),
  adminRepoCount: document.querySelector("#adminRepoCount"),
  adminAllBooks: document.querySelector("#adminAllBooks"),
  adminCatalogCount: document.querySelector("#adminCatalogCount"),
  statBooks: document.querySelector("#statBooks"),
  statSaved: document.querySelector("#statSaved"),
  statReports: document.querySelector("#statReports"),
  makeAdminBtn: document.querySelector("#makeAdminBtn"),
  reportForm: document.querySelector("#reportForm"),
  reportBook: document.querySelector("#reportBook"),
  reportEmail: document.querySelector("#reportEmail"),
  reportReason: document.querySelector("#reportReason"),
  reportList: document.querySelector("#reportList"),
  bookDetailDialog: document.querySelector("#bookDetailDialog"),
  closeDetailBtn: document.querySelector("#closeDetailBtn"),
  detailCategory: document.querySelector("#detailCategory"),
  detailTitle: document.querySelector("#detailTitle"),
  detailCover: document.querySelector("#detailCover"),
  detailCoverCat: document.querySelector("#detailCoverCat"),
  detailCoverTitle: document.querySelector("#detailCoverTitle"),
  detailAuthor: document.querySelector("#detailAuthor"),
  detailDescription: document.querySelector("#detailDescription"),
  detailTags: document.querySelector("#detailTags"),
  detailStats: document.querySelector("#detailStats"),
  detailFolderPath: document.querySelector("#detailFolderPath"),
  detailShelfSelect: document.querySelector("#detailShelfSelect"),
  detailReadBtn: document.querySelector("#detailReadBtn"),
  detailDownloadBtn: document.querySelector("#detailDownloadBtn"),
  detailReportBtn: document.querySelector("#detailReportBtn"),
  detailRatingSummary: document.querySelector("#detailRatingSummary"),
  reviewForm: document.querySelector("#reviewForm"),
  reviewRating: document.querySelector("#reviewRating"),
  reviewText: document.querySelector("#reviewText"),
  detailReviewList: document.querySelector("#detailReviewList")
};

const currentUserId = () => state.user?.id || "guest";
const isGuest = () => currentUserId() === "guest" || state.profile?.role === "guest";
const isAdmin = () => state.profile?.role === "admin";
const canAuthor = () => ["author", "admin"].includes(state.profile?.role);
const storageKey = (name) => `sansbook.${currentUserId()}.${name}`;
const pluralize = (count, singular, plural = `${singular}s`) => `${count} ${count === 1 ? singular : plural}`;

let toastTimer = null;
function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2500);
}

function escapeHtml(value) {
  return String(value || "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function normalizeChapters(book) {
  if (Array.isArray(book.chapters) && book.chapters.length) return book.chapters;
  if (book.text) return [{ title: "Start", text: book.text }];
  const fallback = book.status === "approved"
    ? `${book.title}\nby ${book.author}\n\n${book.description || "This approved title has no text chapters attached."}`
    : `${book.title}\nby ${book.author}\n\nThis uploaded book is pending admin review.`;
  return [{ title: "Overview", text: fallback }];
}

function normalizeBook(book) {
  const authorSlug = window.SansBookParser.slugify(book.author_slug || book.author || book.owner_id || "author");
  const secSlug = window.SansBookParser.slugify(book.category || "general");
  return {
    ...book,
    status: book.status || "pending",
    tags: Array.isArray(book.tags) ? book.tags : [],
    language: book.language || "",
    license: book.license || "Original Work (Owned)",
    doc_format: book.doc_format || (book.file_type === "application/pdf" ? "pdf" : "text"),
    folder_path: book.folder_path || `repository/authors/${authorSlug}/${secSlug}/files`,
    chapters: normalizeChapters(book),
    views: Number(book.views || 0),
    downloads: Number(book.downloads || 0)
  };
}

function parseLocalJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getLocalUsersMap() {
  const stored = parseLocalJson("sansbook.localUsers", {});
  Object.entries(DEMO_ACCOUNTS).forEach(([key, acc]) => {
    if (!stored[acc.id]) {
      stored[acc.id] = {
        user: { id: acc.id, email: acc.email },
        profile: { id: acc.id, display_name: acc.display_name, role: acc.role }
      };
    }
  });
  return stored;
}

function saveLocalUserProfile(user, profile) {
  const users = getLocalUsersMap();
  users[user.id] = { user, profile };
  localStorage.setItem("sansbook.localUsers", JSON.stringify(users));
  localStorage.setItem("sansbook.localUser", JSON.stringify(user));
  localStorage.setItem("sansbook.localProfile", JSON.stringify(profile));
}

async function loadState() {
  const hasDisk = await window.SansBookStorage.checkDiskServer();
  els.backendStatus.textContent = supabaseClient
    ? "Supabase ready"
    : (hasDisk ? "Local + Disk Repo" : "Local + IndexedDB");
  if (els.diskSyncStatus) {
    els.diskSyncStatus.textContent = hasDisk ? "Disk repository/ active" : "Browser IndexedDB active";
  }

  if (supabaseClient) {
    const { data } = await supabaseClient.auth.getUser();
    if (data?.user) {
      state.user = data.user;
      await loadProfile();
    } else {
      loadLocalUser();
    }
    await loadRemoteData();
  } else {
    loadLocalUser();
    loadLocalData();
  }

  state.readerSize = Number(localStorage.getItem("sansbook.readerSize") || 18);
  state.readerTheme = localStorage.getItem("sansbook.readerTheme") || "paper";
  state.currentBookId = localStorage.getItem(storageKey("currentBookId"));
  applyReaderAppearance();
  updateAccount();
}

function loadLocalUser() {
  state.user = parseLocalJson("sansbook.localUser", null);
  state.profile = parseLocalJson("sansbook.localProfile", null);
  if (!state.user) {
    state.user = { id: DEMO_ACCOUNTS.guest.id, email: DEMO_ACCOUNTS.guest.email };
    state.profile = { ...DEMO_ACCOUNTS.guest };
  }
}

function loadLocalData() {
  const storedBooks = parseLocalJson("sansbook.books", null);
  const seedVersion = Number(localStorage.getItem("sansbook.seedVersion") || 0);
  let books = storedBooks?.length ? storedBooks : [...seedBooks];
  if (storedBooks?.length && seedVersion < 3) {
    const existingIds = new Set(books.map((b) => b.id));
    seedBooks.forEach((sb) => {
      if (!existingIds.has(sb.id)) books.push(sb);
    });
    localStorage.setItem("sansbook.books", JSON.stringify(books));
    localStorage.setItem("sansbook.seedVersion", "3");
  } else if (!storedBooks?.length) {
    localStorage.setItem("sansbook.seedVersion", "3");
  }

  state.books = books.map(normalizeBook);
  state.library = parseLocalJson(storageKey("library"), []);
  state.shelves = parseLocalJson(storageKey("shelves"), {});
  state.reports = parseLocalJson("sansbook.reports", []);
  state.reviews = parseLocalJson("sansbook.reviews", []);
  state.bookmarks = parseLocalJson(storageKey("bookmarks"), []);
  state.notes = parseLocalJson(storageKey("notes"), []);
  state.highlights = parseLocalJson(storageKey("highlights"), []);
  state.progress = parseLocalJson(storageKey("progress"), {});
  state.readingGoal = Number(localStorage.getItem(storageKey("readingGoal")) || 5);
  state.currentBookId = localStorage.getItem(storageKey("currentBookId"));
}

function saveLocalData() {
  localStorage.setItem("sansbook.books", JSON.stringify(state.books));
  localStorage.setItem(storageKey("library"), JSON.stringify(state.library));
  localStorage.setItem(storageKey("shelves"), JSON.stringify(state.shelves));
  localStorage.setItem("sansbook.reports", JSON.stringify(state.reports));
  localStorage.setItem("sansbook.reviews", JSON.stringify(state.reviews));
  localStorage.setItem(storageKey("bookmarks"), JSON.stringify(state.bookmarks));
  localStorage.setItem(storageKey("notes"), JSON.stringify(state.notes));
  localStorage.setItem(storageKey("highlights"), JSON.stringify(state.highlights));
  localStorage.setItem(storageKey("progress"), JSON.stringify(state.progress));
  localStorage.setItem(storageKey("readingGoal"), String(state.readingGoal));
  localStorage.setItem("sansbook.readerSize", String(state.readerSize));
  localStorage.setItem("sansbook.readerTheme", state.readerTheme);
  if (state.currentBookId) localStorage.setItem(storageKey("currentBookId"), state.currentBookId);
}

async function loadProfile() {
  if (!supabaseClient || !state.user || state.user.id === "guest") return;
  const { data } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", state.user.id)
    .maybeSingle();

  if (data) {
    state.profile = data;
    return;
  }

  const meta = state.user.user_metadata || {};
  const requestedRole = meta.requested_role === "author" ? "author" : "reader";
  const newProfile = {
    id: state.user.id,
    display_name: meta.display_name || state.user.email?.split("@")[0] || "Reader",
    role: requestedRole
  };
  await supabaseClient.from("profiles").upsert(newProfile);
  state.profile = newProfile;
}

async function loadRemoteData() {
  const [{ data: books }, { data: library }, { data: reports }, { data: bookmarks }, { data: notes }, { data: highlights }, { data: progress }, { data: reviews }] = await Promise.all([
    supabaseClient.from("books").select("*").order("created_at", { ascending: false }),
    state.user && state.user.id !== "guest" ? supabaseClient.from("library_items").select("book_id, shelf").eq("user_id", state.user.id) : { data: [] },
    supabaseClient.from("reports").select("*").order("created_at", { ascending: false }),
    state.user && state.user.id !== "guest" ? supabaseClient.from("bookmarks").select("*").eq("user_id", state.user.id) : { data: [] },
    state.user && state.user.id !== "guest" ? supabaseClient.from("notes").select("*").eq("user_id", state.user.id) : { data: [] },
    state.user && state.user.id !== "guest" ? supabaseClient.from("highlights").select("*").eq("user_id", state.user.id) : { data: [] },
    state.user && state.user.id !== "guest" ? supabaseClient.from("reading_progress").select("*").eq("user_id", state.user.id) : { data: [] },
    supabaseClient.from("reviews").select("*").order("created_at", { ascending: false })
  ]);

  state.books = (books?.length ? books : seedBooks).map(normalizeBook);
  state.library = (library || []).map((item) => item.book_id);
  state.shelves = Object.fromEntries((library || []).map((item) => [item.book_id, item.shelf || "want"]));
  state.reports = reports || [];
  state.reviews = reviews || parseLocalJson("sansbook.reviews", []);
  state.bookmarks = bookmarks || [];
  state.notes = notes || [];
  state.highlights = highlights || [];
  state.progress = Object.fromEntries((progress || []).map((item) => [item.book_id, item]));
  state.readingGoal = Number(localStorage.getItem(storageKey("readingGoal")) || 5);
}

function applyReaderAppearance() {
  document.documentElement.style.setProperty("--reader-size", `${state.readerSize}px`);
  els.readerPane.classList.remove("theme-paper", "theme-sepia", "theme-dark");
  els.readerPane.classList.add(`theme-${state.readerTheme}`);
  els.readerThemeSelect.value = state.readerTheme;
}

function updateAccount() {
  const role = state.profile?.role || "guest";
  const name = state.profile?.display_name || state.user?.email || "Guest";
  els.accountLabel.textContent = `${name} - ${role}`;
  els.openAuthBtn.textContent = isGuest() ? "Login" : "Accounts";
  els.guestQuickBtn.classList.toggle("hidden", isGuest());
  els.logoutBtn.classList.toggle("hidden", isGuest());
}

function stopSpeech() {
  if ("speechSynthesis" in window && state.speaking) {
    window.speechSynthesis.cancel();
  }
  state.speaking = false;
  if (els.ttsBtn) els.ttsBtn.textContent = "Listen";
}

function setView(viewName) {
  const safeView = VALID_VIEWS.includes(viewName) ? viewName : "home";
  if (safeView !== "reader") stopSpeech();
  if (safeView === "admin" && !isAdmin()) {
    toast("Admin role required. Switch to Demo Admin or login.");
  }
  if (safeView === "author" && !canAuthor()) {
    toast("Author role required. Login or switch to Demo Author.");
  }
  els.views.forEach((view) => view.classList.toggle("active", view.id === `${safeView}View`));
  els.navLinks.forEach((link) => link.classList.toggle("active", link.dataset.view === safeView));
  const titles = {
    home: "SansBook Library",
    guest: "Guest Reading Lounge",
    library: "My Library",
    reader: "Universal Reader",
    author: "Author Studio & Repository",
    admin: "Admin Console",
    login: "Login & Account Portal",
    legal: "Legal & DMCA"
  };
  els.pageTitle.textContent = titles[safeView] || "SansBook";
  if (location.hash.replace("#", "") !== safeView) {
    location.hash = safeView;
  }
}

function approvedBooks() {
  return state.books.filter((book) => book.status === "approved");
}

function getBookReviews(bookId) {
  return state.reviews.filter((review) => review.book_id === bookId);
}

function getAverageRating(bookId) {
  const reviews = getBookReviews(bookId);
  if (!reviews.length) return { avg: 0, count: 0 };
  const sum = reviews.reduce((total, item) => total + Number(item.rating || 0), 0);
  return { avg: sum / reviews.length, count: reviews.length };
}

function filteredBooks() {
  const query = els.searchInput.value.trim().toLowerCase();
  const category = els.categoryFilter.value;
  const sort = els.sortFilter.value;

  const list = approvedBooks().filter((book) => {
    const inCategory = category === "all" || book.category === category;
    const tagStr = (book.tags || []).join(" ");
    const haystack = `${book.title} ${book.author} ${book.category} ${book.description} ${tagStr} ${book.doc_format || ""}`.toLowerCase();
    return inCategory && haystack.includes(query);
  });

  if (sort === "views") list.sort((a, b) => (b.views || 0) - (a.views || 0));
  else if (sort === "downloads") list.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
  else if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "rating") list.sort((a, b) => getAverageRating(b.id).avg - getAverageRating(a.id).avg);
  return list;
}

function isSaved(bookId) {
  return state.library.includes(bookId);
}

function getShelf(bookId) {
  if (!isSaved(bookId)) return "";
  return state.shelves[bookId] || "want";
}

function getProgressPct(book) {
  const prog = state.progress[book.id];
  if (!prog) return 0;
  const total = Math.max(1, book.chapters?.length || 1);
  if (typeof prog.percentage === "number" && prog.percentage > 0) return Math.min(100, prog.percentage);
  return Math.min(100, Math.round(((Number(prog.page || 0) + 1) / total) * 100));
}

function renderCategories() {
  const selected = els.categoryFilter.value || "all";
  const categories = [...new Set(approvedBooks().map((book) => book.category))].sort();
  els.categoryFilter.innerHTML = '<option value="all">All categories</option>';
  els.categoryChips.innerHTML = "";

  const allChip = document.createElement("button");
  allChip.type = "button";
  allChip.className = `chip${selected === "all" ? " active" : ""}`;
  allChip.textContent = "All";
  allChip.addEventListener("click", () => {
    els.categoryFilter.value = "all";
    renderBooks();
    renderCategories();
  });
  els.categoryChips.append(allChip);

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    els.categoryFilter.append(option);

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip${selected === category ? " active" : ""}`;
    chip.textContent = category;
    chip.addEventListener("click", () => {
      els.categoryFilter.value = category;
      renderBooks();
      renderCategories();
    });
    els.categoryChips.append(chip);
  });

  els.categoryFilter.value = categories.includes(selected) ? selected : "all";
}

function renderContinueReading() {
  const candidate = approvedBooks()
    .filter((book) => state.progress[book.id])
    .sort((a, b) => String(state.progress[b.id].updated_at || "").localeCompare(String(state.progress[a.id].updated_at || "")))[0];

  if (!candidate) {
    els.continueReadingBar.classList.add("hidden");
    return;
  }

  const prog = state.progress[candidate.id];
  const pct = getProgressPct(candidate);
  els.continueTitle.textContent = candidate.title;
  els.continueMeta.textContent = `Page ${Number(prog.page || 0) + 1} of ${candidate.chapters.length} • ${pct}% complete`;
  els.continueReadBtn.onclick = () => openReader(candidate.id);
  els.continueReadingBar.classList.remove("hidden");
}

function makeBookCard(book, index, mode = "browse") {
  const node = document.querySelector("#bookCardTemplate").content.firstElementChild.cloneNode(true);
  const pair = coverPairs[index % coverPairs.length];
  const cover = node.querySelector(".cover");
  cover.style.setProperty("--cover-a", pair[0]);
  cover.style.setProperty("--cover-b", pair[1]);
  const fmtBadge = book.doc_format && book.doc_format !== "text" ? ` [${book.doc_format.toUpperCase()}]` : "";
  node.querySelector(".cover-category").textContent = `${book.category}${fmtBadge}`;
  node.querySelector(".cover-title").textContent = book.title;
  node.querySelector(".book-category").textContent = `${book.category}${fmtBadge}`;
  node.querySelector("h3").textContent = book.title;
  node.querySelector(".book-author").textContent = `by ${book.author}`;
  node.querySelector(".book-description").textContent = book.description;

  const { avg, count } = getAverageRating(book.id);
  const ratingText = count ? ` ★ ${avg.toFixed(1)}` : "";
  const shelfNames = { want: "Want to Read", reading: "Reading", finished: "Finished" };
  const shelfBadge = mode === "library" ? ` • ${shelfNames[getShelf(book.id)] || "Saved"}` : "";
  node.querySelector(".status-line").textContent =
    `${pluralize(book.views || 0, "view")} • ${pluralize(book.downloads || 0, "download")}${ratingText}${shelfBadge}`;

  const progressBox = node.querySelector(".book-progress");
  const pct = getProgressPct(book);
  if (mode === "library" && pct > 0) {
    progressBox.classList.remove("hidden");
    progressBox.querySelector(".progress-fill").style.width = `${pct}%`;
  }

  const addBtn = node.querySelector(".add-btn");
  const readBtn = node.querySelector(".read-btn");
  const detailsBtn = node.querySelector(".details-btn");

  if (mode === "library") {
    addBtn.textContent = "Remove";
    addBtn.classList.add("secondary");
    addBtn.addEventListener("click", () => removeFromLibrary(book.id));
  } else {
    addBtn.textContent = isSaved(book.id) ? "Saved" : "Add";
    addBtn.disabled = isSaved(book.id);
    addBtn.addEventListener("click", () => addToLibrary(book.id));
  }

  readBtn.addEventListener("click", () => openReader(book.id));
  detailsBtn.addEventListener("click", () => openBookDetails(book.id, index));
  cover.addEventListener("click", () => openBookDetails(book.id, index));
  cover.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openBookDetails(book.id, index);
    }
  });

  return node;
}

function renderBooks() {
  const books = filteredBooks();
  els.bookGrid.innerHTML = "";
  books.forEach((book, index) => els.bookGrid.append(makeBookCard(book, index, "browse")));
  els.bookCount.textContent = pluralize(books.length, "book");
  els.heroRepoBadge.textContent = `${approvedBooks().length} approved titles ready`;
  els.emptyHome.classList.toggle("hidden", books.length > 0);
}

function renderGuestView() {
  const list = approvedBooks();
  els.guestGrid.innerHTML = "";
  list.forEach((book, index) => els.guestGrid.append(makeBookCard(book, index, "browse")));
  els.guestCatalogCount.textContent = pluralize(list.length, "book");
}

function renderLibrary() {
  const savedBooks = state.books.filter((book) => isSaved(book.id) && book.status === "approved");
  const shelfFiltered = state.currentShelf === "all"
    ? savedBooks
    : savedBooks.filter((book) => getShelf(book.id) === state.currentShelf);

  els.libraryGrid.innerHTML = "";
  shelfFiltered.forEach((book, index) => els.libraryGrid.append(makeBookCard(book, index, "library")));
  els.libraryCount.textContent = `${savedBooks.length} saved`;
  els.heroShelfCount.textContent = `${savedBooks.length} saved`;
  els.emptyLibrary.style.display = shelfFiltered.length ? "none" : "grid";

  const readingCount = savedBooks.filter((book) => getShelf(book.id) === "reading").length;
  const finishedCount = savedBooks.filter((book) => getShelf(book.id) === "finished").length;
  const annotationsCount = state.bookmarks.length + state.highlights.length + state.notes.length;

  els.libStatSaved.textContent = String(savedBooks.length);
  els.libStatReading.textContent = String(readingCount);
  els.libStatFinished.textContent = String(finishedCount);
  els.libStatNotes.textContent = String(annotationsCount);

  const goal = Math.max(1, Number(state.readingGoal || 5));
  const goalPct = Math.min(100, Math.round((finishedCount / goal) * 100));
  els.goalLabel.textContent = `Reading Goal: ${finishedCount} / ${pluralize(goal, "book")}`;
  els.goalBar.style.width = `${goalPct}%`;
}

function buildRepositoryTree(container, countEl, booksList, allowManage = false) {
  container.innerHTML = "";
  const grouped = new Map();

  booksList.forEach((book) => {
    const folder = book.folder_path || "repository/general";
    if (!grouped.has(folder)) grouped.set(folder, []);
    grouped.get(folder).push(book);
  });

  countEl.textContent = pluralize(grouped.size, "folder");
  if (!grouped.size) {
    container.innerHTML = '<div class="empty-inline">No files in this repository yet. Upload a book, PDF, PPTX, or EPUB above!</div>';
    return;
  }

  [...grouped.entries()].sort((a, b) => a[0].localeCompare(b[0])).forEach(([folderPath, items]) => {
    const folderEl = document.createElement("div");
    folderEl.className = "repo-folder";
    folderEl.innerHTML = `
      <div class="repo-folder-head">
        <span>📁 ${escapeHtml(folderPath)}/</span>
        <span>${pluralize(items.length, "file")}</span>
      </div>
      <div class="repo-file-list"></div>
    `;
    const listEl = folderEl.querySelector(".repo-file-list");

    items.forEach((book) => {
      const row = document.createElement("div");
      row.className = "repo-file-row";
      const statusBadgeClass = book.status === "approved" ? "badge-approved" : book.status === "rejected" ? "badge-rejected" : "badge-pending";
      row.innerHTML = `
        <div class="repo-file-meta">
          <strong>${escapeHtml(book.title)} <span class="badge ${statusBadgeClass}">${escapeHtml(book.status)}</span></strong>
          <small>${escapeHtml(book.file_name || `${window.SansBookParser.slugify(book.title)}.txt`)} • ${(book.doc_format || "text").toUpperCase()} • ${escapeHtml(book.category)}</small>
        </div>
        <div class="button-row">
          <button class="compact" type="button" data-act="read">Read Here</button>
          <button class="secondary compact" type="button" data-act="download">Download</button>
          ${allowManage ? '<button class="secondary compact" type="button" data-act="move">Move Folder</button>' : ""}
          ${allowManage ? '<button class="secondary compact" type="button" data-act="edit">Edit</button>' : ""}
          ${allowManage ? '<button class="danger compact" type="button" data-act="delete">Delete</button>' : ""}
        </div>
      `;
      row.querySelector('[data-act="read"]').addEventListener("click", () => openReader(book.id));
      row.querySelector('[data-act="download"]').addEventListener("click", () => downloadBook(book.id));
      row.querySelector('[data-act="move"]')?.addEventListener("click", () => moveBookFolder(book.id));
      row.querySelector('[data-act="edit"]')?.addEventListener("click", () => editBook(book.id));
      row.querySelector('[data-act="delete"]')?.addEventListener("click", () => deleteBook(book.id));
      listEl.append(row);
    });

    container.append(folderEl);
  });
}

function renderAuthor() {
  const allowed = canAuthor();
  els.authorGate.classList.toggle("hidden", allowed);
  els.authorContent.classList.toggle("hidden", !allowed);
  if (!allowed) return;

  const authorSlug = window.SansBookParser.slugify(state.profile?.display_name || currentUserId());
  els.authorRepoRootLabel.textContent = `repository/authors/${authorSlug}/`;
  if (!els.bookForm.dataset.editId && !els.bookAuthor.value.trim()) {
    els.bookAuthor.value = state.profile?.display_name || "";
  }

  const owned = state.books.filter((book) => book.owner_id === currentUserId());
  els.authorBooks.innerHTML = "";
  els.authorBookCount.textContent = String(owned.length);
  if (!owned.length) {
    els.authorBooks.innerHTML = '<div class="empty-inline">No uploaded files yet. Upload one on the left!</div>';
  }
  owned.forEach((book) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book.title)}</strong>
      <span>${escapeHtml(book.status)} • ${(book.doc_format || "text").toUpperCase()} • 📁 ${escapeHtml(book.folder_path)}</span>
      <div class="button-row">
        <button class="compact" type="button" data-action="read">Read</button>
        <button class="secondary compact" type="button" data-action="edit">Edit</button>
        <button class="danger compact" type="button" data-action="delete">Delete</button>
      </div>
    `;
    item.querySelector('[data-action="read"]').addEventListener("click", () => openReader(book.id));
    item.querySelector('[data-action="edit"]').addEventListener("click", () => editBook(book.id));
    item.querySelector('[data-action="delete"]').addEventListener("click", () => deleteBook(book.id));
    els.authorBooks.append(item);
  });

  buildRepositoryTree(els.authorRepoTree, els.authorFolderCount, owned, true);
}

function renderAdmin() {
  const admin = isAdmin();
  els.adminGate.classList.toggle("hidden", admin);
  els.adminContent.classList.toggle("hidden", !admin);
  if (!admin) return;

  const pending = state.books.filter((book) => book.status === "pending");
  els.pendingBooks.innerHTML = "";
  els.pendingCount.textContent = `${pending.length} pending`;
  if (!pending.length) {
    els.pendingBooks.innerHTML = '<div class="empty-inline">No pending books.</div>';
  }
  pending.forEach((book) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book.title)}</strong>
      <span>${escapeHtml(book.author)} • ${escapeHtml(book.category)} • ${(book.doc_format || "text").toUpperCase()} • 📁 ${escapeHtml(book.folder_path)}</span>
      <div class="button-row">
        <button class="secondary compact" type="button" data-action="preview">Preview in Reader</button>
        <button class="compact" type="button" data-action="approve">Approve</button>
        <button class="danger compact" type="button" data-action="reject">Reject</button>
      </div>
    `;
    item.querySelector('[data-action="preview"]').addEventListener("click", () => openReader(book.id));
    item.querySelector('[data-action="approve"]').addEventListener("click", () => updateBookStatus(book.id, "approved"));
    item.querySelector('[data-action="reject"]').addEventListener("click", () => updateBookStatus(book.id, "rejected"));
    els.pendingBooks.append(item);
  });

  const openReports = state.reports.filter((item) => (item.status || "open") === "open");
  els.openReportCount.textContent = `${openReports.length} open`;
  els.adminReportList.innerHTML = "";
  if (!openReports.length) {
    els.adminReportList.innerHTML = '<div class="empty-inline">No open copyright reports.</div>';
  }
  openReports.forEach((report) => {
    const book = state.books.find((item) => item.id === report.book_id);
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book?.title || "Unknown book")} (${escapeHtml(book?.status || "removed")})</strong>
      <span>${escapeHtml(report.email || report.reporter_email)} — ${escapeHtml(report.reason)}</span>
      <div class="button-row">
        <button class="danger compact" type="button" data-action="takedown">Takedown Book</button>
        <button class="secondary compact" type="button" data-action="dismiss">Dismiss</button>
      </div>
    `;
    item.querySelector('[data-action="takedown"]').addEventListener("click", () => resolveReport(report.id, true));
    item.querySelector('[data-action="dismiss"]').addEventListener("click", () => resolveReport(report.id, false));
    els.adminReportList.append(item);
  });

  // Registered Accounts & Roles
  const usersMap = getLocalUsersMap();
  const userEntries = Object.values(usersMap);
  els.adminUserCount.textContent = pluralize(userEntries.length, "user");
  els.adminUserList.innerHTML = "";
  userEntries.forEach(({ user, profile }) => {
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `
      <strong>${escapeHtml(profile.display_name || user.email)}</strong>
      <span>${escapeHtml(user.email)} • Current role: <b>${escapeHtml(profile.role)}</b></span>
      <div class="button-row">
        <select aria-label="Change role">
          <option value="guest" ${profile.role === "guest" ? "selected" : ""}>guest</option>
          <option value="reader" ${profile.role === "reader" ? "selected" : ""}>reader</option>
          <option value="author" ${profile.role === "author" ? "selected" : ""}>author</option>
          <option value="admin" ${profile.role === "admin" ? "selected" : ""}>admin</option>
        </select>
      </div>
    `;
    row.querySelector("select").addEventListener("change", (event) => {
      const nextRole = event.target.value;
      profile.role = nextRole;
      usersMap[user.id] = { user, profile };
      localStorage.setItem("sansbook.localUsers", JSON.stringify(usersMap));
      if (currentUserId() === user.id) {
        state.profile.role = nextRole;
        localStorage.setItem("sansbook.localProfile", JSON.stringify(state.profile));
      }
      renderAll();
      toast(`Updated ${profile.display_name} to ${nextRole}`);
    });
    els.adminUserList.append(row);
  });

  // All Repositories Browser
  buildRepositoryTree(els.adminRepoTree, els.adminRepoCount, state.books, true);

  els.adminCatalogCount.textContent = pluralize(state.books.length, "book");
  els.adminAllBooks.innerHTML = "";
  state.books.forEach((book) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book.title)}</strong>
      <span>${escapeHtml(book.author)} • ${escapeHtml(book.status)} • ${(book.doc_format || "text").toUpperCase()} • ${pluralize(book.views || 0, "view")}</span>
      <div class="button-row">
        <button class="secondary compact" type="button" data-action="read">Read</button>
        ${book.status !== "approved" ? '<button class="compact" type="button" data-action="approve">Approve</button>' : ""}
        ${book.status !== "rejected" ? '<button class="secondary compact" type="button" data-action="reject">Reject</button>' : ""}
        <button class="danger compact" type="button" data-action="delete">Delete</button>
      </div>
    `;
    item.querySelector('[data-action="read"]').addEventListener("click", () => openReader(book.id));
    item.querySelector('[data-action="approve"]')?.addEventListener("click", () => updateBookStatus(book.id, "approved"));
    item.querySelector('[data-action="reject"]')?.addEventListener("click", () => updateBookStatus(book.id, "rejected"));
    item.querySelector('[data-action="delete"]')?.addEventListener("click", () => deleteBook(book.id));
    els.adminAllBooks.append(item);
  });
}

function renderLegal() {
  const prevSelection = els.reportBook.value;
  els.reportBook.innerHTML = "";
  state.books.forEach((book) => {
    const option = document.createElement("option");
    option.value = book.id;
    option.textContent = `${book.title} (${book.status})`;
    els.reportBook.append(option);
  });
  if (prevSelection && state.books.some((book) => book.id === prevSelection)) {
    els.reportBook.value = prevSelection;
  }

  els.reportList.innerHTML = "";
  if (!state.reports.length) {
    els.reportList.innerHTML = '<div class="empty-inline">No reports yet.</div>';
    return;
  }
  state.reports.forEach((report) => {
    const book = state.books.find((item) => item.id === report.book_id);
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book?.title || "Unknown book")} • ${escapeHtml(report.status || "open")}</strong>
      <span>${escapeHtml(report.email || report.reporter_email)} - ${escapeHtml(report.reason)}</span>
    `;
    els.reportList.append(item);
  });
}

function renderStats() {
  const openReports = state.reports.filter((item) => (item.status || "open") === "open").length;
  els.statBooks.textContent = String(state.books.length);
  els.statSaved.textContent = String(state.library.length);
  els.statReports.textContent = String(openReports);
}

function renderAll() {
  updateAccount();
  renderCategories();
  renderContinueReading();
  renderBooks();
  renderGuestView();
  renderLibrary();
  renderAuthor();
  renderAdmin();
  renderLegal();
  renderStats();
}

async function addToLibrary(bookId, shelf = "want") {
  if (!isSaved(bookId)) state.library.push(bookId);
  state.shelves[bookId] = shelf;
  if (supabaseClient && state.user && state.user.id !== "guest") {
    await supabaseClient.from("library_items").upsert({ user_id: state.user.id, book_id: bookId, shelf }, { onConflict: "user_id,book_id" });
  }
  saveLocalData();
  renderAll();
  if (state.currentBookId === bookId) updateReaderHeaderButtons();
  toast("Added to your library");
}

async function setBookShelf(bookId, shelf) {
  if (!shelf) {
    await removeFromLibrary(bookId);
    return;
  }
  await addToLibrary(bookId, shelf);
}

async function removeFromLibrary(bookId) {
  state.library = state.library.filter((id) => id !== bookId);
  delete state.shelves[bookId];
  if (supabaseClient && state.user && state.user.id !== "guest") {
    await supabaseClient.from("library_items").delete().eq("user_id", state.user.id).eq("book_id", bookId);
  }
  saveLocalData();
  renderAll();
  if (state.currentBookId === bookId) updateReaderHeaderButtons();
  toast("Removed from library");
}

async function updateBookStatus(bookId, status) {
  if (!isAdmin()) return toast("Admin role required");
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  book.status = status;
  if (supabaseClient) {
    await supabaseClient.from("books").update({ status }).eq("id", bookId);
    await loadRemoteData();
  } else {
    saveLocalData();
  }
  renderAll();
  toast(`Book ${status}`);
}

async function moveBookFolder(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  const next = prompt("Enter target repository folder path:", book.folder_path || "repository/authors/general");
  if (!next || !next.trim()) return;
  book.folder_path = next.trim().replace(/^\/+|\/+$/g, "");
  saveLocalData();
  renderAll();
  toast("Moved to folder");
}

async function deleteBook(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  if (!isAdmin() && book.owner_id !== currentUserId()) {
    return toast("Not authorized to delete this book");
  }
  state.books = state.books.filter((item) => item.id !== bookId);
  state.library = state.library.filter((id) => id !== bookId);
  delete state.shelves[bookId];
  if (state.currentBookId === bookId) state.currentBookId = null;
  await window.SansBookStorage.deleteFileBlob(bookId, book.file_url);
  if (supabaseClient) {
    await supabaseClient.from("books").delete().eq("id", bookId);
    await loadRemoteData();
  } else {
    saveLocalData();
  }
  renderAll();
  toast("Book deleted");
}

async function resolveReport(reportId, takedownBook) {
  if (!isAdmin()) return toast("Admin role required");
  const report = state.reports.find((item) => item.id === reportId);
  if (!report) return;
  report.status = takedownBook ? "takedown" : "dismissed";

  if (takedownBook && report.book_id) {
    const book = state.books.find((item) => item.id === report.book_id);
    if (book) book.status = "rejected";
    if (supabaseClient) {
      await supabaseClient.from("books").update({ status: "rejected" }).eq("id", report.book_id);
    }
  }
  if (supabaseClient) {
    await supabaseClient.from("reports").update({ status: report.status }).eq("id", reportId);
    await loadRemoteData();
  } else {
    saveLocalData();
  }
  renderAll();
  toast(takedownBook ? "Book taken down and report closed" : "Report dismissed");
}

function resetBookForm() {
  els.bookForm.reset();
  delete els.bookForm.dataset.editId;
  state.pendingUploadAnalysis = null;
  state.pendingUploadFile = null;
  els.autoDetectBox.classList.add("hidden");
  els.bookFormHeading.textContent = "Smart Author Upload";
  els.bookSubmitBtn.textContent = "Upload & Route to Folder";
  els.cancelEditBtn.classList.add("hidden");
}

function editBook(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  els.bookTitle.value = book.title;
  els.bookAuthor.value = book.author;
  els.bookCategory.value = book.category;
  els.bookFolder.value = book.folder_path || "";
  els.bookLicense.value = book.license || "Original Work (Owned)";
  els.bookTags.value = (book.tags || []).join(", ");
  els.bookLanguage.value = book.language || "";
  els.bookDescription.value = book.description;
  els.bookContentText.value = (book.chapters || []).map((ch) => ch.text).join("\n---\n");
  els.rightsCheck.checked = true;
  els.bookForm.dataset.editId = bookId;
  els.bookFormHeading.textContent = "Edit Book / File";
  els.bookSubmitBtn.textContent = "Save Changes";
  els.cancelEditBtn.classList.remove("hidden");
  setView("author");
  els.bookForm.scrollIntoView({ behavior: "smooth", block: "start" });
  toast("Editing item. Update fields and save.");
}

function buildHighlightedHtml(rawText, pageHighlights) {
  let html = escapeHtml(rawText);
  const snippets = [...new Set(pageHighlights.map((h) => h.text).filter(Boolean))]
    .sort((a, b) => b.length - a.length);

  snippets.forEach((snippet) => {
    const escapedSnippet = escapeHtml(snippet);
    if (escapedSnippet && html.includes(escapedSnippet)) {
      html = html.split(escapedSnippet).join(`<mark class="inline-highlight">${escapedSnippet}</mark>`);
    }
  });
  return html;
}

function updateReaderHeaderButtons() {
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (!book) return;
  const saved = isSaved(book.id);
  els.readerSaveBtn.textContent = saved ? "Saved" : "Add to Library";
}

function renderSlideCard(chapter, pageHighlights) {
  const slide = chapter.slide;
  const card = document.createElement("div");
  card.className = "slide-card";

  const bulletsHtml = (slide.bullets || []).length
    ? `<ul class="slide-bullets">${slide.bullets.map((b) => `<li>${buildHighlightedHtml(b, pageHighlights)}</li>`).join("")}</ul>`
    : "";

  const imagesHtml = (slide.images || []).length
    ? `<div class="slide-media">${slide.images.map((src) => `<img src="${src}" alt="Slide visual" />`).join("")}</div>`
    : "";

  const notesHtml = slide.notes
    ? `<div class="slide-notes"><strong>Speaker Notes:</strong> ${escapeHtml(slide.notes)}</div>`
    : "";

  card.innerHTML = `
    <div class="slide-header">
      <span class="badge badge-info">Slide ${slide.number || 1}</span>
      <small>Built-in Presentation Viewer</small>
    </div>
    <h2 class="slide-title">${buildHighlightedHtml(slide.title || chapter.title, pageHighlights)}</h2>
    ${bulletsHtml}
    ${imagesHtml}
    ${notesHtml}
  `;
  return card;
}

async function renderReaderBook(book) {
  stopSpeech();
  if (state.activeBlobUrl) {
    URL.revokeObjectURL(state.activeBlobUrl);
    state.activeBlobUrl = null;
  }

  const chapters = normalizeChapters(book);
  state.currentPage = Math.max(0, Math.min(state.currentPage, chapters.length - 1));
  const chapter = chapters[state.currentPage];
  const pct = Math.round(((state.currentPage + 1) / chapters.length) * 100);

  const remainingWords = chapters
    .slice(state.currentPage)
    .reduce((sum, ch) => sum + String(ch.text || "").trim().split(/\s+/).filter(Boolean).length, 0);
  const minsLeft = Math.max(1, Math.ceil(remainingWords / 200));

  const formatLabel = (book.doc_format || "text").toUpperCase();
  els.readerFormatBadge.textContent = `Universal Reader • ${formatLabel} • 📁 ${book.folder_path || "library"}`;
  els.readerTitle.textContent = book.title;
  els.readerMeta.textContent = `${book.author} • ${book.category} • Page ${state.currentPage + 1} of ${chapters.length} (${pct}%) • ~${minsLeft} min left`;
  els.readerProgressBar.style.width = `${pct}%`;
  els.readerPane.innerHTML = "";
  els.chapterList.innerHTML = "";
  updateReaderHeaderButtons();

  chapters.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = index === state.currentPage ? "secondary chapter-btn active-chip" : "secondary chapter-btn";
    button.type = "button";
    button.textContent = item.title || `Chapter ${index + 1}`;
    button.addEventListener("click", () => {
      state.currentPage = index;
      renderReaderBook(book);
      saveProgress();
    });
    els.chapterList.append(button);
  });

  const isPdf = book.doc_format === "pdf" || book.file_type === "application/pdf";
  if (isPdf) {
    let pdfSrc = book.file_url || book.file_data || null;
    if (!pdfSrc) {
      const blobUrl = await window.SansBookStorage.getFileObjectUrl(book.id);
      if (blobUrl) {
        state.activeBlobUrl = blobUrl;
        pdfSrc = blobUrl;
      }
    }
    if (pdfSrc) {
      const iframe = document.createElement("iframe");
      iframe.src = `${pdfSrc}#page=${state.currentPage + 1}`;
      iframe.title = book.title;
      els.readerPane.append(iframe);
    } else {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML = `<h3>PDF file unavailable</h3><p>Re-upload the PDF file in Author Studio to preview it inline.</p>`;
      els.readerPane.append(empty);
    }
  } else {
    const pageHighlights = state.highlights.filter(
      (item) => item.book_id === book.id && Number(item.page || 0) === state.currentPage
    );
    if (chapter.slide) {
      els.readerPane.append(renderSlideCard(chapter, pageHighlights));
    } else {
      const article = document.createElement("article");
      article.className = "book-text";
      article.innerHTML = buildHighlightedHtml(chapter.text || "", pageHighlights);
      els.readerPane.append(article);
    }
  }

  renderReaderSide();
  renderReaderSearch(book);
}

function renderReaderSearch(book) {
  const query = els.readerSearchInput.value.trim().toLowerCase();
  els.readerSearchResults.innerHTML = "";
  if (!query || !book) return;

  const chapters = normalizeChapters(book);
  const matches = [];
  chapters.forEach((ch, idx) => {
    const text = String(ch.text || "");
    const pos = text.toLowerCase().indexOf(query);
    if (pos !== -1) {
      const start = Math.max(0, pos - 24);
      const snippet = text.slice(start, pos + query.length + 40).replace(/\s+/g, " ");
      matches.push({ idx, snippet });
    }
  });

  if (!matches.length) {
    els.readerSearchResults.innerHTML = '<div class="empty-inline">No matches in this document.</div>';
    return;
  }

  matches.forEach((match) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary chapter-btn";
    btn.textContent = `P.${match.idx + 1}: ...${match.snippet}...`;
    btn.addEventListener("click", () => {
      state.currentPage = match.idx;
      renderReaderBook(book);
      saveProgress();
    });
    els.readerSearchResults.append(btn);
  });
}

async function openReader(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  if (els.bookDetailDialog.open) els.bookDetailDialog.close();
  state.currentBookId = bookId;
  state.currentPage = Number(state.progress[bookId]?.page || 0);
  book.views = Number(book.views || 0) + 1;

  if (isSaved(bookId) && getShelf(bookId) === "want") {
    state.shelves[bookId] = "reading";
  }

  if (supabaseClient) {
    await supabaseClient.from("books").update({ views: book.views }).eq("id", bookId);
  }
  await saveProgress(false);
  saveLocalData();
  renderAll();
  await renderReaderBook(book);
  setView("reader");
}

function createSideEntry({ label, highlight = false, onJump, onDelete }) {
  const row = document.createElement("div");
  row.className = `mini-item${highlight ? " highlight" : ""}`;
  const inner = document.createElement("div");
  inner.className = "mini-row";

  const jumpBtn = document.createElement("button");
  jumpBtn.type = "button";
  jumpBtn.className = "mini-link";
  jumpBtn.textContent = label;
  jumpBtn.addEventListener("click", onJump);

  const delBtn = document.createElement("button");
  delBtn.type = "button";
  delBtn.className = "mini-del";
  delBtn.setAttribute("aria-label", "Delete");
  delBtn.textContent = "×";
  delBtn.addEventListener("click", onDelete);

  inner.append(jumpBtn, delBtn);
  row.append(inner);
  return row;
}

function renderReaderSide() {
  const bookId = state.currentBookId;
  const book = state.books.find((item) => item.id === bookId);
  els.bookmarkList.innerHTML = "";
  els.highlightList.innerHTML = "";
  els.noteList.innerHTML = "";

  const bookBookmarks = state.bookmarks.filter((item) => item.book_id === bookId);
  if (!bookBookmarks.length) {
    els.bookmarkList.innerHTML = '<div class="empty-inline">No bookmarks yet.</div>';
  }
  bookBookmarks.forEach((item) => {
    const pageIdx = Number(item.page || 0);
    els.bookmarkList.append(
      createSideEntry({
        label: `Page ${pageIdx + 1}`,
        onJump: () => {
          if (!book) return;
          state.currentPage = pageIdx;
          renderReaderBook(book);
          saveProgress();
        },
        onDelete: () => deleteBookmark(item.id)
      })
    );
  });

  const bookHighlights = state.highlights.filter((item) => item.book_id === bookId);
  if (!bookHighlights.length) {
    els.highlightList.innerHTML = '<div class="empty-inline">Select text and click Highlight.</div>';
  }
  bookHighlights.forEach((item) => {
    const pageIdx = Number(item.page || 0);
    els.highlightList.append(
      createSideEntry({
        label: `P.${pageIdx + 1}: "${item.text}"`,
        highlight: true,
        onJump: () => {
          if (!book) return;
          state.currentPage = pageIdx;
          renderReaderBook(book);
          saveProgress();
        },
        onDelete: () => deleteHighlight(item.id)
      })
    );
  });

  const bookNotes = state.notes.filter((item) => item.book_id === bookId);
  if (!bookNotes.length) {
    els.noteList.innerHTML = '<div class="empty-inline">No notes yet.</div>';
  }
  bookNotes.forEach((item) => {
    const pageIdx = Number(item.page || 0);
    els.noteList.append(
      createSideEntry({
        label: `P.${pageIdx + 1}: ${item.note}`,
        onJump: () => {
          if (!book) return;
          state.currentPage = pageIdx;
          renderReaderBook(book);
          saveProgress();
        },
        onDelete: () => deleteNote(item.id)
      })
    );
  });
}

async function saveProgress(persistLocal = true) {
  if (!state.currentBookId) return;
  const book = state.books.find((item) => item.id === state.currentBookId);
  const total = Math.max(1, book?.chapters?.length || 1);
  const pct = Math.round(((state.currentPage + 1) / total) * 100);
  const payload = {
    user_id: currentUserId(),
    book_id: state.currentBookId,
    page: state.currentPage,
    percentage: pct,
    updated_at: new Date().toISOString()
  };
  state.progress[state.currentBookId] = payload;

  if (isSaved(state.currentBookId) && pct >= 100 && getShelf(state.currentBookId) !== "finished") {
    state.shelves[state.currentBookId] = "finished";
  }

  if (supabaseClient && state.user && state.user.id !== "guest") {
    await supabaseClient.from("reading_progress").upsert(payload, { onConflict: "user_id,book_id" });
  }
  if (persistLocal) {
    saveLocalData();
    renderContinueReading();
    renderLibrary();
  }
}

async function addBookmark() {
  if (!state.currentBookId) return toast("Open a book first");
  const existing = state.bookmarks.find(
    (item) => item.book_id === state.currentBookId && Number(item.page || 0) === state.currentPage
  );
  if (existing) {
    await deleteBookmark(existing.id);
    toast("Bookmark removed");
    return;
  }
  const payload = {
    id: crypto.randomUUID(),
    user_id: currentUserId(),
    book_id: state.currentBookId,
    page: state.currentPage,
    created_at: new Date().toISOString()
  };
  state.bookmarks.push(payload);
  if (supabaseClient && state.user && state.user.id !== "guest") await supabaseClient.from("bookmarks").insert(payload);
  saveLocalData();
  renderReaderSide();
  renderLibrary();
  toast("Bookmark saved");
}

async function deleteBookmark(id) {
  state.bookmarks = state.bookmarks.filter((item) => item.id !== id);
  if (supabaseClient && state.user && state.user.id !== "guest") await supabaseClient.from("bookmarks").delete().eq("id", id);
  saveLocalData();
  renderReaderSide();
  renderLibrary();
}

async function addHighlight() {
  if (!state.currentBookId) return toast("Open a book first");
  const selected = String(window.getSelection()).trim();
  if (!selected) return toast("Select text first");
  const snippet = selected.slice(0, 300);
  const duplicate = state.highlights.some(
    (item) => item.book_id === state.currentBookId && Number(item.page || 0) === state.currentPage && item.text === snippet
  );
  if (duplicate) return toast("Passage already highlighted");

  const payload = {
    id: crypto.randomUUID(),
    user_id: currentUserId(),
    book_id: state.currentBookId,
    page: state.currentPage,
    text: snippet,
    created_at: new Date().toISOString()
  };
  state.highlights.push(payload);
  if (supabaseClient && state.user && state.user.id !== "guest") await supabaseClient.from("highlights").insert(payload);
  saveLocalData();
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (book) await renderReaderBook(book);
  renderLibrary();
  toast("Highlight saved");
}

async function deleteHighlight(id) {
  state.highlights = state.highlights.filter((item) => item.id !== id);
  if (supabaseClient && state.user && state.user.id !== "guest") await supabaseClient.from("highlights").delete().eq("id", id);
  saveLocalData();
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (book) await renderReaderBook(book);
  renderLibrary();
}

async function addNote(event) {
  event.preventDefault();
  if (!state.currentBookId || !els.noteText.value.trim()) return;
  const payload = {
    id: crypto.randomUUID(),
    user_id: currentUserId(),
    book_id: state.currentBookId,
    page: state.currentPage,
    note: els.noteText.value.trim(),
    created_at: new Date().toISOString()
  };
  state.notes.push(payload);
  if (supabaseClient && state.user && state.user.id !== "guest") await supabaseClient.from("notes").insert(payload);
  saveLocalData();
  els.noteText.value = "";
  renderReaderSide();
  renderLibrary();
  toast("Note saved");
}

async function deleteNote(id) {
  state.notes = state.notes.filter((item) => item.id !== id);
  if (supabaseClient && state.user && state.user.id !== "guest") await supabaseClient.from("notes").delete().eq("id", id);
  saveLocalData();
  renderReaderSide();
  renderLibrary();
}

function toggleSpeech() {
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (!book) return toast("Open a book first");
  if (!("speechSynthesis" in window)) return toast("Text-to-Speech is not supported in this browser");

  if (state.speaking) {
    stopSpeech();
    return;
  }

  const chapters = normalizeChapters(book);
  const text = chapters[state.currentPage]?.text || "";
  if (!text.trim()) return toast("No readable text on this page");

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1;
  utterance.onend = () => {
    state.speaking = false;
    els.ttsBtn.textContent = "Listen";
  };
  utterance.onerror = () => {
    state.speaking = false;
    els.ttsBtn.textContent = "Listen";
  };
  state.speaking = true;
  els.ttsBtn.textContent = "Stop Audio";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

async function downloadBook(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  book.downloads = Number(book.downloads || 0) + 1;
  if (supabaseClient) {
    await supabaseClient.from("books").update({ downloads: book.downloads }).eq("id", bookId);
  }
  saveLocalData();

  const blobUrl = await window.SansBookStorage.getFileObjectUrl(book.id);
  const directUrl = book.file_url || book.file_data || blobUrl;

  if (directUrl) {
    const a = document.createElement("a");
    a.href = directUrl;
    a.download = book.file_name || `${book.title}.${book.doc_format || "pdf"}`;
    a.target = "_blank";
    a.click();
    if (blobUrl) setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  } else {
    const content = [
      book.title,
      `by ${book.author}`,
      `Category: ${book.category}`,
      `Folder: ${book.folder_path}`,
      "",
      ...normalizeChapters(book).map((ch, idx) => `=== ${ch.title || `Chapter ${idx + 1}`} ===\n\n${ch.text}\n`)
    ].join("\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${window.SansBookParser.slugify(book.title)}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  renderAll();
  if (state.detailBookId === bookId && els.bookDetailDialog.open) {
    openBookDetails(bookId);
  }
  toast("Download started");
}

function openBookDetails(bookId, colorIndex = 0) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  state.detailBookId = bookId;

  const pair = coverPairs[colorIndex % coverPairs.length];
  els.detailCover.style.setProperty("--cover-a", pair[0]);
  els.detailCover.style.setProperty("--cover-b", pair[1]);
  els.detailCoverCat.textContent = book.category;
  els.detailCoverTitle.textContent = book.title;
  els.detailCategory.textContent = `${book.category}${book.language ? ` • ${book.language}` : ""} • ${book.license || ""}`;
  els.detailTitle.textContent = book.title;
  els.detailAuthor.textContent = `by ${book.author}`;
  els.detailDescription.textContent = book.description;

  els.detailTags.innerHTML = "";
  (book.tags || []).forEach((tag) => {
    const pill = document.createElement("span");
    pill.className = "tag-pill";
    pill.textContent = `#${tag}`;
    els.detailTags.append(pill);
  });

  const chapters = normalizeChapters(book);
  els.detailStats.textContent = `${pluralize(chapters.length, book.doc_format === "pptx" ? "slide" : "chapter")} • ${pluralize(book.views || 0, "view")} • ${pluralize(book.downloads || 0, "download")}`;
  els.detailFolderPath.textContent = `📁 ${book.folder_path || "repository"}/${book.file_name || ""}`;
  els.detailShelfSelect.value = getShelf(book.id);

  renderBookReviews(bookId);
  if (!els.bookDetailDialog.open) els.bookDetailDialog.showModal();
}

function renderBookReviews(bookId) {
  const reviews = getBookReviews(bookId);
  const { avg, count } = getAverageRating(bookId);
  els.detailRatingSummary.textContent = count ? `★ ${avg.toFixed(1)} (${pluralize(count, "review")})` : "No ratings yet";

  els.detailReviewList.innerHTML = "";
  if (!reviews.length) {
    els.detailReviewList.innerHTML = '<div class="empty-inline">Be the first to review this book.</div>';
    return;
  }
  reviews.forEach((review) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${"★".repeat(Number(review.rating || 5))} — ${escapeHtml(review.reviewer_name || "Reader")}</strong>
      <span>${escapeHtml(review.comment || "Rated without comment.")}</span>
    `;
    els.detailReviewList.append(item);
  });
}

async function submitReview(event) {
  event.preventDefault();
  if (!state.detailBookId) return;
  const rating = Number(els.reviewRating.value || 5);
  const comment = els.reviewText.value.trim();

  const existingIndex = state.reviews.findIndex(
    (item) => item.book_id === state.detailBookId && item.user_id === currentUserId()
  );
  const payload = {
    id: existingIndex >= 0 ? state.reviews[existingIndex].id : crypto.randomUUID(),
    book_id: state.detailBookId,
    user_id: currentUserId(),
    reviewer_name: state.profile?.display_name || state.user?.email || "Guest",
    rating,
    comment,
    created_at: new Date().toISOString()
  };

  if (existingIndex >= 0) state.reviews[existingIndex] = payload;
  else state.reviews.unshift(payload);

  if (supabaseClient && state.user && state.user.id !== "guest") {
    await supabaseClient.from("reviews").upsert(payload, { onConflict: "book_id,user_id" });
  }
  saveLocalData();
  els.reviewText.value = "";
  renderBookReviews(state.detailBookId);
  renderAll();
  toast("Review saved");
}

async function analyzeSelectedFile(file) {
  if (!file) return;
  try {
    const authorName = els.bookAuthor.value.trim() || state.profile?.display_name || currentUserId();
    const analysis = await window.SansBookParser.detectAndParseFile(file, authorName);
    state.pendingUploadAnalysis = analysis;
    state.pendingUploadFile = file;

    if (!els.bookTitle.value.trim()) els.bookTitle.value = analysis.suggestedTitle;
    if (!els.bookAuthor.value.trim()) els.bookAuthor.value = analysis.suggestedAuthor || state.profile?.display_name || "";
    els.bookCategory.value = analysis.category;
    els.bookFolder.value = analysis.folderPath;
    if (!els.bookDescription.value.trim()) {
      els.bookDescription.value = `${analysis.kindLabel} (${analysis.fileName}) uploaded to ${analysis.category}.`;
    }
    if (analysis.chapters?.length && analysis.docFormat !== "pdf") {
      els.bookContentText.value = analysis.chapters.map((c) => c.text).join("\n---\n");
    }

    els.autoDetectSummary.textContent = analysis.previewSummary;
    els.autoDetectBox.classList.remove("hidden");
    toast(`Detected ${analysis.kindLabel} -> ${analysis.category}`);
  } catch (err) {
    toast(`Could not parse file: ${err.message}`);
  }
}

async function uploadFileToStorage(file, bookId, folderPath = "") {
  if (!supabaseClient || !file) return null;
  const cleanFolder = (folderPath || currentUserId()).replace(/^\/+|\/+$/g, "");
  const path = `${cleanFolder}/${bookId}-${file.name}`.replace(/\s+/g, "-");
  const { error } = await supabaseClient.storage.from(config.storageBucket || "ebooks").upload(path, file, { upsert: true });
  if (error) throw error;
  const { data } = supabaseClient.storage.from(config.storageBucket || "ebooks").getPublicUrl(path);
  return data.publicUrl;
}

async function handleBookSubmit(event) {
  event.preventDefault();
  if (!canAuthor()) return toast("Login as author first");
  if (!els.rightsCheck.checked) return toast("Confirm publishing rights first");

  const editId = els.bookForm.dataset.editId;
  const existing = editId ? state.books.find((book) => book.id === editId) : null;
  const file = els.bookFile.files[0] || state.pendingUploadFile;
  const bookId = editId || crypto.randomUUID();

  let fileData = existing?.file_data || null;
  let fileUrl = existing?.file_url || null;
  let chapters = existing?.chapters || null;
  let fileType = existing?.file_type || "";
  let fileName = existing?.file_name || "";
  let docFormat = existing?.doc_format || "text";

  let analysis = state.pendingUploadAnalysis;
  const authorVal = els.bookAuthor.value.trim() || state.profile?.display_name || "Author";
  const categoryVal = els.bookCategory.value.trim() || "General Library";

  if (file && !analysis) {
    analysis = await window.SansBookParser.detectAndParseFile(file, authorVal);
  }

  const authorSlug = window.SansBookParser.slugify(state.profile?.display_name || authorVal || currentUserId());
  const secSlug = window.SansBookParser.slugify(categoryVal);
  let folderPath = els.bookFolder.value.trim() || analysis?.folderPath || `repository/authors/${authorSlug}/${secSlug}/files`;
  folderPath = folderPath.replace(/^\/+|\/+$/g, "");

  if (file) {
    fileType = file.type || analysis?.mimeType || "";
    fileName = file.name || "";
    docFormat = analysis?.docFormat || "text";
    chapters = analysis?.chapters || chapters;

    if (supabaseClient) {
      fileUrl = await uploadFileToStorage(file, bookId, folderPath);
    } else {
      const diskUrl = await window.SansBookStorage.saveFileBlob(bookId, file, folderPath);
      if (diskUrl) fileUrl = diskUrl;
    }
  } else if (els.bookContentText.value.trim()) {
    chapters = window.SansBookParser.chunkPlainText(els.bookContentText.value, "Chapter");
  }

  const tags = els.bookTags.value
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const payload = normalizeBook({
    id: bookId,
    title: els.bookTitle.value.trim(),
    author: authorVal,
    author_slug: authorSlug,
    category: categoryVal,
    folder_path: folderPath,
    license: els.bookLicense.value,
    doc_format: docFormat,
    tags,
    language: els.bookLanguage.value.trim(),
    description: els.bookDescription.value.trim(),
    status: existing?.status === "approved" && isAdmin() ? "approved" : (isAdmin() ? "approved" : "pending"),
    owner_id: existing?.owner_id || currentUserId(),
    file_name: fileName,
    file_type: fileType,
    file_url: fileUrl,
    file_data: fileData,
    rights_confirmed: true,
    views: existing?.views || 0,
    downloads: existing?.downloads || 0,
    chapters
  });

  if (editId && existing) {
    const index = state.books.findIndex((book) => book.id === editId);
    state.books[index] = { ...existing, ...payload };
  } else {
    state.books.unshift(payload);
  }

  if (supabaseClient) {
    const remotePayload = {
      id: payload.id,
      owner_id: payload.owner_id,
      title: payload.title,
      author: payload.author,
      category: payload.category,
      tags: payload.tags,
      language: payload.language,
      license: payload.license,
      doc_format: payload.doc_format,
      folder_path: payload.folder_path,
      description: payload.description,
      status: payload.status,
      file_name: payload.file_name,
      file_type: payload.file_type,
      file_url: payload.file_url,
      rights_confirmed: true,
      chapters: payload.chapters,
      views: payload.views,
      downloads: payload.downloads
    };
    const { error } = await supabaseClient.from("books").upsert(remotePayload);
    if (error) return toast(`Supabase error: ${error.message}`);
    await loadRemoteData();
  } else {
    saveLocalData();
  }

  resetBookForm();
  renderAll();
  setView("author");
  toast(payload.status === "approved" ? `Published to ${payload.folder_path}` : `Saved to ${payload.folder_path} (pending review)`);
}

async function submitReport(event) {
  event.preventDefault();
  const payload = {
    id: crypto.randomUUID(),
    reporter_id: currentUserId(),
    book_id: els.reportBook.value,
    email: els.reportEmail.value.trim(),
    reason: els.reportReason.value.trim(),
    status: "open",
    created_at: new Date().toISOString()
  };
  state.reports.unshift(payload);
  if (supabaseClient) {
    await supabaseClient.from("reports").insert({
      ...payload,
      reporter_id: state.user && state.user.id !== "guest" ? state.user.id : null
    });
  } else {
    saveLocalData();
  }
  els.reportForm.reset();
  renderAll();
  toast("Report submitted");
}

function setAuthTab(tab) {
  state.authTab = tab;
  const isSignup = tab === "signup";
  els.tabLoginBtn.classList.toggle("active", !isSignup);
  els.tabSignupBtn.classList.toggle("active", isSignup);
  els.authNameWrap.classList.toggle("hidden", !isSignup);
  els.authRoleWrap.classList.toggle("hidden", !isSignup);
  els.loginSubmitBtn.classList.toggle("hidden", isSignup);
  els.signupSubmitBtn.classList.toggle("hidden", !isSignup);
}

async function signup() {
  if (!els.authForm.reportValidity()) return;
  const email = els.authEmail.value.trim();
  const password = els.authPassword.value;
  const role = els.authRole.value;
  const displayName = els.authName.value.trim() || email.split("@")[0];

  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.signUp({
      email,
      password,
      options: { data: { display_name: displayName, requested_role: role } }
    });
    if (error) return toast(error.message);
    if (!data?.user) return toast("Check your email to confirm signup.");
    if (!data?.session) {
      setAuthTab("login");
      return toast("Signup successful! Confirm your email, then Sign In.");
    }
    state.user = data.user;
    const profile = { id: data.user.id, display_name: displayName, role };
    await supabaseClient.from("profiles").upsert(profile);
    state.profile = profile;
    await loadRemoteData();
  } else {
    const id = email.toLowerCase();
    state.user = { id, email };
    state.profile = { id, display_name: displayName, role };
    saveLocalUserProfile(state.user, state.profile);
    loadLocalData();
  }

  renderAll();
  setView(role === "author" ? "author" : "home");
  toast("Account created & signed in");
}

async function login(event) {
  if (event) event.preventDefault();
  if (state.authTab === "signup") return signup();
  if (!els.authForm.reportValidity()) return;
  const email = els.authEmail.value.trim();
  const password = els.authPassword.value;

  if (supabaseClient) {
    const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) return toast(error.message);
    state.user = data.user;
    await loadProfile();
    await loadRemoteData();
  } else {
    const id = email.toLowerCase();
    const existing = getLocalUsersMap()[id];
    state.user = existing?.user || { id, email };
    state.profile = existing?.profile || {
      id,
      display_name: els.authName.value.trim() || email.split("@")[0],
      role: "reader"
    };
    saveLocalUserProfile(state.user, state.profile);
    loadLocalData();
  }

  renderAll();
  const role = state.profile?.role;
  setView(role === "admin" ? "admin" : role === "author" ? "author" : "home");
  toast(`Signed in as ${state.profile?.display_name} (${role})`);
}

async function activateDemoAccount(roleKey, redirectView = null) {
  const demo = DEMO_ACCOUNTS[roleKey];
  if (!demo) return;
  if (supabaseClient && roleKey !== "guest") {
    toast("Demo switching works in Local mode. Use email/password for Supabase.");
    return;
  }
  if (supabaseClient && roleKey === "guest") {
    await supabaseClient.auth.signOut();
  }
  const usersMap = getLocalUsersMap();
  const stored = usersMap[demo.id];
  state.user = stored?.user || { id: demo.id, email: demo.email };
  state.profile = stored?.profile || { ...demo };
  saveLocalUserProfile(state.user, state.profile);
  loadLocalData();
  renderAll();
  if (redirectView) setView(redirectView);
  else if (roleKey === "admin") setView("admin");
  else if (roleKey === "author") setView("author");
  else if (roleKey === "guest") setView("guest");
  else setView("home");
  toast(`Active account: ${state.profile.display_name} (${state.profile.role})`);
}

async function logout() {
  await activateDemoAccount("guest", "guest");
}

function bindEvents() {
  els.navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      setView(link.dataset.view);
    });
  });
  document.querySelectorAll("[data-go]").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.go)));
  document.querySelector("#browseBtn").addEventListener("click", () => els.searchInput.focus());
  document.querySelector("#openAuthorBtn").addEventListener("click", () => setView("author"));

  els.openAuthBtn.addEventListener("click", () => setView("login"));
  els.guestQuickBtn.addEventListener("click", () => activateDemoAccount("guest", "guest"));
  els.activateGuestBtn.addEventListener("click", () => activateDemoAccount("guest", "home"));
  els.logoutBtn.addEventListener("click", logout);

  els.tabLoginBtn.addEventListener("click", () => setAuthTab("login"));
  els.tabSignupBtn.addEventListener("click", () => setAuthTab("signup"));
  els.authForm.addEventListener("submit", login);
  els.signupSubmitBtn.addEventListener("click", signup);

  document.querySelectorAll("[data-demo-role]").forEach((btn) => {
    btn.addEventListener("click", () => activateDemoAccount(btn.dataset.demoRole));
  });

  els.searchInput.addEventListener("input", renderBooks);
  els.categoryFilter.addEventListener("change", () => {
    renderBooks();
    renderCategories();
  });
  els.sortFilter.addEventListener("change", renderBooks);
  els.clearFiltersBtn.addEventListener("click", () => {
    els.searchInput.value = "";
    els.categoryFilter.value = "all";
    els.sortFilter.value = "featured";
    renderCategories();
    renderBooks();
  });

  els.shelfTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.currentShelf = tab.dataset.shelf;
      els.shelfTabs.forEach((btn) => btn.classList.toggle("active", btn === tab));
      renderLibrary();
    });
  });

  els.editGoalBtn.addEventListener("click", () => {
    const next = prompt("How many books would you like to finish?", String(state.readingGoal));
    const parsed = Number(next);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 500) {
      state.readingGoal = Math.floor(parsed);
      saveLocalData();
      renderLibrary();
      toast("Reading goal updated");
    }
  });

  els.bookFile.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) analyzeSelectedFile(file);
  });
  els.dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
    els.dropZone.classList.add("drag-over");
  });
  els.dropZone.addEventListener("dragleave", () => els.dropZone.classList.remove("drag-over"));
  els.dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    els.dropZone.classList.remove("drag-over");
    const file = event.dataTransfer?.files?.[0];
    if (file) analyzeSelectedFile(file);
  });

  els.bookForm.addEventListener("submit", handleBookSubmit);
  els.cancelEditBtn.addEventListener("click", resetBookForm);
  els.authorLoginBtn.addEventListener("click", () => setView("login"));
  els.makeAuthorBtn.addEventListener("click", () => activateDemoAccount("author", "author"));
  els.makeAdminBtn.addEventListener("click", () => activateDemoAccount("admin", "admin"));

  els.reportForm.addEventListener("submit", submitReport);
  els.noteForm.addEventListener("submit", addNote);

  els.closeDetailBtn.addEventListener("click", () => els.bookDetailDialog.close());
  els.detailShelfSelect.addEventListener("change", () => {
    if (!state.detailBookId) return;
    setBookShelf(state.detailBookId, els.detailShelfSelect.value);
  });
  els.detailReadBtn.addEventListener("click", () => {
    if (state.detailBookId) openReader(state.detailBookId);
  });
  els.detailDownloadBtn.addEventListener("click", () => {
    if (state.detailBookId) downloadBook(state.detailBookId);
  });
  els.detailReportBtn.addEventListener("click", () => {
    if (state.detailBookId) els.reportBook.value = state.detailBookId;
    els.bookDetailDialog.close();
    setView("legal");
  });
  els.reviewForm.addEventListener("submit", submitReview);

  document.querySelector("#increaseFontBtn").addEventListener("click", () => {
    state.readerSize = Math.min(28, state.readerSize + 1);
    applyReaderAppearance();
    saveLocalData();
  });
  document.querySelector("#decreaseFontBtn").addEventListener("click", () => {
    state.readerSize = Math.max(14, state.readerSize - 1);
    applyReaderAppearance();
    saveLocalData();
  });
  els.readerThemeSelect.addEventListener("change", () => {
    state.readerTheme = els.readerThemeSelect.value;
    applyReaderAppearance();
    saveLocalData();
  });
  els.ttsBtn.addEventListener("click", toggleSpeech);
  els.fullscreenBtn.addEventListener("click", () => {
    const active = els.readerShell.classList.toggle("is-fullscreen");
    els.fullscreenBtn.textContent = active ? "Exit Fullscreen" : "Fullscreen";
  });
  els.readerSaveBtn.addEventListener("click", () => {
    if (!state.currentBookId) return toast("Open a book first");
    if (isSaved(state.currentBookId)) removeFromLibrary(state.currentBookId);
    else addToLibrary(state.currentBookId, "reading");
  });
  els.readerDownloadBtn.addEventListener("click", () => {
    if (!state.currentBookId) return toast("Open a book first");
    downloadBook(state.currentBookId);
  });
  els.readerSearchInput.addEventListener("input", () => {
    const book = state.books.find((item) => item.id === state.currentBookId);
    renderReaderSearch(book);
  });

  const goPrevPage = () => {
    const book = state.books.find((item) => item.id === state.currentBookId);
    if (!book) return;
    state.currentPage = Math.max(0, state.currentPage - 1);
    renderReaderBook(book);
    saveProgress();
  };
  const goNextPage = () => {
    const book = state.books.find((item) => item.id === state.currentBookId);
    if (!book) return;
    state.currentPage = Math.min(normalizeChapters(book).length - 1, state.currentPage + 1);
    renderReaderBook(book);
    saveProgress();
  };

  document.querySelector("#prevPageBtn").addEventListener("click", goPrevPage);
  document.querySelector("#nextPageBtn").addEventListener("click", goNextPage);
  document.addEventListener("keydown", (event) => {
    const readerActive = document.querySelector("#readerView").classList.contains("active");
    if (!readerActive) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (event.key === "ArrowLeft") goPrevPage();
    if (event.key === "ArrowRight") goNextPage();
  });

  document.querySelector("#saveProgressBtn").addEventListener("click", async () => {
    await saveProgress();
    toast("Progress saved");
  });
  document.querySelector("#bookmarkBtn").addEventListener("click", addBookmark);
  document.querySelector("#highlightBtn").addEventListener("click", addHighlight);

  document.querySelector("#resetDemoBtn").addEventListener("click", async () => {
    ["sansbook.books", "sansbook.reports", "sansbook.reviews", "sansbook.seedVersion"].forEach((key) => localStorage.removeItem(key));
    Object.keys(localStorage)
      .filter((key) => key.startsWith("sansbook.") && key.includes(currentUserId()))
      .forEach((key) => localStorage.removeItem(key));
    await window.SansBookStorage.clearAllBlobs();
    loadLocalData();
    renderAll();
    toast("Local demo reset");
  });

  window.addEventListener("hashchange", () => {
    const target = location.hash.replace("#", "");
    if (VALID_VIEWS.includes(target)) setView(target);
  });
}

async function init() {
  bindEvents();
  await loadState();
  renderAll();
  const initial = location.hash.replace("#", "");
  setView(VALID_VIEWS.includes(initial) ? initial : "home");
}

init();

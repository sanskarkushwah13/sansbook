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
            "Authors and Admins can inspect, preview, or download files anytime."
          ],
          notes: "Try uploading a .pptx, .pdf, .epub, .docx, or section-wise text in Upload!"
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

const ROLE_LEVEL = { guest: 0, reader: 1, author: 2, admin: 3 };
const SUPPORTED_UPLOAD_EXTS = new Set(["pdf", "epub", "pptx", "ppt", "docx", "doc", "txt", "md", "html", "htm", "csv", "json"]);
const VALID_VIEWS = ["home", "news", "planner", "library", "reader", "author", "admin", "login", "legal"];

const BOOT_START_MS = performance.now();

function localTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const coverPairs = [
  ["#1f7a5b", "#d89d2b"],
  ["#375f8c", "#b84d31"],
  ["#17201d", "#1f7a5b"],
  ["#b84d31", "#d89d2b"],
  ["#375f8c", "#1f7a5b"]
];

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
  catalogBooks: [],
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
  readerSize: 17,
  readerTheme: "paper",
  readerViewMode: "2up",
  drawerOpen: true,
  siteTheme: "light",
  readingGoal: 5,
  user: null,
  profile: null,
  remoteUsers: [],
  showPrivatePhone: false,
  speaking: false,
  authTab: "email_otp",
  pendingOtp: null,
  pendingUploadAnalysis: null,
  pendingUploadFile: null,
  activeBlobUrl: null,
  formSections: [{ title: "Section 1", text: "" }],
  hasDiskServer: false,
  newsItems: [],
  newsStatuses: [],
  newsTopic: "all",
  newsKind: "all",
  newsQuery: "",
  newsLoading: false,
  newsLoadingMore: false,
  newsPage: 1,
  newsViewMode: "reels",
  reelsActiveIndex: 0,
  newsLastSynced: "",
  newsTimerId: null,
  selectedNewsId: null,
  communityPosts: [],
  communityComments: [],
  featuredCovers: [],
  featuredCoverCount: 0,
  featuredCoverMode: "random",
  expandedSections: new Set(),
  plannerTodos: [],
  plannerDate: localTodayIso(),
  plannerMonthDate: `${localTodayIso().slice(0, 7)}-01`,
  plannerFilter: "all",
  plannerRecognizing: false,
  plannerRecObj: null
};

const els = {
  toast: document.querySelector("#toast"),
  appSplashLoader: document.querySelector("#appSplashLoader"),
  navBookStrip: document.querySelector("#navBookStrip"),
  backendStatus: document.querySelector("#backendStatus"),
  navBtns: document.querySelectorAll(".nav-btn"),
  adminNavBtn: document.querySelector("#adminNavBtn"),
  views: document.querySelectorAll(".view"),
  accountLabel: document.querySelector("#accountLabel"),
  siteThemeBtn: document.querySelector("#siteThemeBtn"),
  tourBtn: document.querySelector("#tourBtn"),
  tourDialog: document.querySelector("#tourDialog"),
  closeTourBtn: document.querySelector("#closeTourBtn"),
  tourBrowseBtn: document.querySelector("#tourBrowseBtn"),
  tourUploadBtn: document.querySelector("#tourUploadBtn"),
  openAuthBtn: document.querySelector("#openAuthBtn"),
  logoutBtn: document.querySelector("#logoutBtn"),
  authCardHeading: document.querySelector("#authCardHeading"),
  authModeBadge: document.querySelector("#authModeBadge"),
  accountProfileCard: document.querySelector("#accountProfileCard"),
  profileAccountCode: document.querySelector("#profileAccountCode"),
  copyAccountIdBtn: document.querySelector("#copyAccountIdBtn"),
  profileSummaryName: document.querySelector("#profileSummaryName"),
  profileSummaryContact: document.querySelector("#profileSummaryContact"),
  profilePasswordStatus: document.querySelector("#profilePasswordStatus"),
  setPasswordForm: document.querySelector("#setPasswordForm"),
  newAccountPassword: document.querySelector("#newAccountPassword"),
  savePasswordBtn: document.querySelector("#savePasswordBtn"),
  accountSignOutBtn: document.querySelector("#accountSignOutBtn"),
  authGuestContainer: document.querySelector("#authGuestContainer"),
  tabEmailOtpBtn: document.querySelector("#tabEmailOtpBtn"),
  tabPhoneOtpBtn: document.querySelector("#tabPhoneOtpBtn"),
  tabPasswordBtn: document.querySelector("#tabPasswordBtn"),
  otpAuthForm: document.querySelector("#otpAuthForm"),
  otpEmailWrap: document.querySelector("#otpEmailWrap"),
  otpEmailInput: document.querySelector("#otpEmailInput"),
  otpPhoneWrap: document.querySelector("#otpPhoneWrap"),
  otpPhoneInput: document.querySelector("#otpPhoneInput"),
  otpChannelWrap: document.querySelector("#otpChannelWrap"),
  otpChannelSelect: document.querySelector("#otpChannelSelect"),
  otpNameInput: document.querySelector("#otpNameInput"),
  otpRoleSelect: document.querySelector("#otpRoleSelect"),
  sendOtpBtn: document.querySelector("#sendOtpBtn"),
  otpVerifyBox: document.querySelector("#otpVerifyBox"),
  otpStatusNote: document.querySelector("#otpStatusNote"),
  otpCodeInput: document.querySelector("#otpCodeInput"),
  verifyOtpBtn: document.querySelector("#verifyOtpBtn"),
  resendOtpBtn: document.querySelector("#resendOtpBtn"),
  authForm: document.querySelector("#authForm"),
  authEmail: document.querySelector("#authEmail"),
  authPassword: document.querySelector("#authPassword"),
  loginSubmitBtn: document.querySelector("#loginSubmitBtn"),
  localDemoBox: document.querySelector("#localDemoBox"),
  continueReadingBar: document.querySelector("#continueReadingBar"),
  continueTitle: document.querySelector("#continueTitle"),
  continueMeta: document.querySelector("#continueMeta"),
  continueReadBtn: document.querySelector("#continueReadBtn"),
  searchInput: document.querySelector("#searchInput"),
  searchScope: document.querySelector("#searchScope"),
  categoryFilter: document.querySelector("#categoryFilter"),
  sortFilter: document.querySelector("#sortFilter"),
  mediaIconStrip: document.querySelector("#mediaIconStrip"),
  railUserName: document.querySelector("#railUserName"),
  railUserRole: document.querySelector("#railUserRole"),
  railAuthBtn: document.querySelector("#railAuthBtn"),
  railTotalCount: document.querySelector("#railTotalCount"),
  sectionTreeNav: document.querySelector("#sectionTreeNav"),
  sectionCollections: document.querySelector("#sectionCollections"),
  categoryChips: document.querySelector("#categoryChips"),
  bookGrid: document.querySelector("#bookGrid"),
  emptyHome: document.querySelector("#emptyHome"),
  clearFiltersBtn: document.querySelector("#clearFiltersBtn"),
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
  readerDrawerBtn: document.querySelector("#readerDrawerBtn"),
  readerDrawer: document.querySelector("#readerDrawer"),
  fullscreenBtn: document.querySelector("#fullscreenBtn"),
  readerSaveBtn: document.querySelector("#readerSaveBtn"),
  readerDownloadBtn: document.querySelector("#readerDownloadBtn"),
  readerSearchInput: document.querySelector("#readerSearchInput"),
  readerSearchResultsWrap: document.querySelector("#readerSearchResultsWrap"),
  readerSearchResults: document.querySelector("#readerSearchResults"),
  prevEdgeBtn: document.querySelector("#prevEdgeBtn"),
  nextEdgeBtn: document.querySelector("#nextEdgeBtn"),
  mode1UpBtn: document.querySelector("#mode1UpBtn"),
  mode2UpBtn: document.querySelector("#mode2UpBtn"),
  modeThumbBtn: document.querySelector("#modeThumbBtn"),
  pageScrubber: document.querySelector("#pageScrubber"),
  brPageIndicator: document.querySelector("#brPageIndicator"),
  zoomLabel: document.querySelector("#zoomLabel"),
  chapterList: document.querySelector("#chapterList"),
  bookmarkList: document.querySelector("#bookmarkList"),
  highlightList: document.querySelector("#highlightList"),
  noteForm: document.querySelector("#noteForm"),
  noteText: document.querySelector("#noteText"),
  noteList: document.querySelector("#noteList"),
  dropZone: document.querySelector("#dropZone"),
  folderInput: document.querySelector("#folderInput"),
  uploadFolderBtn: document.querySelector("#uploadFolderBtn"),
  batchUploadStatus: document.querySelector("#batchUploadStatus"),
  batchStatusTitle: document.querySelector("#batchStatusTitle"),
  batchStatusDetail: document.querySelector("#batchStatusDetail"),
  autoDetectBox: document.querySelector("#autoDetectBox"),
  autoDetectSummary: document.querySelector("#autoDetectSummary"),
  bookForm: document.querySelector("#bookForm"),
  bookFormHeading: document.querySelector("#bookFormHeading"),
  uploadRoleHint: document.querySelector("#uploadRoleHint"),
  bookTitle: document.querySelector("#bookTitle"),
  bookAuthor: document.querySelector("#bookAuthor"),
  bookCategory: document.querySelector("#bookCategory"),
  bookFolder: document.querySelector("#bookFolder"),
  bookLicense: document.querySelector("#bookLicense"),
  bookTags: document.querySelector("#bookTags"),
  bookLanguage: document.querySelector("#bookLanguage"),
  bookDescription: document.querySelector("#bookDescription"),
  sectionList: document.querySelector("#sectionList"),
  addSectionBtn: document.querySelector("#addSectionBtn"),
  bookFile: document.querySelector("#bookFile"),
  rightsCheck: document.querySelector("#rightsCheck"),
  bookSubmitBtn: document.querySelector("#bookSubmitBtn"),
  cancelEditBtn: document.querySelector("#cancelEditBtn"),
  authorBooks: document.querySelector("#authorBooks"),
  authorBookCount: document.querySelector("#authorBookCount"),
  authorFolderCount: document.querySelector("#authorFolderCount"),
  authorRepoTree: document.querySelector("#authorRepoTree"),
  adminGate: document.querySelector("#adminGate"),
  adminContent: document.querySelector("#adminContent"),
  adminWelcomeHeading: document.querySelector("#adminWelcomeHeading"),
  adminIdentityMeta: document.querySelector("#adminIdentityMeta"),
  toggleAdminPhoneBtn: document.querySelector("#toggleAdminPhoneBtn"),
  adminAddUserForm: document.querySelector("#adminAddUserForm"),
  adminAddName: document.querySelector("#adminAddName"),
  adminAddRole: document.querySelector("#adminAddRole"),
  adminAddEmail: document.querySelector("#adminAddEmail"),
  adminAddPhone: document.querySelector("#adminAddPhone"),
  adminAddPass: document.querySelector("#adminAddPass"),
  adminAddUserBtn: document.querySelector("#adminAddUserBtn"),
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
  resetDemoBtn: document.querySelector("#resetDemoBtn"),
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
  detailReviewList: document.querySelector("#detailReviewList"),
  homeAiBtn: document.querySelector("#homeAiBtn"),
  readerAiBtn: document.querySelector("#readerAiBtn"),
  aiPanel: document.querySelector("#aiPanel"),
  aiProviderBadge: document.querySelector("#aiProviderBadge"),
  aiSettingsBtn: document.querySelector("#aiSettingsBtn"),
  closeAiPanelBtn: document.querySelector("#closeAiPanelBtn"),
  aiMessages: document.querySelector("#aiMessages"),
  aiChatForm: document.querySelector("#aiChatForm"),
  aiPromptInput: document.querySelector("#aiPromptInput"),
  aiAutoFillBtn: document.querySelector("#aiAutoFillBtn"),
  aiLibrarianDialog: document.querySelector("#aiLibrarianDialog"),
  closeAiLibrarianBtn: document.querySelector("#closeAiLibrarianBtn"),
  aiLibrarianForm: document.querySelector("#aiLibrarianForm"),
  aiLibrarianInput: document.querySelector("#aiLibrarianInput"),
  openAiSetupFromLibBtn: document.querySelector("#openAiSetupFromLibBtn"),
  aiLibrarianAnswer: document.querySelector("#aiLibrarianAnswer"),
  aiLibrarianMatches: document.querySelector("#aiLibrarianMatches"),
  aiConfigDialog: document.querySelector("#aiConfigDialog"),
  aiConfigForm: document.querySelector("#aiConfigForm"),
  closeAiConfigBtn: document.querySelector("#closeAiConfigBtn"),
  aiProviderSelect: document.querySelector("#aiProviderSelect"),
  aiKeyWrap: document.querySelector("#aiKeyWrap"),
  aiApiKeyInput: document.querySelector("#aiApiKeyInput"),
  aiModelWrap: document.querySelector("#aiModelWrap"),
  aiModelInput: document.querySelector("#aiModelInput"),
  aiEndpointWrap: document.querySelector("#aiEndpointWrap"),
  aiEndpointInput: document.querySelector("#aiEndpointInput"),
  resetAiConfigBtn: document.querySelector("#resetAiConfigBtn"),
  aiTranslateLang: document.querySelector("#aiTranslateLang"),
  aiTranslateBtn: document.querySelector("#aiTranslateBtn"),
  detailAiSummaryBtn: document.querySelector("#detailAiSummaryBtn"),
  detailTranslateLang: document.querySelector("#detailTranslateLang"),
  detailAiTranslateBtn: document.querySelector("#detailAiTranslateBtn"),
  detailAiProviderBadge: document.querySelector("#detailAiProviderBadge"),
  detailAiText: document.querySelector("#detailAiText"),
  newsRefreshBtn: document.querySelector("#newsRefreshBtn"),
  newsAutoSyncToggle: document.querySelector("#newsAutoSyncToggle"),
  newsWriteToggleBtn: document.querySelector("#newsWriteToggleBtn"),
  newsSourcesBtn: document.querySelector("#newsSourcesBtn"),
  newsSearchInput: document.querySelector("#newsSearchInput"),
  newsSearchBtn: document.querySelector("#newsSearchBtn"),
  newsTopicChips: document.querySelector("#newsTopicChips"),
  newsTypeTabs: document.querySelector("#newsTypeTabs"),
  newsSyncStatus: document.querySelector("#newsSyncStatus"),
  newsApiStatusStrip: document.querySelector("#newsApiStatusStrip"),
  communityPostForm: document.querySelector("#communityPostForm"),
  closeNewsWriterBtn: document.querySelector("#closeNewsWriterBtn"),
  cancelNewsWriterBtn: document.querySelector("#cancelNewsWriterBtn"),
  communityPostTitle: document.querySelector("#communityPostTitle"),
  communityPostTopic: document.querySelector("#communityPostTopic"),
  communityPostAuthor: document.querySelector("#communityPostAuthor"),
  communityPostUrl: document.querySelector("#communityPostUrl"),
  communityPostWhy: document.querySelector("#communityPostWhy"),
  communityPostBody: document.querySelector("#communityPostBody"),
  newsFeedCount: document.querySelector("#newsFeedCount"),
  newsFeedList: document.querySelector("#newsFeedList"),
  newsReaderEmpty: document.querySelector("#newsReaderEmpty"),
  newsArticleWrap: document.querySelector("#newsArticleWrap"),
  newsArticleSource: document.querySelector("#newsArticleSource"),
  newsArticleTopic: document.querySelector("#newsArticleTopic"),
  newsArticleDate: document.querySelector("#newsArticleDate"),
  newsArticleTitle: document.querySelector("#newsArticleTitle"),
  newsArticleMeta: document.querySelector("#newsArticleMeta"),
  newsOpenBookReaderBtn: document.querySelector("#newsOpenBookReaderBtn"),
  newsOfficialLink: document.querySelector("#newsOfficialLink"),
  newsScholarLink: document.querySelector("#newsScholarLink"),
  newsWosLink: document.querySelector("#newsWosLink"),
  newsWhyCreatedBox: document.querySelector("#newsWhyCreatedBox"),
  newsWhyCreatedText: document.querySelector("#newsWhyCreatedText"),
  newsArticleBody: document.querySelector("#newsArticleBody"),
  newsAiBadge: document.querySelector("#newsAiBadge"),
  newsAiWhyBtn: document.querySelector("#newsAiWhyBtn"),
  newsTranslateLang: document.querySelector("#newsTranslateLang"),
  newsAiTranslateBtn: document.querySelector("#newsAiTranslateBtn"),
  newsAiText: document.querySelector("#newsAiText"),
  newsCommentCount: document.querySelector("#newsCommentCount"),
  newsCommentForm: document.querySelector("#newsCommentForm"),
  newsCommentAuthor: document.querySelector("#newsCommentAuthor"),
  newsCommentType: document.querySelector("#newsCommentType"),
  newsCommentBody: document.querySelector("#newsCommentBody"),
  newsCommentList: document.querySelector("#newsCommentList"),
  newsSourcesDialog: document.querySelector("#newsSourcesDialog"),
  wosConfigForm: document.querySelector("#wosConfigForm"),
  closeNewsSourcesBtn: document.querySelector("#closeNewsSourcesBtn"),
  wosApiKeyInput: document.querySelector("#wosApiKeyInput"),
  clearWosKeyBtn: document.querySelector("#clearWosKeyBtn"),
  mobileNavToggle: document.querySelector("#mobileNavToggle"),
  mainNavPills: document.querySelector("#mainNavPills"),
  shuffleCoversBtn: document.querySelector("#shuffleCoversBtn"),
  heroCoverCountSelect: document.querySelector("#heroCoverCountSelect"),
  featuredCoverBadge: document.querySelector("#featuredCoverBadge"),
  featuredCoversStage: document.querySelector("#featuredCoversStage"),
  readerStageWrap: document.querySelector("#readerStageWrap"),
  closeDrawerBtn: document.querySelector("#closeDrawerBtn"),
  readerReelsBtn: document.querySelector("#readerReelsBtn"),
  newsModeReelsBtn: document.querySelector("#newsModeReelsBtn"),
  newsModeDeskBtn: document.querySelector("#newsModeDeskBtn"),
  newsReelsWrap: document.querySelector("#newsReelsWrap"),
  newsReelsTrack: document.querySelector("#newsReelsTrack"),
  newsReelsCounter: document.querySelector("#newsReelsCounter"),
  newsReelsAutoStatus: document.querySelector("#newsReelsAutoStatus"),
  newsReelsPrevBtn: document.querySelector("#newsReelsPrevBtn"),
  newsReelsNextBtn: document.querySelector("#newsReelsNextBtn"),
  newsReelsLoadMoreBtn: document.querySelector("#newsReelsLoadMoreBtn"),
  newsDeskLayout: document.querySelector("#newsDeskLayout"),
  railPlannerBtn: document.querySelector("#railPlannerBtn"),
  plannerIdentityNote: document.querySelector("#plannerIdentityNote"),
  plannerDayProgress: document.querySelector("#plannerDayProgress"),
  plannerAuthCtaBtn: document.querySelector("#plannerAuthCtaBtn"),
  plannerQuickDays: document.querySelector("#plannerQuickDays"),
  plannerTodayBtn: document.querySelector("#plannerTodayBtn"),
  plannerTomorrowBtn: document.querySelector("#plannerTomorrowBtn"),
  plannerDayAfterBtn: document.querySelector("#plannerDayAfterBtn"),
  plannerVoiceLang: document.querySelector("#plannerVoiceLang"),
  plannerVoiceBtn: document.querySelector("#plannerVoiceBtn"),
  plannerVoiceStatus: document.querySelector("#plannerVoiceStatus"),
  plannerVoiceText: document.querySelector("#plannerVoiceText"),
  plannerParseBtn: document.querySelector("#plannerParseBtn"),
  plannerClearVoiceBtn: document.querySelector("#plannerClearVoiceBtn"),
  plannerPrevMonthBtn: document.querySelector("#plannerPrevMonthBtn"),
  plannerMonthLabel: document.querySelector("#plannerMonthLabel"),
  plannerNextMonthBtn: document.querySelector("#plannerNextMonthBtn"),
  plannerCalGrid: document.querySelector("#plannerCalGrid"),
  plannerAddForm: document.querySelector("#plannerAddForm"),
  plannerSelectedDateBadge: document.querySelector("#plannerSelectedDateBadge"),
  plannerTaskDate: document.querySelector("#plannerTaskDate"),
  plannerTaskHour: document.querySelector("#plannerTaskHour"),
  plannerTaskTitle: document.querySelector("#plannerTaskTitle"),
  plannerTaskBook: document.querySelector("#plannerTaskBook"),
  plannerDayHeading: document.querySelector("#plannerDayHeading"),
  plannerStatusFilter: document.querySelector("#plannerStatusFilter"),
  plannerHourSchedule: document.querySelector("#plannerHourSchedule")
};

const currentUserId = () => state.user?.id || "guest";
const currentRole = () => state.profile?.role || "guest";
const hasRole = (minRole) => (ROLE_LEVEL[currentRole()] || 0) >= (ROLE_LEVEL[minRole] || 0);
const isGuest = () => currentUserId() === "guest" || currentRole() === "guest";
const isAdmin = () => !(supabaseClient && isGuest()) && hasRole("admin");
const pluralize = (count, singular, plural = `${singular}s`) => `${count} ${count === 1 ? singular : plural}`;

const storageKey = (name) => `sansbook.${currentUserId()}.${name}`;

let toastTimer = null;
function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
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

function parseLocalJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeChapters(book) {
  if (Array.isArray(book.chapters) && book.chapters.length) return book.chapters;
  if (book.text) return [{ title: "Section 1", text: book.text }];
  return [
    {
      title: "Overview",
      text: `${book.title}\nby ${book.author}\n\n${book.description || "No text content attached."}`
    }
  ];
}

function normalizeBook(book) {
  const authorSlug = window.SansBookParser.slugify(book.author_slug || book.author || book.owner_id || "guest");
  const secSlug = window.SansBookParser.slugify(book.category || "general");
  const chapters = normalizeChapters(book);
  const tags = Array.isArray(book.tags) ? book.tags : [];
  const docFormat = book.doc_format || (book.file_type === "application/pdf" ? "pdf" : "text");
  return {
    ...book,
    status: book.status || "pending",
    tags,
    language: book.language || "",
    license: book.license || "Original Work (Owned)",
    doc_format: docFormat,
    folder_path: book.folder_path || `repository/authors/${authorSlug}/${secSlug}/files`,
    chapters,
    views: Number(book.views || 0),
    downloads: Number(book.downloads || 0),
    _titleLower: String(book.title || "").toLowerCase(),
    _authorLower: String(book.author || "").toLowerCase(),
    _searchMeta: `${book.title || ""} ${book.author || ""} ${book.category || ""} ${book.description || ""} ${tags.join(" ")} ${docFormat}`.toLowerCase(),
    _searchFullText: null
  };
}

function getLocalUsersMap() {
  const stored = parseLocalJson("sansbook.localUsers", {});
  Object.values(DEMO_ACCOUNTS).forEach((acc) => {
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

function getGuestUploadIds() {
  return parseLocalJson("sansbook.guestUploadIds", []);
}

function trackGuestUpload(book) {
  const localUploads = parseLocalJson("sansbook.guestUploads", []);
  const filtered = localUploads.filter((b) => b.id !== book.id);
  filtered.unshift(book);
  localStorage.setItem("sansbook.guestUploads", JSON.stringify(filtered.slice(0, 40)));
  const ids = [...new Set([book.id, ...getGuestUploadIds()])];
  localStorage.setItem("sansbook.guestUploadIds", JSON.stringify(ids));
}

function loadLocalUser() {
  state.user = parseLocalJson("sansbook.localUser", null);
  state.profile = parseLocalJson("sansbook.localProfile", null);
  if (!state.user) {
    state.user = { id: DEMO_ACCOUNTS.guest.id, email: DEMO_ACCOUNTS.guest.email };
    state.profile = { ...DEMO_ACCOUNTS.guest };
  }
}

const STARTER_COMMUNITY_POSTS = [
  {
    id: "a1e4d92b-7c31-51a4-9f02-112233445501",
    author_name: "SansBook Editorial Desk",
    title: "Why Transformers Replaced RNNs & LSTMs in Modern AI",
    topic: "AI & LLMs",
    why_created: "Recurrent models processed tokens sequentially (O(N) steps), bottlenecking long-range context and blocking GPU parallelism.",
    body: "Before 2017, sequence models processed tokens step-by-step from left to right. Multi-head self-attention allows every token to attend directly to every other token in parallel on GPUs, enabling scaling laws that unlocked GPT, Claude, and Gemini.\n\nRead 'Attention Is All You Need' in our library or discuss attention alternatives (Mamba / State Space Models) below.",
    reference_url: "https://arxiv.org/pdf/1706.03762",
    created_at: "2026-12-07T09:00:00Z"
  },
  {
    id: "b2f5e83c-8d42-52b5-8e13-223344556602",
    author_name: "SansBook Research Guild",
    title: "Why Retrieval-Augmented Generation (RAG) Exists Alongside LLMs",
    topic: "Machine Learning",
    why_created: "Static LLM weights freeze knowledge at training cutoff and hallucinate under private/fresh queries. RAG decouples reasoning from live factual memory.",
    body: "Even strong foundation models suffer from frozen training cutoffs and parametric hallucination. RAG indexes live PDFs and databases so models retrieve grounded passages with clickable citations at query time.\nInstead of retraining billions of weights daily, teams swap updated vector indexes in seconds.\nHybrid search blends dense embeddings with exact keyword matching for reliable recall.\nEvery answer becomes auditable because readers can verify the exact source paragraph.",
    reference_url: "https://arxiv.org/pdf/2312.10997",
    created_at: "2026-12-07T08:30:00Z"
  },
  {
    id: "c3a6f94d-9e53-53c6-9f24-334455667703",
    author_name: "SansBook Systems Desk",
    title: "Small Language Models (SLMs) Running Fast Directly on Phones",
    topic: "AI & LLMs",
    why_created: "Cloud-only inference adds network latency, server bills, and privacy risk — 4-bit quantized 1B–3B models bring instant offline intelligence to mobile.",
    body: "Quantizing weights from 16-bit floats to 4-bit integers shrinks memory needs by nearly 4x.\nOn-device NPUs keep personal notes, voice transcripts, and reading summaries private without leaving your phone.\nSpeculative decoding pairs tiny draft models with larger verifiers for 2x faster token generation.\nHybrid routing sends simple summaries locally and reserves cloud models only for deep multi-step reasoning.\nBattery usage drops sharply when prompts stay concise and context caches are reused across turns.",
    reference_url: "https://arxiv.org/abs/2404.14219",
    created_at: "2026-12-09T11:00:00Z"
  },
  {
    id: "d4b7a05e-af64-54d7-8a35-445566778804",
    author_name: "SansBook Quantum Lab",
    title: "Why Logical Qubits Need Error Correction Codes Right Now",
    topic: "Quantum Computing",
    why_created: "Physical superconducting and trapped-ion qubits lose coherence in microseconds; surface and LDPC codes pool many noisy qubits into one reliable logical qubit.",
    body: "Heat, stray electromagnetic fields, and control jitter flip fragile quantum states before deep algorithms finish.\nSurface codes arrange physical data and ancilla qubits in a 2D lattice to detect bit and phase flips continuously.\nRecent quantum LDPC breakthroughs slash physical qubit overhead by up to 5x compared to classic planar codes.\nReal-time FPGA decoders must identify syndromes faster than the next gate cycle to avoid error backlog.\nCrossing the break-even threshold turns quantum processors from lab demos into fault-tolerant computers.",
    reference_url: "https://arxiv.org/abs/2308.07915",
    created_at: "2026-12-09T10:20:00Z"
  },
  {
    id: "e5c8b16f-ba75-55e8-9b46-556677889905",
    author_name: "SansBook Engineering",
    title: "Async Event Loops vs Multi-Core Threads in Modern Python",
    topic: "Python & Software",
    why_created: "Choosing the wrong concurrency model stalls web servers or wastes CPU cores — async shines on waiting I/O while processes unlock true CPU speed.",
    body: "Asyncio handles thousands of concurrent network API fetches inside one thread by switching tasks whenever a socket waits.\nBlocking file compression or heavy PDF parsing inside an async loop freezes every other request in queue.\nPython 3.13+ free-threaded builds begin lifting the Global Interpreter Lock for genuine multi-core thread scaling.\nRule of thumb: use async for APIs/streams, process pools for math/ML preprocessing, and keep queues bounded.\nMeasuring p95 latency under load quickly exposes whether your bottleneck is network wait or CPU saturation.",
    reference_url: "https://docs.python.org/3/library/asyncio.html",
    created_at: "2026-12-09T09:40:00Z"
  },
  {
    id: "f6d9c27a-cb86-56f9-ac57-667788990006",
    author_name: "SansBook Learning Lab",
    title: "Active Recall & Hour-Blocked Study Beats Passive Re-Reading",
    topic: "Latest Tech",
    why_created: "Cognitive science shows highlighting feels productive but fades fast; testing yourself on specific hourly goals builds durable long-term memory.",
    body: "Passive re-reading tricks the brain with familiarity instead of actual mastery when solving new problems.\nClosing the book after 25 minutes and writing 4 takeaway lines forces neural retrieval pathways to strengthen.\nAssigning clear 1-hour blocks (Morning Python, Evening Research) reduces decision fatigue every day.\nSpaced intervals — Today, Kal (Day +1), Day +3, Week +1 — lock formulas and concepts before exams.\nPairing audio voice planning with calendar checkboxes keeps daily streaks visible without overwhelm.",
    reference_url: "https://scholar.google.com/scholar?q=active+recall+spaced+repetition+learning",
    created_at: "2026-12-09T08:50:00Z"
  }
];

async function loadExternalCatalog() {
  try {
    const res = await fetch("./books-catalog.json?v=17", { cache: "no-store" });
    if (!res.ok) return;
    const list = await res.json();
    if (Array.isArray(list)) {
      state.catalogBooks = list.map(normalizeBook);
    }
  } catch {
    state.catalogBooks = [];
  }
}

function loadLocalData() {
  const storedBooks = parseLocalJson("sansbook.books", null);
  const seedVersion = Number(localStorage.getItem("sansbook.seedVersion") || 0);
  const baseSeed = [...seedBooks, ...state.catalogBooks];
  let books = storedBooks?.length ? storedBooks : [...baseSeed];
  if (storedBooks?.length && seedVersion < 4) {
    const existingIds = new Set(books.map((b) => b.id));
    baseSeed.forEach((sb) => {
      if (!existingIds.has(sb.id)) books.push(sb);
    });
    localStorage.setItem("sansbook.books", JSON.stringify(books));
    localStorage.setItem("sansbook.seedVersion", "4");
  } else if (!storedBooks?.length) {
    localStorage.setItem("sansbook.seedVersion", "4");
  }

  state.books = books.map(normalizeBook);
  state.library = parseLocalJson(storageKey("library"), []);
  state.shelves = parseLocalJson(storageKey("shelves"), {});
  state.reports = parseLocalJson("sansbook.reports", []);
  state.reviews = parseLocalJson("sansbook.reviews", []);
  state.communityPosts = parseLocalJson("sansbook.communityPosts", STARTER_COMMUNITY_POSTS);
  state.communityComments = parseLocalJson("sansbook.communityComments", []);
  state.bookmarks = parseLocalJson(storageKey("bookmarks"), []);
  state.notes = parseLocalJson(storageKey("notes"), []);
  state.highlights = parseLocalJson(storageKey("highlights"), []);
  state.progress = parseLocalJson(storageKey("progress"), {});
  state.readingGoal = Number(localStorage.getItem(storageKey("readingGoal")) || 5);
  state.currentBookId = localStorage.getItem(storageKey("currentBookId"));
  state.plannerTodos = parseLocalJson(storageKey("studyTodos"), []);
}

function saveLocalData() {
  localStorage.setItem("sansbook.books", JSON.stringify(state.books.filter((b) => !String(b.id).startsWith("news-article-"))));
  localStorage.setItem(storageKey("library"), JSON.stringify(state.library));
  localStorage.setItem(storageKey("shelves"), JSON.stringify(state.shelves));
  localStorage.setItem("sansbook.reports", JSON.stringify(state.reports));
  localStorage.setItem("sansbook.reviews", JSON.stringify(state.reviews));
  localStorage.setItem(storageKey("bookmarks"), JSON.stringify(state.bookmarks));
  localStorage.setItem(storageKey("notes"), JSON.stringify(state.notes));
  localStorage.setItem(storageKey("highlights"), JSON.stringify(state.highlights));
  localStorage.setItem(storageKey("progress"), JSON.stringify(state.progress));
  localStorage.setItem(storageKey("readingGoal"), String(state.readingGoal));
  localStorage.setItem(storageKey("studyTodos"), JSON.stringify(state.plannerTodos));
  localStorage.setItem("sansbook.readerSize", String(state.readerSize));
  localStorage.setItem("sansbook.readerTheme", state.readerTheme);
  if (state.currentBookId) localStorage.setItem(storageKey("currentBookId"), state.currentBookId);
}

function makeAccountCode(seed = "") {
  const clean = String(seed || crypto.randomUUID()).replace(/[^a-zA-Z0-9]/g, "").toUpperCase();
  return `SB-${(clean.slice(0, 6) || "MEMBER").padEnd(6, "0")}`;
}

async function loadProfile() {
  if (!supabaseClient || !state.user || state.user.id === "guest") return;
  const { data } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", state.user.id)
    .maybeSingle();

  const authEmail = state.user.email && !state.user.email.endsWith("@phone.sansbook.local") ? state.user.email : null;
  const authPhone = state.user.phone || null;

  if (data) {
    const patch = {};
    if (!data.account_code) patch.account_code = makeAccountCode(state.user.id);
    if (!data.email && authEmail) patch.email = authEmail;
    if (!data.phone && authPhone) patch.phone = authPhone;
    if (Object.keys(patch).length) {
      const { data: updated } = await supabaseClient.from("profiles").update(patch).eq("id", state.user.id).select("*").single();
      state.profile = updated || { ...data, ...patch };
    } else {
      state.profile = data;
    }
    return;
  }

  const meta = state.user.user_metadata || {};
  const requestedRole = meta.requested_role === "author" ? "author" : "reader";
  const newProfile = {
    id: state.user.id,
    display_name: meta.display_name || authEmail?.split("@")[0] || (authPhone ? `Member ${authPhone.slice(-4)}` : "Reader"),
    role: requestedRole,
    account_code: makeAccountCode(state.user.id),
    email: authEmail,
    phone: authPhone,
    has_password: false,
    preferred_channel: authPhone ? "whatsapp_otp" : "email_otp"
  };
  const { data: savedProfile } = await supabaseClient.from("profiles").upsert(newProfile).select("*").single();
  state.profile = savedProfile || newProfile;
}

async function loadRemoteData() {
  const isAuthed = Boolean(state.user && state.user.id !== "guest");
  const [{ data: books }, { data: library }, { data: reports }, { data: bookmarks }, { data: notes }, { data: highlights }, { data: progress }, { data: reviews }, { data: plannerTodos }] = await Promise.all([
    supabaseClient.from("books").select("*").order("created_at", { ascending: false }),
    isAuthed ? supabaseClient.from("library_items").select("book_id, shelf").eq("user_id", state.user.id) : { data: [] },
    supabaseClient.from("reports").select("*").order("created_at", { ascending: false }),
    isAuthed ? supabaseClient.from("bookmarks").select("*").eq("user_id", state.user.id) : { data: [] },
    isAuthed ? supabaseClient.from("notes").select("*").eq("user_id", state.user.id) : { data: [] },
    isAuthed ? supabaseClient.from("highlights").select("*").eq("user_id", state.user.id) : { data: [] },
    isAuthed ? supabaseClient.from("reading_progress").select("*").eq("user_id", state.user.id) : { data: [] },
    supabaseClient.from("reviews").select("*").order("created_at", { ascending: false }),
    isAuthed ? supabaseClient.from("study_todos").select("*").eq("user_id", state.user.id).order("task_date", { ascending: true }).order("hour_slot", { ascending: true }) : { data: [] }
  ]);

  const remoteList = (books?.length ? books : seedBooks).map(normalizeBook);
  const remoteIds = new Set(remoteList.map((b) => b.id));
  const extraCatalog = state.catalogBooks.filter((b) => !remoteIds.has(b.id));
  extraCatalog.forEach((b) => remoteIds.add(b.id));
  const guestUploads = parseLocalJson("sansbook.guestUploads", [])
    .filter((b) => !remoteIds.has(b.id))
    .map(normalizeBook);

  state.books = [...guestUploads, ...remoteList, ...extraCatalog];
  if (isAuthed) {
    state.library = (library || []).map((item) => item.book_id);
    state.shelves = Object.fromEntries((library || []).map((item) => [item.book_id, item.shelf || "want"]));
    state.bookmarks = bookmarks || [];
    state.notes = notes || [];
    state.highlights = highlights || [];
    state.progress = Object.fromEntries((progress || []).map((item) => [item.book_id, item]));
    state.plannerTodos = plannerTodos || [];
  } else {
    state.library = parseLocalJson(storageKey("library"), []);
    state.shelves = parseLocalJson(storageKey("shelves"), {});
    state.bookmarks = parseLocalJson(storageKey("bookmarks"), []);
    state.notes = parseLocalJson(storageKey("notes"), []);
    state.highlights = parseLocalJson(storageKey("highlights"), []);
    state.progress = parseLocalJson(storageKey("progress"), {});
    state.plannerTodos = parseLocalJson(storageKey("studyTodos"), []);
  }

  state.reports = reports || [];
  state.reviews = reviews || parseLocalJson("sansbook.reviews", []);
  state.readingGoal = Number(localStorage.getItem(storageKey("readingGoal")) || 5);

  const [{ data: remotePosts }, { data: remoteComments }] = await Promise.all([
    supabaseClient.from("community_posts").select("*").order("created_at", { ascending: false }).limit(40),
    supabaseClient.from("community_comments").select("*").order("created_at", { ascending: false }).limit(200)
  ]);
  const localPosts = parseLocalJson("sansbook.communityPosts", []);
  const postIds = new Set();
  const mergedPosts = [];
  [...(remotePosts || []), ...localPosts, ...STARTER_COMMUNITY_POSTS].forEach((p) => {
    if (!p?.id || postIds.has(p.id)) return;
    postIds.add(p.id);
    mergedPosts.push(p);
  });
  state.communityPosts = mergedPosts;

  const localComments = parseLocalJson("sansbook.communityComments", []);
  const commentIds = new Set((remoteComments || []).map((c) => c.id));
  state.communityComments = [...(remoteComments || []), ...localComments.filter((c) => !commentIds.has(c.id))];

  if (isAdmin()) {
    let { data: usersList, error: listErr } = await supabaseClient.rpc("admin_list_members");
    if (listErr) {
      const fallback = await supabaseClient.rpc("admin_list_profiles");
      usersList = fallback.data;
    }
    state.remoteUsers = Array.isArray(usersList) ? usersList : [];
  } else {
    state.remoteUsers = [];
  }
}

async function loadState({ catalogPromise = null } = {}) {
  const [hasDisk, authRes] = await Promise.all([
    window.SansBookStorage.checkDiskServer(),
    supabaseClient ? supabaseClient.auth.getUser() : Promise.resolve({ data: null }),
    catalogPromise || Promise.resolve()
  ]);

  state.hasDiskServer = hasDisk;
  els.backendStatus.textContent = supabaseClient ? "Cloud Ready" : (hasDisk ? "Local + Disk" : "Local Mode");
  if (els.diskSyncStatus) {
    els.diskSyncStatus.textContent = supabaseClient ? "Supabase Cloud" : (hasDisk ? "Disk Repo" : "Local");
  }
  if (els.localDemoBox) {
    els.localDemoBox.classList.toggle("hidden", Boolean(supabaseClient));
  }
  if (els.resetDemoBtn) {
    els.resetDemoBtn.classList.toggle("hidden", Boolean(supabaseClient));
  }

  if (supabaseClient) {
    if (authRes?.data?.user) {
      state.user = authRes.data.user;
      await loadProfile();
    } else {
      state.user = { id: DEMO_ACCOUNTS.guest.id, email: DEMO_ACCOUNTS.guest.email };
      state.profile = { ...DEMO_ACCOUNTS.guest };
    }
    await loadRemoteData();
  } else {
    loadLocalUser();
    loadLocalData();
  }

  state.readerSize = Number(localStorage.getItem("sansbook.readerSize") || 17);
  state.readerViewMode = localStorage.getItem("sansbook.readerViewMode") || "2up";
  state.siteTheme = localStorage.getItem("sansbook.siteTheme") || "light";
  state.readerTheme = localStorage.getItem("sansbook.readerTheme") || (state.siteTheme === "dark" ? "dark" : "paper");
  state.currentBookId = localStorage.getItem(storageKey("currentBookId"));
  applySiteTheme();
  applyReaderAppearance();
  updateAccount();
}

function applySiteTheme() {
  const isDark = state.siteTheme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  if (els.siteThemeBtn) els.siteThemeBtn.textContent = isDark ? "Light" : "Night";
}

function applyReaderAppearance() {
  document.documentElement.style.setProperty("--reader-size", `${state.readerSize}px`);
  els.readerPane.classList.remove("theme-paper", "theme-sepia", "theme-dark");
  els.readerPane.classList.add(`theme-${state.readerTheme}`);
  els.readerThemeSelect.value = state.readerTheme;
  if (els.zoomLabel) {
    els.zoomLabel.textContent = `${Math.round((state.readerSize / 17) * 100)}%`;
  }
}

function updateAccount() {
  const role = currentRole();
  const name = state.profile?.display_name || state.profile?.phone || state.user?.email || "Guest";
  const accountCode = state.profile?.account_code || (isGuest() ? "SB-GUEST" : makeAccountCode(state.user?.id));
  const authed = !isGuest();

  els.accountLabel.textContent = isGuest() ? "Guest" : `${name} (${accountCode})`;
  els.openAuthBtn.textContent = isGuest() ? "Sign In" : "Account";
  els.logoutBtn.classList.toggle("hidden", isGuest());
  els.adminNavBtn.classList.toggle("hidden", !isAdmin());

  if (els.railUserName) {
    els.railUserName.textContent = isGuest() ? "Guest Visitor" : name;
    els.railUserRole.textContent = isGuest()
      ? "Role: Guest (Read & Upload Open)"
      : `ID: ${accountCode} • Role: ${role.toUpperCase()}${isAdmin() ? " • Admin Unlocked" : ""}`;
    els.railAuthBtn.textContent = isGuest() ? "Sign In (OTP)" : (isAdmin() ? "Admin Panel" : "My Account ID");
  }

  if (els.uploadRoleHint) {
    els.uploadRoleHint.textContent = isAdmin() ? "Instant Publish (Admin)" : "Open Upload";
  }

  els.accountProfileCard?.classList.toggle("hidden", !authed);
  els.authGuestContainer?.classList.toggle("hidden", authed);
  if (els.authCardHeading) els.authCardHeading.textContent = authed ? "Your Account & Particular ID" : "OTP Sign In";
  if (els.authModeBadge) els.authModeBadge.textContent = authed ? role.toUpperCase() : "Passwordless OTP";

  if (authed) {
    const contact = [state.profile?.email || (!String(state.user?.email || "").endsWith("@phone.sansbook.local") ? state.user?.email : ""), state.profile?.phone || state.user?.phone]
      .filter(Boolean)
      .join(" • ") || "Verified OTP Session";
    if (els.profileAccountCode) els.profileAccountCode.textContent = accountCode;
    if (els.profileSummaryName) els.profileSummaryName.textContent = `${name} (${role.toUpperCase()})`;
    if (els.profileSummaryContact) els.profileSummaryContact.textContent = contact;
    if (els.profilePasswordStatus) {
      els.profilePasswordStatus.textContent = state.profile?.has_password
        ? "Password Active — sign in with Particular ID / Email / Mobile + Password, or via OTP."
        : "No password set yet — you are using direct passwordless OTP login (create one below only if you want).";
    }
  }
}

function stopSpeech() {
  if ("speechSynthesis" in window && state.speaking) {
    window.speechSynthesis.cancel();
  }
  state.speaking = false;
  if (els.ttsBtn) els.ttsBtn.textContent = "Listen";
}

function setView(viewName) {
  let targetView = VALID_VIEWS.includes(viewName) ? viewName : "home";
  if (targetView !== "reader") stopSpeech();

  if (targetView === "admin" && !isAdmin()) {
    toast("Admin account required — sign in to auto-unlock Admin.");
  }

  els.views.forEach((view) => view.classList.toggle("active", view.id === `${targetView}View`));
  els.navBtns.forEach((btn) => btn.classList.toggle("active", btn.dataset.view === targetView));
  els.mainNavPills?.classList.remove("open");
  els.mobileNavToggle?.setAttribute("aria-expanded", "false");
  if (location.hash.replace("#", "") !== targetView) {
    location.hash = targetView;
  }
  if (targetView === "news" && !state.newsItems.length && !state.newsLoading) {
    syncResearchNews({ quiet: true });
  }
  if (targetView === "planner") {
    renderPlanner();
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
  const scope = els.searchScope ? els.searchScope.value : "all";
  const category = els.categoryFilter.value;
  const sort = els.sortFilter.value;

  const list = approvedBooks().filter((book) => {
    const inCategory = category === "all" || book.category === category;
    if (!inCategory) return false;
    if (!query) return true;

    if (scope === "title") return (book._titleLower ?? String(book.title || "").toLowerCase()).includes(query);
    if (scope === "author") return (book._authorLower ?? String(book.author || "").toLowerCase()).includes(query);

    if (book._searchFullText === null || book._searchFullText === undefined) {
      book._searchFullText = (book.chapters || normalizeChapters(book))
        .map((c) => `${c.title || ""} ${c.text || ""}`)
        .join(" ")
        .toLowerCase();
    }
    if (scope === "text") return book._searchFullText.includes(query);
    const meta = book._searchMeta ?? `${book.title} ${book.author} ${book.category} ${book.description}`.toLowerCase();
    return meta.includes(query) || book._searchFullText.includes(query);
  });

  if (sort === "views") list.sort((a, b) => (b.views || 0) - (a.views || 0));
  else if (sort === "downloads") list.sort((a, b) => (b.downloads || 0) - (a.downloads || 0));
  else if (sort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === "rating") list.sort((a, b) => getAverageRating(b.id).avg - getAverageRating(a.id).avg);
  return list;
}

const isSaved = (bookId) => state.library.includes(bookId);
const getShelf = (bookId) => (isSaved(bookId) ? state.shelves[bookId] || "want" : "");

function getProgressPct(book) {
  const prog = state.progress[book.id];
  if (!prog) return 0;
  const total = Math.max(1, book.chapters?.length || 1);
  if (typeof prog.percentage === "number" && prog.percentage > 0) return Math.min(100, prog.percentage);
  return Math.min(100, Math.round(((Number(prog.page || 0) + 1) / total) * 100));
}

const SECTION_ICONS = {
  Python: "🐍",
  "Machine Learning": "🤖",
  "Deep Learning & AI": "🧠",
  "Quantum Computing": "⚛️",
  "Novels & Classics": "📚",
  Poetry: "📜",
  Mystery: "🔍",
  "Science Fiction": "🚀",
  Philosophy: "🏛️",
  Fantasy: "✨",
  Presentations: "📊",
  "Programming & Tech": "💻",
  "Study & Notes": "📝",
  "PDF Library": "📄"
};

function renderMediaStrip(categories, countsByCat) {
  if (!els.mediaIconStrip) return;
  const selected = els.categoryFilter.value || "all";
  els.mediaIconStrip.innerHTML = "";

  const makePill = (icon, label, val, count) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `media-pill${selected === val ? " active" : ""}`;
    btn.innerHTML = `<span aria-hidden="true">${icon}</span><span>${escapeHtml(label)}</span><small>(${count})</small>`;
    btn.addEventListener("click", () => {
      els.categoryFilter.value = val;
      renderCategories();
      renderBooks();
    });
    return btn;
  };

  els.mediaIconStrip.append(makePill("📚", "All Texts", "all", approvedBooks().length));
  categories.forEach((cat) => {
    els.mediaIconStrip.append(makePill(SECTION_ICONS[cat] || "📖", cat, cat, countsByCat.get(cat) || 0));
  });
}

function renderSideRail(categories, groupedBooks) {
  if (!els.sectionTreeNav) return;
  const selected = els.categoryFilter.value || "all";
  const allApproved = approvedBooks();
  els.railTotalCount.textContent = `${allApproved.length} total`;
  els.sectionTreeNav.innerHTML = "";

  const allBtn = document.createElement("button");
  allBtn.type = "button";
  allBtn.className = `rail-section-btn${selected === "all" ? " active" : ""}`;
  allBtn.innerHTML = `<span>📚 All Sections</span><span>${allApproved.length}</span>`;
  allBtn.addEventListener("click", () => {
    els.categoryFilter.value = "all";
    renderCategories();
    renderBooks();
  });
  els.sectionTreeNav.append(allBtn);

  categories.forEach((cat) => {
    const booksInCat = groupedBooks.get(cat) || [];
    const group = document.createElement("div");
    group.className = "rail-section-group";

    const secBtn = document.createElement("button");
    secBtn.type = "button";
    secBtn.className = `rail-section-btn${selected === cat ? " active" : ""}`;
    secBtn.innerHTML = `<span>${SECTION_ICONS[cat] || "📖"} ${escapeHtml(cat)}</span><span>${booksInCat.length}</span>`;
    secBtn.addEventListener("click", () => {
      els.categoryFilter.value = cat;
      renderCategories();
      renderBooks();
    });

    const linksBox = document.createElement("div");
    linksBox.className = "rail-book-links";
    booksInCat.slice(0, 6).forEach((book) => {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "rail-book-link";
      link.textContent = `• ${book.title}`;
      link.title = `${book.title} — Click to read`;
      link.addEventListener("click", () => openReader(book.id));
      linksBox.append(link);
    });

    group.append(secBtn, linksBox);
    els.sectionTreeNav.append(group);
  });
}

function renderCategories() {
  const selected = els.categoryFilter.value || "all";
  const all = approvedBooks();
  const grouped = new Map();
  all.forEach((book) => {
    if (!grouped.has(book.category)) grouped.set(book.category, []);
    grouped.get(book.category).push(book);
  });
  const categories = [...grouped.keys()].sort();
  const countsByCat = new Map(categories.map((c) => [c, grouped.get(c).length]));

  els.categoryFilter.innerHTML = '<option value="all">All Sections</option>';
  els.categoryChips.innerHTML = "";

  const makeChip = (label, val) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip${selected === val ? " active" : ""}`;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      els.categoryFilter.value = val;
      renderCategories();
      renderBooks();
    });
    return chip;
  };

  els.categoryChips.append(makeChip("All", "all"));
  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    els.categoryFilter.append(option);
    els.categoryChips.append(makeChip(category, category));
  });
  els.categoryFilter.value = categories.includes(selected) ? selected : "all";

  renderMediaStrip(categories, countsByCat);
  renderSideRail(categories, grouped);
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
  els.continueMeta.textContent = `Section ${Number(prog.page || 0) + 1} of ${candidate.chapters.length} • ${pct}% complete`;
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
    `${pluralize(book.views || 0, "read")} • ${pluralize(book.downloads || 0, "download")}${ratingText}${shelfBadge}`;

  const progressBox = node.querySelector(".book-progress");
  const pct = getProgressPct(book);
  if (mode === "library" && pct > 0) {
    progressBox.classList.remove("hidden");
    progressBox.querySelector(".progress-fill").style.width = `${pct}%`;
  }

  const addBtn = node.querySelector(".add-btn");
  const readBtn = node.querySelector(".read-btn");
  const summaryBtn = node.querySelector(".summary-btn");
  const detailsBtn = node.querySelector(".details-btn");

  if (mode === "library") {
    addBtn.textContent = "Remove";
    addBtn.classList.add("secondary");
    addBtn.addEventListener("click", () => removeFromLibrary(book.id));
  } else {
    addBtn.textContent = isSaved(book.id) ? "Saved" : "Save";
    addBtn.disabled = isSaved(book.id);
    addBtn.addEventListener("click", () => addToLibrary(book.id));
  }

  readBtn.addEventListener("click", () => openReader(book.id));
  summaryBtn?.addEventListener("click", () => openBookDetails(book.id, index, { autoSummary: true }));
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
  const hasQuery = Boolean(els.searchInput.value.trim());
  const selectedCat = els.categoryFilter.value;
  const sortMode = els.sortFilter.value;

  els.bookGrid.innerHTML = "";
  if (els.sectionCollections) els.sectionCollections.innerHTML = "";

  const showGroupedSections = !hasQuery && selectedCat === "all" && sortMode === "featured" && els.sectionCollections;

  if (showGroupedSections && books.length) {
    els.sectionCollections.classList.remove("hidden");
    els.bookGrid.classList.add("hidden");

    const bySection = new Map();
    books.forEach((book) => {
      if (!bySection.has(book.category)) bySection.set(book.category, []);
      bySection.get(book.category).push(book);
    });

    const INITIAL_SECTION_CAP = 6;
    let colorIdx = 0;
    [...bySection.entries()].sort((a, b) => a[0].localeCompare(b[0])).forEach(([sectionName, items]) => {
      const expanded = state.expandedSections.has(sectionName);
      const visibleItems = expanded || items.length <= INITIAL_SECTION_CAP ? items : items.slice(0, INITIAL_SECTION_CAP);
      const box = document.createElement("section");
      box.className = "collection-group";
      box.innerHTML = `
        <div class="collection-group-head">
          <h3>${SECTION_ICONS[sectionName] || "📖"} ${escapeHtml(sectionName)}</h3>
          <div class="row-gap">
            ${items.length > INITIAL_SECTION_CAP ? `<button class="mini-btn ghost" type="button" data-action="expand-sec">${expanded ? "Show fewer" : `Show all ${items.length}`}</button>` : ""}
            <button class="mini-btn secondary" type="button" data-action="view-sec">View section (${items.length})</button>
          </div>
        </div>
        <div class="book-grid"></div>
      `;
      const expandBtn = box.querySelector('[data-action="expand-sec"]');
      if (expandBtn) {
        expandBtn.addEventListener("click", () => {
          if (state.expandedSections.has(sectionName)) state.expandedSections.delete(sectionName);
          else state.expandedSections.add(sectionName);
          renderBooks();
        });
      }
      box.querySelector('[data-action="view-sec"]').addEventListener("click", () => {
        els.categoryFilter.value = sectionName;
        renderCategories();
        renderBooks();
      });
      const grid = box.querySelector(".book-grid");
      visibleItems.forEach((book) => grid.append(makeBookCard(book, colorIdx++, "browse")));
      els.sectionCollections.append(box);
    });
  } else {
    if (els.sectionCollections) els.sectionCollections.classList.add("hidden");
    els.bookGrid.classList.remove("hidden");
    books.forEach((book, index) => els.bookGrid.append(makeBookCard(book, index, "browse")));
  }

  els.bookCount.textContent = pluralize(books.length, "item");
  els.heroRepoBadge.textContent = `${approvedBooks().length} public items live`;
  els.emptyHome.classList.toggle("hidden", books.length > 0);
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

// SECTION-WISE TEXT BUILDER
function renderSectionInputs() {
  if (!state.formSections.length) {
    state.formSections = [{ title: "Section 1", text: "" }];
  }
  els.sectionList.innerHTML = "";
  state.formSections.forEach((sec, idx) => {
    const card = document.createElement("div");
    card.className = "section-card";
    card.innerHTML = `
      <div class="section-card-head">
        <input type="text" class="sec-title-input" value="${escapeHtml(sec.title)}" placeholder="Section ${idx + 1} title" />
        ${state.formSections.length > 1 ? '<button class="mini-btn secondary sec-remove-btn" type="button">Remove</button>' : ""}
      </div>
      <textarea class="sec-text-input" rows="4" placeholder="Write or paste Section ${idx + 1} text...">${escapeHtml(sec.text)}</textarea>
    `;
    card.querySelector(".sec-title-input").addEventListener("input", (e) => {
      state.formSections[idx].title = e.target.value;
    });
    card.querySelector(".sec-text-input").addEventListener("input", (e) => {
      state.formSections[idx].text = e.target.value;
    });
    card.querySelector(".sec-remove-btn")?.addEventListener("click", () => {
      state.formSections.splice(idx, 1);
      renderSectionInputs();
    });
    els.sectionList.append(card);
  });
}

function buildRepositoryTree(container, countEl, booksList, allowManage = false) {
  container.innerHTML = "";
  const grouped = new Map();
  booksList.forEach((book) => {
    const folder = book.folder_path || "repository/general";
    if (!grouped.has(folder)) grouped.set(folder, []);
    grouped.get(folder).push(book);
  });

  countEl.textContent = String(grouped.size);
  if (!grouped.size) {
    container.innerHTML = '<div class="empty-inline">No folders yet. Upload a book or file to create one!</div>';
    return;
  }

  [...grouped.entries()].sort((a, b) => a[0].localeCompare(b[0])).forEach(([folderPath, items]) => {
    const folderEl = document.createElement("div");
    folderEl.className = "repo-folder";
    folderEl.innerHTML = `
      <div class="repo-folder-head">
        <span>${escapeHtml(folderPath)}/</span>
        <span>${pluralize(items.length, "item")}</span>
      </div>
      <div class="repo-file-list"></div>
    `;
    const listEl = folderEl.querySelector(".repo-file-list");

    items.forEach((book) => {
      const canModify = allowManage && (isAdmin() || book.owner_id === currentUserId() || getGuestUploadIds().includes(book.id));
      const row = document.createElement("div");
      row.className = "repo-file-row";
      const badgeCls = book.status === "approved" ? "badge-approved" : book.status === "rejected" ? "badge-rejected" : "badge-pending";
      row.innerHTML = `
        <div class="repo-file-meta">
          <strong>${escapeHtml(book.title)} <span class="badge ${badgeCls}">${escapeHtml(book.status)}</span></strong>
          <small>${escapeHtml(book.file_name || `${window.SansBookParser.slugify(book.title)}.txt`)} • ${pluralize(book.chapters.length, "section")} • ${escapeHtml(book.category)}</small>
        </div>
        <div class="button-row">
          <button class="mini-btn" type="button" data-act="read">Read</button>
          <button class="mini-btn secondary" type="button" data-act="download">Download</button>
          ${canModify ? '<button class="mini-btn secondary" type="button" data-act="edit">Edit</button>' : ""}
          ${canModify ? '<button class="mini-btn danger" type="button" data-act="delete">Delete</button>' : ""}
        </div>
      `;
      row.querySelector('[data-act="read"]').addEventListener("click", () => openReader(book.id));
      row.querySelector('[data-act="download"]').addEventListener("click", () => downloadBook(book.id));
      row.querySelector('[data-act="edit"]')?.addEventListener("click", () => editBook(book.id));
      row.querySelector('[data-act="delete"]')?.addEventListener("click", () => deleteBook(book.id));
      listEl.append(row);
    });
    container.append(folderEl);
  });
}

function renderAuthor() {
  if (!els.bookForm.dataset.editId && !els.bookAuthor.value.trim() && !isGuest()) {
    els.bookAuthor.value = state.profile?.display_name || "";
  }

  const guestIds = new Set(getGuestUploadIds());
  const mine = state.books.filter((book) =>
    isGuest()
      ? guestIds.has(book.id) || book.owner_id === "guest"
      : book.owner_id === currentUserId() || guestIds.has(book.id)
  );

  els.authorBooks.innerHTML = "";
  els.authorBookCount.textContent = String(mine.length);
  if (!mine.length) {
    els.authorBooks.innerHTML = '<div class="empty-inline">No uploads yet. Write sections on the left or drop a file!</div>';
  }
  mine.forEach((book) => {
    const badgeCls = book.status === "approved" ? "badge-approved" : book.status === "rejected" ? "badge-rejected" : "badge-pending";
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book.title)} <span class="badge ${badgeCls}">${escapeHtml(book.status)}</span></strong>
      <span>${pluralize(book.chapters.length, "section")} • ${escapeHtml(book.category)}</span>
      <div class="button-row">
        <button class="mini-btn" type="button" data-action="read">Read</button>
        <button class="mini-btn secondary" type="button" data-action="edit">Edit</button>
        <button class="mini-btn danger" type="button" data-action="delete">Delete</button>
      </div>
    `;
    item.querySelector('[data-action="read"]').addEventListener("click", () => openReader(book.id));
    item.querySelector('[data-action="edit"]').addEventListener("click", () => editBook(book.id));
    item.querySelector('[data-action="delete"]').addEventListener("click", () => deleteBook(book.id));
    els.authorBooks.append(item);
  });

  buildRepositoryTree(els.authorRepoTree, els.authorFolderCount, mine, true);
}

function maskPhone(phone) {
  const clean = String(phone || "").trim();
  if (!clean) return "";
  if (state.showPrivatePhone) return clean;
  if (clean.length <= 4) return "••••";
  return `${clean.slice(0, 3)}${"•".repeat(Math.max(4, clean.length - 7))}${clean.slice(-4)}`;
}

function renderAdmin() {
  const admin = isAdmin();
  els.adminGate.classList.toggle("hidden", admin);
  els.adminContent.classList.toggle("hidden", !admin);
  if (!admin) return;

  const adminName = state.profile?.display_name || "Admin";
  const adminCode = state.profile?.account_code || makeAccountCode(state.user?.id);
  const adminPhone = maskPhone(state.profile?.phone || state.user?.phone || "");
  if (els.adminWelcomeHeading) els.adminWelcomeHeading.textContent = `Admin Control Center — ${adminName}`;
  if (els.adminIdentityMeta) {
    els.adminIdentityMeta.textContent = [`ID: ${adminCode}`, adminPhone ? `Private Mobile: ${adminPhone}` : "", "Full Add/Remove Control"]
      .filter(Boolean)
      .join(" • ");
  }
  if (els.toggleAdminPhoneBtn) {
    els.toggleAdminPhoneBtn.textContent = state.showPrivatePhone ? "Hide Private Contact" : "Show Private Contact";
  }

  const pending = state.books.filter((book) => book.status === "pending");
  els.pendingBooks.innerHTML = "";
  els.pendingCount.textContent = `${pending.length} pending`;
  if (!pending.length) {
    els.pendingBooks.innerHTML = '<div class="empty-inline">No pending submissions.</div>';
  }
  pending.forEach((book) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book.title)}</strong>
      <span>${escapeHtml(book.author)} • ${escapeHtml(book.category)} • ${pluralize(book.chapters.length, "section")}</span>
      <div class="button-row">
        <button class="mini-btn secondary" type="button" data-action="preview">Preview</button>
        <button class="mini-btn" type="button" data-action="approve">Approve</button>
        <button class="mini-btn danger" type="button" data-action="reject">Reject</button>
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
        <button class="mini-btn danger" type="button" data-action="takedown">Takedown</button>
        <button class="mini-btn secondary" type="button" data-action="dismiss">Dismiss</button>
      </div>
    `;
    item.querySelector('[data-action="takedown"]').addEventListener("click", () => resolveReport(report.id, true));
    item.querySelector('[data-action="dismiss"]').addEventListener("click", () => resolveReport(report.id, false));
    els.adminReportList.append(item);
  });

  // Users & Role Hierarchy
  els.adminUserList.innerHTML = "";
  if (supabaseClient) {
    els.adminUserCount.textContent = pluralize(state.remoteUsers.length, "user");
    if (!state.remoteUsers.length) {
      els.adminUserList.innerHTML = '<div class="empty-inline">No users found.</div>';
    }
    state.remoteUsers.forEach((profile) => {
      const row = document.createElement("div");
      row.className = "list-item";
      const contactParts = [
        profile.account_code ? `ID: ${escapeHtml(profile.account_code)}` : "",
        profile.email && !String(profile.email).endsWith("@phone.sansbook.local") ? escapeHtml(profile.email) : "",
        profile.phone ? `Mob: ${escapeHtml(maskPhone(profile.phone))}` : "",
        `Role: <b>${escapeHtml(profile.role)}</b>`
      ].filter(Boolean);
      const isSelf = currentUserId() === profile.id;
      row.innerHTML = `
        <strong>${escapeHtml(profile.display_name || profile.email || profile.phone)}</strong>
        <span>${contactParts.join(" • ")}</span>
        <div class="button-row">
          <select aria-label="Change role">
            <option value="reader" ${profile.role === "reader" ? "selected" : ""}>reader (Level 1)</option>
            <option value="author" ${profile.role === "author" ? "selected" : ""}>author (Level 2)</option>
            <option value="admin" ${profile.role === "admin" ? "selected" : ""}>admin (Level 3)</option>
          </select>
          ${!isSelf ? '<button class="mini-btn danger" type="button" data-action="remove-user">Remove</button>' : '<span class="badge badge-approved">You</span>'}
        </div>
      `;
      row.querySelector("select").addEventListener("change", async (event) => {
        const nextRole = event.target.value;
        const { error } = await supabaseClient.rpc("admin_set_user_role", {
          target_user_id: profile.id,
          new_role: nextRole
        });
        if (error) return toast(`Role update failed: ${error.message}`);
        profile.role = nextRole;
        if (currentUserId() === profile.id) state.profile.role = nextRole;
        renderAll();
        toast(`Updated ${profile.display_name} to ${nextRole}`);
      });
      row.querySelector('[data-action="remove-user"]')?.addEventListener("click", () => handleAdminDeleteMember(profile));
      els.adminUserList.append(row);
    });
  } else {
    const usersMap = getLocalUsersMap();
    const entries = Object.values(usersMap);
    els.adminUserCount.textContent = pluralize(entries.length, "user");
    entries.forEach(({ user, profile }) => {
      const row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML = `
        <strong>${escapeHtml(profile.display_name || user.email)}</strong>
        <span>${escapeHtml(user.email)} • Role: <b>${escapeHtml(profile.role)}</b></span>
        <select aria-label="Change role">
          <option value="guest" ${profile.role === "guest" ? "selected" : ""}>guest (Level 0)</option>
          <option value="reader" ${profile.role === "reader" ? "selected" : ""}>reader (Level 1)</option>
          <option value="author" ${profile.role === "author" ? "selected" : ""}>author (Level 2)</option>
          <option value="admin" ${profile.role === "admin" ? "selected" : ""}>admin (Level 3)</option>
        </select>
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
  }

  buildRepositoryTree(els.adminRepoTree, els.adminRepoCount, state.books, true);

  els.adminCatalogCount.textContent = pluralize(state.books.length, "book");
  els.adminAllBooks.innerHTML = "";
  state.books.forEach((book) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `
      <strong>${escapeHtml(book.title)}</strong>
      <span>${escapeHtml(book.author)} • ${escapeHtml(book.status)} • ${pluralize(book.views || 0, "read")}</span>
      <div class="button-row">
        <button class="mini-btn secondary" type="button" data-action="read">Read</button>
        ${book.status !== "approved" ? '<button class="mini-btn" type="button" data-action="approve">Approve</button>' : ""}
        ${book.status !== "rejected" ? '<button class="mini-btn secondary" type="button" data-action="reject">Reject</button>' : ""}
        <button class="mini-btn danger" type="button" data-action="delete">Delete</button>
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
    els.reportList.innerHTML = '<div class="empty-inline">No reports submitted yet.</div>';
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

function renderFeaturedCovers(forceReshuffle = false) {
  if (!els.featuredCoversStage) return;
  const pool = approvedBooks();
  if (!pool.length) {
    els.featuredCoversStage.innerHTML = "";
    return;
  }

  if (forceReshuffle || !state.featuredCovers.length) {
    const mode = state.featuredCoverMode || "random";
    const targetCount = mode === "random"
      ? (1 + Math.floor(Math.random() * 5))
      : Math.min(5, Math.max(1, Number(mode) || 5));

    const shuffled = [...pool];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    state.featuredCoverCount = Math.min(targetCount, shuffled.length);
    state.featuredCovers = shuffled.slice(0, state.featuredCoverCount);
  }

  if (els.featuredCoverBadge) {
    els.featuredCoverBadge.textContent = `Featured Front Covers (${state.featuredCovers.length} of 1–5 Random)`;
  }

  els.featuredCoversStage.innerHTML = "";
  state.featuredCovers.forEach((book, idx) => {
    const [a, b] = coverPairs[idx % coverPairs.length];
    const card = document.createElement("button");
    card.type = "button";
    card.className = "featured-cover-card";
    card.style.setProperty("--cover-a", a);
    card.style.setProperty("--cover-b", b);
    card.title = `${book.title} by ${book.author} — Click to read`;
    card.innerHTML = `
      <div class="fc-top">
        <span>${escapeHtml(book.category)}</span>
        <span>${escapeHtml((book.doc_format || "book").toUpperCase())}</span>
      </div>
      <strong class="fc-title">${escapeHtml(book.title)}</strong>
      <div class="fc-bottom">
        <span class="fc-author">${escapeHtml(book.author)}</span>
        <span class="fc-pill">Read Front Cover →</span>
      </div>
    `;
    card.addEventListener("click", () => openReader(book.id));
    els.featuredCoversStage.append(card);
  });
}

function renderNavBookStrip() {
  if (!els.navBookStrip) return;
  const popular = approvedBooks()
    .slice()
    .sort((a, b) => ((b.downloads || 0) * 3 + (b.views || 0)) - ((a.downloads || 0) * 3 + (a.views || 0)))
    .slice(0, 4);

  els.navBookStrip.innerHTML = "";
  popular.forEach((book, idx) => {
    const [a, b] = coverPairs[idx % coverPairs.length];
    const fmt = String(book.doc_format || "book").toUpperCase().slice(0, 4);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "nav-book-thumb";
    btn.title = `${book.title} (${book.downloads || 0} downloads) — Click to read`;
    btn.innerHTML = `
      <span class="nav-book-mini-cover" style="--cover-a:${a};--cover-b:${b};">${escapeHtml(fmt)}</span>
      <span class="nav-book-thumb-meta">
        <strong>${escapeHtml(book.title)}</strong>
        <small>↓ ${Number(book.downloads || 0).toLocaleString()}</small>
      </span>
    `;
    btn.addEventListener("click", () => openReader(book.id));
    els.navBookStrip.append(btn);
  });
}

let deferredRenderTimer = null;
function renderAll({ immediateAll = false } = {}) {
  updateAccount();
  renderNavBookStrip();
  renderFeaturedCovers(false);
  renderCategories();
  renderContinueReading();
  renderBooks();

  const renderSecondaryViews = () => {
    renderLibrary();
    renderAuthor();
    renderAdmin();
    renderLegal();
    renderStats();
    renderNews();
    renderPlanner();
  };

  if (immediateAll) {
    renderSecondaryViews();
  } else {
    clearTimeout(deferredRenderTimer);
    deferredRenderTimer = setTimeout(renderSecondaryViews, 35);
  }
}

async function addToLibrary(bookId, shelf = "want") {
  if (!isSaved(bookId)) state.library.push(bookId);
  state.shelves[bookId] = shelf;
  if (supabaseClient && !isGuest()) {
    await supabaseClient.from("library_items").upsert({ user_id: state.user.id, book_id: bookId, shelf }, { onConflict: "user_id,book_id" });
  }
  saveLocalData();
  renderAll();
  if (state.currentBookId === bookId) updateReaderHeaderButtons();
  toast("Saved to My Shelf");
}

async function setBookShelf(bookId, shelf) {
  if (!shelf) return removeFromLibrary(bookId);
  await addToLibrary(bookId, shelf);
}

async function removeFromLibrary(bookId) {
  state.library = state.library.filter((id) => id !== bookId);
  delete state.shelves[bookId];
  if (supabaseClient && !isGuest()) {
    await supabaseClient.from("library_items").delete().eq("user_id", state.user.id).eq("book_id", bookId);
  }
  saveLocalData();
  renderAll();
  if (state.currentBookId === bookId) updateReaderHeaderButtons();
  toast("Removed from My Shelf");
}

async function updateBookStatus(bookId, status) {
  if (!isAdmin()) return toast("Admin account required");
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  book.status = status;
  if (supabaseClient) {
    const { error } = await supabaseClient.from("books").update({ status }).eq("id", bookId);
    if (error) return toast(`Update failed: ${error.message}`);
    await loadRemoteData();
  } else {
    saveLocalData();
  }
  renderAll();
  toast(`Book ${status}`);
}

async function deleteBook(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  const isOwner = book.owner_id === currentUserId() || getGuestUploadIds().includes(book.id);
  if (!isAdmin() && !isOwner) return toast("Not authorized to delete this book");

  state.books = state.books.filter((item) => item.id !== bookId);
  state.library = state.library.filter((id) => id !== bookId);
  delete state.shelves[bookId];
  if (state.currentBookId === bookId) state.currentBookId = null;

  const guestUploads = parseLocalJson("sansbook.guestUploads", []).filter((b) => b.id !== bookId);
  localStorage.setItem("sansbook.guestUploads", JSON.stringify(guestUploads));
  localStorage.setItem("sansbook.guestUploadIds", JSON.stringify(getGuestUploadIds().filter((id) => id !== bookId)));

  await window.SansBookStorage.deleteFileBlob(bookId, book.file_url);
  if (supabaseClient) {
    if (book.storage_path) {
      await supabaseClient.storage.from(config.storageBucket || "ebooks").remove([book.storage_path]);
    }
    if (isAdmin() || (hasRole("reader") && book.owner_id === currentUserId())) {
      await supabaseClient.from("books").delete().eq("id", bookId);
    }
    await loadRemoteData();
  } else {
    saveLocalData();
  }
  renderAll();
  toast("Deleted");
}

async function resolveReport(reportId, takedownBook) {
  if (!isAdmin()) return toast("Admin account required");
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
  toast(takedownBook ? "Book taken down" : "Report dismissed");
}

function resetBookForm() {
  els.bookForm.reset();
  delete els.bookForm.dataset.editId;
  state.pendingUploadAnalysis = null;
  state.pendingUploadFile = null;
  state.formSections = [{ title: "Section 1", text: "" }];
  renderSectionInputs();
  els.autoDetectBox.classList.add("hidden");
  els.bookFormHeading.textContent = "Upload Book (Section-Wise)";
  els.bookSubmitBtn.textContent = "Upload Book";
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
  state.formSections = normalizeChapters(book).map((ch, idx) => ({
    title: ch.title || `Section ${idx + 1}`,
    text: ch.text || ""
  }));
  renderSectionInputs();
  els.rightsCheck.checked = true;
  els.bookForm.dataset.editId = bookId;
  els.bookFormHeading.textContent = "Edit Book";
  els.bookSubmitBtn.textContent = "Save Changes";
  els.cancelEditBtn.classList.remove("hidden");
  setView("author");
  els.bookForm.scrollIntoView({ behavior: "smooth", block: "start" });
  toast("Loaded into editor");
}

function buildHighlightedHtml(rawText, pageHighlights) {
  let html = escapeHtml(rawText);
  const snippets = [...new Set(pageHighlights.map((h) => h.text).filter(Boolean))]
    .sort((a, b) => b.length - a.length);
  snippets.forEach((snippet) => {
    const escaped = escapeHtml(snippet);
    if (escaped && html.includes(escaped)) {
      html = html.split(escaped).join(`<mark class="inline-highlight">${escaped}</mark>`);
    }
  });
  return html;
}

function renderMarkdownHtml(rawText, pageHighlights) {
  const lines = String(rawText || "").split(/\r?\n/);
  const out = [];
  let inList = false;
  const formatInline = (line) =>
    buildHighlightedHtml(line, pageHighlights)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
      .replace(/\*([^*]+)\*/g, "<em>$1</em>");

  lines.forEach((line) => {
    if (/^\s*[-*]\s+/.test(line)) {
      if (!inList) { out.push("<ul>"); inList = true; }
      out.push(`<li>${formatInline(line.replace(/^\s*[-*]\s+/, ""))}</li>`);
      return;
    }
    if (inList) { out.push("</ul>"); inList = false; }
    if (/^###\s+/.test(line)) out.push(`<h3>${formatInline(line.replace(/^###\s+/, ""))}</h3>`);
    else if (/^##\s+/.test(line)) out.push(`<h2>${formatInline(line.replace(/^##\s+/, ""))}</h2>`);
    else if (/^#\s+/.test(line)) out.push(`<h1>${formatInline(line.replace(/^#\s+/, ""))}</h1>`);
    else if (line.trim()) out.push(`<p>${formatInline(line)}</p>`);
  });
  if (inList) out.push("</ul>");
  return out.join("");
}

function updateReaderHeaderButtons() {
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (!book) return;
  els.readerSaveBtn.textContent = isSaved(book.id) ? "Saved" : "Save";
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
  const notesHtml = slide.notes ? `<div class="slide-notes"><strong>Notes:</strong> ${escapeHtml(slide.notes)}</div>` : "";
  card.innerHTML = `
    <div class="slide-header">
      <span class="badge badge-info">Slide ${slide.number || 1}</span>
      <small>Built-in Slide Viewer</small>
    </div>
    <h2 class="slide-title">${buildHighlightedHtml(slide.title || chapter.title, pageHighlights)}</h2>
    ${bulletsHtml}
    ${imagesHtml}
    ${notesHtml}
  `;
  return card;
}

function buildBookReaderPageElement(book, chapter, pageIndex, totalPages) {
  const pageEl = document.createElement("div");
  pageEl.className = "br-page";
  const pageHighlights = state.highlights.filter(
    (item) => item.book_id === book.id && Number(item.page || 0) === pageIndex
  );

  const head = document.createElement("div");
  head.className = "br-page-head";
  head.innerHTML = `<span>${escapeHtml(book.title)}</span><span>${escapeHtml(chapter.title || `Section ${pageIndex + 1}`)}</span>`;

  const body = document.createElement("div");
  if (chapter.slide) {
    body.className = "br-page-body";
    body.append(renderSlideCard(chapter, pageHighlights));
  } else if (book.doc_format === "md") {
    body.className = "br-page-body md-body";
    body.innerHTML = renderMarkdownHtml(chapter.text || "", pageHighlights);
  } else {
    body.className = "br-page-body";
    body.innerHTML = buildHighlightedHtml(chapter.text || "", pageHighlights);
  }

  const foot = document.createElement("div");
  foot.className = "br-page-foot";
  foot.textContent = `Page ${pageIndex + 1} of ${totalPages}`;

  pageEl.append(head, body, foot);
  return pageEl;
}

function updateBookReaderModeButtons() {
  const mode = state.readerViewMode || "2up";
  if (els.mode1UpBtn) els.mode1UpBtn.classList.toggle("active-mode", mode === "1up");
  if (els.mode2UpBtn) els.mode2UpBtn.classList.toggle("active-mode", mode === "2up");
  if (els.modeThumbBtn) els.modeThumbBtn.classList.toggle("active-mode", mode === "thumb");
}

async function renderReaderBook(book) {
  stopSpeech();
  if (state.activeBlobUrl) {
    URL.revokeObjectURL(state.activeBlobUrl);
    state.activeBlobUrl = null;
  }

  const chapters = normalizeChapters(book);
  state.currentPage = Math.max(0, Math.min(state.currentPage, chapters.length - 1));
  const pct = Math.round(((state.currentPage + 1) / chapters.length) * 100);
  const remainingWords = chapters.slice(state.currentPage).reduce((sum, ch) => sum + String(ch.text || "").trim().split(/\s+/).filter(Boolean).length, 0);
  const minsLeft = Math.max(1, Math.ceil(remainingWords / 200));

  els.readerFormatBadge.textContent = `SBooks Reader • ${(book.doc_format || "text").toUpperCase()} • ${book.category}`;
  els.readerTitle.textContent = book.title;
  els.readerMeta.textContent = `${book.author} • Page ${state.currentPage + 1} of ${chapters.length} (${pct}%) • ~${minsLeft} min left`;
  els.readerProgressBar.style.width = `${pct}%`;
  els.readerPane.innerHTML = "";
  els.chapterList.innerHTML = "";
  updateReaderHeaderButtons();
  updateBookReaderModeButtons();

  if (els.pageScrubber) {
    els.pageScrubber.min = "1";
    els.pageScrubber.max = String(chapters.length);
    els.pageScrubber.value = String(state.currentPage + 1);
  }

  chapters.forEach((item, index) => {
    const button = document.createElement("button");
    button.className = index === state.currentPage ? "secondary chapter-btn active-chip" : "secondary chapter-btn";
    button.type = "button";
    button.textContent = `${index + 1}. ${item.title || `Section ${index + 1}`}`;
    button.addEventListener("click", () => {
      state.currentPage = index;
      if (state.readerViewMode === "thumb") state.readerViewMode = "2up";
      renderReaderBook(book);
      saveProgress();
    });
    els.chapterList.append(button);
  });

  const isPdf = book.doc_format === "pdf";
  els.readerStageWrap?.classList.toggle("is-pdf-mode", isPdf);
  if (!isPdf && book.file_url) {
    const extBar = document.createElement("div");
    extBar.className = "pdf-toolbar";
    extBar.innerHTML = `<span>Official Edition (${escapeHtml(book.license || "Open Access")})</span><a class="mini-btn secondary" href="${escapeHtml(book.file_url)}" target="_blank" rel="noopener">Open Full PDF / Source ↗</a>`;
    els.readerPane.append(extBar);
  }
  if (isPdf) {
    if (els.brPageIndicator) els.brPageIndicator.textContent = `PDF Page ${state.currentPage + 1}`;
    const isLocalDiskUrl = typeof book.file_url === "string" && book.file_url.startsWith("/repository/");
    const canUseDiskUrl = isLocalDiskUrl && ["127.0.0.1", "localhost"].includes(window.location.hostname);
    let pdfSrc = (!isLocalDiskUrl || canUseDiskUrl) ? (book.file_url || book.file_data || null) : null;
    if (!pdfSrc) {
      const blobUrl = await window.SansBookStorage.getFileObjectUrl(book.id);
      if (blobUrl) {
        state.activeBlobUrl = blobUrl;
        pdfSrc = blobUrl;
      }
    }
    if (pdfSrc) {
      const bar = document.createElement("div");
      bar.className = "pdf-toolbar";
      bar.innerHTML = `<span>PDF Document • Fit Width</span><a class="mini-btn secondary" href="${escapeHtml(pdfSrc)}" target="_blank" rel="noopener">Open Full PDF ↗</a>`;
      const iframe = document.createElement("iframe");
      const hashSep = pdfSrc.includes("#") ? "&" : "#";
      iframe.src = `${pdfSrc}${hashSep}page=${state.currentPage + 1}&navpanes=0&view=FitH&toolbar=1`;
      iframe.title = book.title;
      els.readerPane.append(bar, iframe);
    } else {
      els.readerPane.innerHTML = '<div class="empty-state"><h3>PDF file unavailable</h3><p>Re-upload the PDF file to preview inline.</p></div>';
    }
  } else if (state.readerViewMode === "thumb") {
    if (els.brPageIndicator) els.brPageIndicator.textContent = `Thumbnails (${chapters.length} pages)`;
    const grid = document.createElement("div");
    grid.className = "br-thumbs-grid";
    chapters.forEach((ch, idx) => {
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = `br-thumb-card${idx === state.currentPage ? " active" : ""}`;
      thumb.innerHTML = `
        <div>
          <span class="br-thumb-num">Page ${idx + 1}</span>
          <strong>${escapeHtml(ch.title || `Section ${idx + 1}`)}</strong>
          <p>${escapeHtml(String(ch.text || "").slice(0, 180))}</p>
        </div>
        <small>Click to read</small>
      `;
      thumb.addEventListener("click", () => {
        state.currentPage = idx;
        state.readerViewMode = "2up";
        localStorage.setItem("sansbook.readerViewMode", state.readerViewMode);
        renderReaderBook(book);
        saveProgress();
      });
      grid.append(thumb);
    });
    els.readerPane.append(grid);
  } else if (state.readerViewMode === "1up" || chapters.length === 1) {
    if (els.brPageIndicator) els.brPageIndicator.textContent = `Page ${state.currentPage + 1} of ${chapters.length}`;
    const spread = document.createElement("div");
    spread.className = "br-spread single";
    spread.append(buildBookReaderPageElement(book, chapters[state.currentPage], state.currentPage, chapters.length));
    els.readerPane.append(spread);
  } else {
    // Classic Archive.org Two-Page Book Spread
    const leftIdx = Math.floor(state.currentPage / 2) * 2;
    const rightIdx = leftIdx + 1;
    if (els.brPageIndicator) {
      els.brPageIndicator.textContent = rightIdx < chapters.length
        ? `Pages ${leftIdx + 1}-${rightIdx + 1} of ${chapters.length}`
        : `Page ${leftIdx + 1} of ${chapters.length}`;
    }
    const spread = document.createElement("div");
    spread.className = "br-spread";
    spread.append(buildBookReaderPageElement(book, chapters[leftIdx], leftIdx, chapters.length));
    if (rightIdx < chapters.length) {
      spread.append(buildBookReaderPageElement(book, chapters[rightIdx], rightIdx, chapters.length));
    } else {
      const blank = document.createElement("div");
      blank.className = "br-page br-page-blank";
      blank.innerHTML = "<span>End of Book</span>";
      spread.append(blank);
    }
    els.readerPane.append(spread);
  }

  renderReaderSide();
  renderReaderSearch(book);
}

function renderReaderSearch(book) {
  const query = els.readerSearchInput.value.trim().toLowerCase();
  els.readerSearchResults.innerHTML = "";
  if (els.readerSearchResultsWrap) {
    els.readerSearchResultsWrap.classList.toggle("hidden", !query);
  }
  if (!query || !book) return;
  const matches = [];
  normalizeChapters(book).forEach((ch, idx) => {
    const text = String(ch.text || "");
    const pos = text.toLowerCase().indexOf(query);
    if (pos !== -1) {
      const snippet = text.slice(Math.max(0, pos - 20), pos + query.length + 36).replace(/\s+/g, " ");
      matches.push({ idx, snippet });
    }
  });
  if (!matches.length) {
    els.readerSearchResults.innerHTML = '<div class="empty-inline">No matches found.</div>';
    return;
  }
  if (els.readerDrawer && els.readerDrawer.classList.contains("collapsed")) {
    els.readerDrawer.classList.remove("collapsed");
  }
  matches.forEach((m) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary chapter-btn";
    btn.textContent = `P.${m.idx + 1}: ...${m.snippet}...`;
    btn.addEventListener("click", () => {
      state.currentPage = m.idx;
      if (state.readerViewMode === "thumb") state.readerViewMode = "2up";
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
  if (isSaved(bookId) && getShelf(bookId) === "want") state.shelves[bookId] = "reading";
  saveLocalData();
  renderAll();
  resetReaderAiPanel(book);
  if (els.readerDrawer) {
    els.readerDrawer.classList.toggle("collapsed", window.innerWidth < 1024);
  }
  setView("reader");
  await renderReaderBook(book);
  if (supabaseClient && book.status === "approved" && /^[0-9a-f-]{36}$/i.test(String(bookId))) {
    Promise.resolve(supabaseClient.rpc("increment_book_views", { book_uuid: bookId })).catch(() => {});
  }
  if (/^[0-9a-f-]{36}$/i.test(String(bookId))) {
    saveProgress(false).catch(() => {});
  }
}

function createSideEntry({ label, highlight = false, onJump, onDelete }) {
  const row = document.createElement("div");
  row.className = `mini-item${highlight ? " highlight" : ""}`;
  row.innerHTML = '<div class="mini-row"><button type="button" class="mini-link"></button><button type="button" class="mini-del" aria-label="Delete">×</button></div>';
  const jumpBtn = row.querySelector(".mini-link");
  jumpBtn.textContent = label;
  jumpBtn.addEventListener("click", onJump);
  row.querySelector(".mini-del").addEventListener("click", onDelete);
  return row;
}

function renderReaderSide() {
  const bookId = state.currentBookId;
  const book = state.books.find((item) => item.id === bookId);
  els.bookmarkList.innerHTML = "";
  els.highlightList.innerHTML = "";
  els.noteList.innerHTML = "";

  const bookBookmarks = state.bookmarks.filter((item) => item.book_id === bookId);
  if (!bookBookmarks.length) els.bookmarkList.innerHTML = '<div class="empty-inline">None yet.</div>';
  bookBookmarks.forEach((item) => {
    const idx = Number(item.page || 0);
    els.bookmarkList.append(createSideEntry({
      label: `Section ${idx + 1}`,
      onJump: () => { if (!book) return; state.currentPage = idx; renderReaderBook(book); saveProgress(); },
      onDelete: () => deleteBookmark(item.id)
    }));
  });

  const bookHighlights = state.highlights.filter((item) => item.book_id === bookId);
  if (!bookHighlights.length) els.highlightList.innerHTML = '<div class="empty-inline">Select text & click Highlight.</div>';
  bookHighlights.forEach((item) => {
    const idx = Number(item.page || 0);
    els.highlightList.append(createSideEntry({
      label: `S.${idx + 1}: "${item.text}"`,
      highlight: true,
      onJump: () => { if (!book) return; state.currentPage = idx; renderReaderBook(book); saveProgress(); },
      onDelete: () => deleteHighlight(item.id)
    }));
  });

  const bookNotes = state.notes.filter((item) => item.book_id === bookId);
  if (!bookNotes.length) els.noteList.innerHTML = '<div class="empty-inline">None yet.</div>';
  bookNotes.forEach((item) => {
    const idx = Number(item.page || 0);
    els.noteList.append(createSideEntry({
      label: `S.${idx + 1}: ${item.note}`,
      onJump: () => { if (!book) return; state.currentPage = idx; renderReaderBook(book); saveProgress(); },
      onDelete: () => deleteNote(item.id)
    }));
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
  if (isSaved(state.currentBookId) && pct >= 100) state.shelves[state.currentBookId] = "finished";
  if (supabaseClient && !isGuest()) {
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
  const existing = state.bookmarks.find((item) => item.book_id === state.currentBookId && Number(item.page || 0) === state.currentPage);
  if (existing) {
    await deleteBookmark(existing.id);
    return toast("Bookmark removed");
  }
  const payload = { id: crypto.randomUUID(), user_id: currentUserId(), book_id: state.currentBookId, page: state.currentPage, created_at: new Date().toISOString() };
  state.bookmarks.push(payload);
  if (supabaseClient && !isGuest()) await supabaseClient.from("bookmarks").insert(payload);
  saveLocalData();
  renderReaderSide();
  renderLibrary();
  toast("Bookmark saved");
}

async function deleteBookmark(id) {
  state.bookmarks = state.bookmarks.filter((item) => item.id !== id);
  if (supabaseClient && !isGuest()) await supabaseClient.from("bookmarks").delete().eq("id", id);
  saveLocalData();
  renderReaderSide();
  renderLibrary();
}

async function addHighlight() {
  if (!state.currentBookId) return toast("Open a book first");
  const selected = String(window.getSelection()).trim();
  if (!selected) return toast("Select text first");
  const snippet = selected.slice(0, 300);
  if (state.highlights.some((item) => item.book_id === state.currentBookId && Number(item.page || 0) === state.currentPage && item.text === snippet)) {
    return toast("Already highlighted");
  }
  const payload = { id: crypto.randomUUID(), user_id: currentUserId(), book_id: state.currentBookId, page: state.currentPage, text: snippet, created_at: new Date().toISOString() };
  state.highlights.push(payload);
  if (supabaseClient && !isGuest()) await supabaseClient.from("highlights").insert(payload);
  saveLocalData();
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (book) await renderReaderBook(book);
  renderLibrary();
  toast("Highlight saved");
}

async function deleteHighlight(id) {
  state.highlights = state.highlights.filter((item) => item.id !== id);
  if (supabaseClient && !isGuest()) await supabaseClient.from("highlights").delete().eq("id", id);
  saveLocalData();
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (book) await renderReaderBook(book);
  renderLibrary();
}

async function addNote(event) {
  event.preventDefault();
  if (!state.currentBookId || !els.noteText.value.trim()) return;
  const payload = { id: crypto.randomUUID(), user_id: currentUserId(), book_id: state.currentBookId, page: state.currentPage, note: els.noteText.value.trim(), created_at: new Date().toISOString() };
  state.notes.push(payload);
  if (supabaseClient && !isGuest()) await supabaseClient.from("notes").insert(payload);
  saveLocalData();
  els.noteText.value = "";
  renderReaderSide();
  renderLibrary();
  toast("Note saved");
}

async function deleteNote(id) {
  state.notes = state.notes.filter((item) => item.id !== id);
  if (supabaseClient && !isGuest()) await supabaseClient.from("notes").delete().eq("id", id);
  saveLocalData();
  renderReaderSide();
  renderLibrary();
}

function toggleSpeech() {
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (!book) return toast("Open a book first");
  if (!("speechSynthesis" in window)) return toast("Text-to-Speech unavailable");
  if (state.speaking) return stopSpeech();

  const text = normalizeChapters(book)[state.currentPage]?.text || "";
  if (!text.trim()) return toast("No readable text in this section");
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.onend = utterance.onerror = () => {
    state.speaking = false;
    els.ttsBtn.textContent = "Listen";
  };
  state.speaking = true;
  els.ttsBtn.textContent = "Stop";
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

async function downloadBook(bookId) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  book.downloads = Number(book.downloads || 0) + 1;
  if (supabaseClient && book.status === "approved") {
    await supabaseClient.rpc("increment_book_downloads", { book_uuid: bookId });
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
    const content = [book.title, `by ${book.author}`, "", ...normalizeChapters(book).map((ch, idx) => `=== ${ch.title || `Section ${idx + 1}`} ===\n\n${ch.text}\n`)].join("\n");
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${window.SansBookParser.slugify(book.title)}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  renderAll();
  if (state.detailBookId === bookId && els.bookDetailDialog.open) openBookDetails(bookId);
  toast("Download started");
}

function openBookDetails(bookId, colorIndex = 0, options = {}) {
  const book = state.books.find((item) => item.id === bookId);
  if (!book) return;
  state.detailBookId = bookId;
  state.detailLastSummary = "";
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
  els.detailStats.textContent = `${pluralize(chapters.length, book.doc_format === "pptx" ? "slide" : "section")} • ${pluralize(book.views || 0, "read")} • ${pluralize(book.downloads || 0, "download")}`;
  els.detailFolderPath.textContent = `${book.folder_path || "repository"}/${book.file_name || ""}`;
  els.detailShelfSelect.value = getShelf(book.id);

  if (els.detailAiProviderBadge) els.detailAiProviderBadge.textContent = "Instant book overview or multi-language translation";
  if (els.detailAiText) els.detailAiText.textContent = 'Click "AI Summary" to summarize this entire book, or click "Translate" to translate it.';

  renderBookReviews(bookId);
  if (!els.bookDetailDialog.open) els.bookDetailDialog.showModal();
  if (options.autoSummary) runDetailBookSummary();
}

function renderBookReviews(bookId) {
  const reviews = getBookReviews(bookId);
  const { avg, count } = getAverageRating(bookId);
  els.detailRatingSummary.textContent = count ? `★ ${avg.toFixed(1)} (${pluralize(count, "review")})` : "No ratings yet";
  els.detailReviewList.innerHTML = "";
  if (!reviews.length) {
    els.detailReviewList.innerHTML = '<div class="empty-inline">No reviews yet.</div>';
    return;
  }
  reviews.forEach((review) => {
    const item = document.createElement("div");
    item.className = "list-item";
    item.innerHTML = `<strong>${"★".repeat(Number(review.rating || 5))} — ${escapeHtml(review.reviewer_name || "Reader")}</strong><span>${escapeHtml(review.comment || "")}</span>`;
    els.detailReviewList.append(item);
  });
}

async function submitReview(event) {
  event.preventDefault();
  if (!state.detailBookId) return;
  const rating = Number(els.reviewRating.value || 5);
  const comment = els.reviewText.value.trim();
  const idx = state.reviews.findIndex((item) => item.book_id === state.detailBookId && item.user_id === currentUserId());
  const payload = {
    id: idx >= 0 ? state.reviews[idx].id : crypto.randomUUID(),
    book_id: state.detailBookId,
    user_id: currentUserId(),
    reviewer_name: state.profile?.display_name || state.user?.email || "Guest",
    rating,
    comment,
    created_at: new Date().toISOString()
  };
  if (idx >= 0) state.reviews[idx] = payload;
  else state.reviews.unshift(payload);

  if (supabaseClient && !isGuest()) {
    await supabaseClient.from("reviews").upsert(payload, { onConflict: "book_id,user_id" });
  }
  saveLocalData();
  els.reviewText.value = "";
  renderBookReviews(state.detailBookId);
  renderAll();
  toast("Review posted");
}

function guessUploadContentType(file) {
  if (file.type) return file.type;
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  return {
    pdf: "application/pdf",
    epub: "application/epub+zip",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    txt: "text/plain; charset=utf-8",
    md: "text/markdown; charset=utf-8",
    html: "text/html; charset=utf-8",
    csv: "text/csv; charset=utf-8",
    json: "application/json; charset=utf-8"
  }[ext] || "application/octet-stream";
}

async function uploadFileToStorage(file, bookId, folderPath = "") {
  if (!supabaseClient || !file) return null;
  const cleanFolder = (folderPath || currentUserId()).replace(/^\/+|\/+$/g, "").replace(/[^a-zA-Z0-9/_-]/g, "-");
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const storagePath = `${cleanFolder}/${bookId}-${safeName}`;
  const contentType = guessUploadContentType(file);
  const { error } = await supabaseClient.storage
    .from(config.storageBucket || "ebooks")
    .upload(storagePath, file, { upsert: !isGuest(), contentType });
  if (error) throw error;
  const { data } = supabaseClient.storage.from(config.storageBucket || "ebooks").getPublicUrl(storagePath);
  return { publicUrl: data.publicUrl, storagePath };
}

async function analyzeSelectedFile(file) {
  if (!file) return;
  try {
    const authorName = els.bookAuthor.value.trim() || state.profile?.display_name || "Guest";
    const analysis = await window.SansBookParser.detectAndParseFile(file, authorName);
    state.pendingUploadAnalysis = analysis;
    state.pendingUploadFile = file;

    if (!els.bookTitle.value.trim()) els.bookTitle.value = analysis.suggestedTitle;
    if (!els.bookAuthor.value.trim()) els.bookAuthor.value = analysis.suggestedAuthor || (isGuest() ? "Guest" : state.profile?.display_name || "");
    els.bookCategory.value = analysis.category;
    els.bookFolder.value = analysis.folderPath;
    if (!els.bookDescription.value.trim()) {
      els.bookDescription.value = `${analysis.kindLabel} (${analysis.fileName}) in ${analysis.category}.`;
    }
    if (analysis.chapters?.length && analysis.docFormat !== "pdf") {
      state.formSections = analysis.chapters.map((ch, idx) => ({
        title: ch.title || `Section ${idx + 1}`,
        text: ch.text || "",
        slide: ch.slide
      }));
      renderSectionInputs();
    }
    els.autoDetectSummary.textContent = analysis.previewSummary;
    els.autoDetectBox.classList.remove("hidden");
    toast(`Detected ${analysis.kindLabel} -> ${analysis.category}`);
  } catch (err) {
    toast(`Could not read file: ${err.message}`);
  }
}

async function saveSingleBookPayload(payload, { syncRemote = true, isEdit = false } = {}) {
  const index = state.books.findIndex((book) => book.id === payload.id);
  if (index >= 0) state.books[index] = { ...state.books[index], ...payload };
  else state.books.unshift(payload);

  if (isGuest() || payload.status === "pending") {
    trackGuestUpload(payload);
  }

  if (supabaseClient && syncRemote) {
    const remotePayload = {
      id: payload.id,
      owner_id: isGuest() ? null : payload.owner_id,
      title: payload.title,
      author: payload.author,
      category: payload.category,
      tags: payload.tags,
      language: payload.language,
      license: payload.license,
      doc_format: payload.doc_format,
      folder_path: payload.folder_path,
      storage_path: payload.storage_path || null,
      file_size: payload.file_size || 0,
      description: payload.description,
      status: isAdmin() ? payload.status : "pending",
      file_name: payload.file_name || null,
      file_type: payload.file_type || null,
      file_url: payload.file_url || null,
      rights_confirmed: true,
      chapters: payload.chapters,
      views: payload.views,
      downloads: payload.downloads
    };
    const { error } = isEdit
      ? await supabaseClient.from("books").update(remotePayload).eq("id", payload.id)
      : await supabaseClient.from("books").insert(remotePayload);
    if (error) throw error;
  } else if (!supabaseClient) {
    saveLocalData();
  }
}

async function processAndStoreFile(file, { authorVal, licenseVal, relativePath = "" } = {}) {
  const bookId = crypto.randomUUID();
  const analysis = await window.SansBookParser.detectAndParseFile(file, authorVal);
  const authorSlug = window.SansBookParser.slugify(authorVal || "guest");

  let folderPath = analysis.folderPath;
  if (relativePath && relativePath.includes("/")) {
    const subDirs = relativePath.split("/").slice(0, -1).map((p) => window.SansBookParser.slugify(p)).filter(Boolean);
    if (subDirs.length) folderPath = `repository/authors/${authorSlug}/${subDirs.join("/")}/${analysis.typeFolder}`;
  }

  let fileUrl = null;
  let storagePath = null;
  if (supabaseClient) {
    const uploaded = await uploadFileToStorage(file, bookId, folderPath);
    if (uploaded) {
      fileUrl = uploaded.publicUrl;
      storagePath = uploaded.storagePath;
    }
    await window.SansBookStorage.saveFileBlob(bookId, file, folderPath);
  } else {
    const diskUrl = await window.SansBookStorage.saveFileBlob(bookId, file, folderPath);
    if (diskUrl) fileUrl = diskUrl;
  }

  const payload = normalizeBook({
    id: bookId,
    title: analysis.suggestedTitle || file.name,
    author: analysis.suggestedAuthor || authorVal,
    author_slug: authorSlug,
    category: analysis.category,
    folder_path: folderPath,
    license: licenseVal || "Original Work (Owned)",
    doc_format: analysis.docFormat,
    tags: [analysis.ext, window.SansBookParser.slugify(analysis.category)].filter(Boolean),
    language: "",
    description: `${analysis.kindLabel} (${file.name}) uploaded from folder.`,
    status: isAdmin() ? "approved" : "pending",
    owner_id: isGuest() ? "guest" : currentUserId(),
    file_name: file.name,
    file_type: guessUploadContentType(file),
    file_url: fileUrl,
    storage_path: storagePath,
    file_size: Number(file.size || 0),
    rights_confirmed: true,
    views: 0,
    downloads: 0,
    chapters: analysis.chapters
  });

  await saveSingleBookPayload(payload, { syncRemote: true });
  return payload;
}

async function handleFolderUpload(fileEntries) {
  if (!els.rightsCheck.checked) {
    if (!window.confirm("Confirm publishing rights for all files in this folder?")) return toast("Rights confirmation required");
    els.rightsCheck.checked = true;
  }

  const validEntries = fileEntries.filter(({ file }) => {
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    return SUPPORTED_UPLOAD_EXTS.has(ext) && !file.name.startsWith(".");
  });
  if (!validEntries.length) return toast("No supported files found in that folder.");

  const authorVal = els.bookAuthor.value.trim() || (isGuest() ? "Guest" : state.profile?.display_name || "Author");
  const licenseVal = els.bookLicense.value || "Original Work (Owned)";
  els.batchUploadStatus.classList.remove("hidden");
  els.uploadFolderBtn.disabled = true;

  let ok = 0;
  let failed = 0;
  let lastError = "";
  for (let i = 0; i < validEntries.length; i++) {
    const { file, relativePath } = validEntries[i];
    els.batchStatusTitle.textContent = `Uploading (${i + 1} / ${validEntries.length})`;
    els.batchStatusDetail.textContent = `${relativePath || file.name}`;
    try {
      await processAndStoreFile(file, { authorVal, licenseVal, relativePath });
      ok++;
    } catch (err) {
      failed++;
      lastError = err?.message || String(err);
      console.error("Folder upload error:", file.name, err);
    }
  }

  if (supabaseClient) await loadRemoteData();
  else saveLocalData();
  renderAll();
  els.uploadFolderBtn.disabled = false;
  els.folderInput.value = "";
  els.batchStatusTitle.textContent = "Folder Upload Complete";
  els.batchStatusDetail.textContent = `Saved ${pluralize(ok, "file")}${failed ? ` (${failed} failed: ${lastError})` : ""}.`;
  toast(ok ? `Uploaded ${pluralize(ok, "file")}` : `Upload failed: ${lastError}`);
}

async function readDirectoryEntry(entry, prefix = "") {
  if (entry.isFile) {
    return new Promise((resolve) => entry.file((file) => resolve([{ file, relativePath: `${prefix}${file.name}` }]), () => resolve([])));
  }
  if (entry.isDirectory) {
    const reader = entry.createReader();
    const all = [];
    const readBatch = () => new Promise((resolve) => {
      reader.readEntries(async (batch) => {
        if (!batch.length) return resolve();
        for (const child of batch) all.push(...(await readDirectoryEntry(child, `${prefix}${entry.name}/`)));
        await readBatch();
        resolve();
      }, () => resolve());
    });
    await readBatch();
    return all;
  }
  return [];
}

async function handleBookSubmit(event) {
  event.preventDefault();
  if (!els.rightsCheck.checked) return toast("Confirm publishing rights first");

  const editId = els.bookForm.dataset.editId;
  const existing = editId ? state.books.find((book) => book.id === editId) : null;
  const file = els.bookFile.files[0] || state.pendingUploadFile;
  const bookId = editId || crypto.randomUUID();

  const nonEmptySections = state.formSections
    .map((sec, idx) => ({
      title: (sec.title || "").trim() || `Section ${idx + 1}`,
      text: (sec.text || "").trim(),
      ...(sec.slide ? { slide: sec.slide } : {})
    }))
    .filter((sec) => sec.text);

  if (!file && !nonEmptySections.length) {
    return toast("Add text to at least one section or attach a file.");
  }

  const prevBtnText = els.bookSubmitBtn.textContent;
  els.bookSubmitBtn.disabled = true;
  els.bookSubmitBtn.textContent = "Saving...";

  try {
    let fileUrl = existing?.file_url || null;
    let storagePath = existing?.storage_path || null;
    let fileSize = existing?.file_size || 0;
    let fileType = existing?.file_type || "";
    let fileName = existing?.file_name || "";
    let docFormat = existing?.doc_format || "text";
    let chapters = nonEmptySections.length ? nonEmptySections : existing?.chapters || null;

    let analysis = state.pendingUploadAnalysis;
    const authorVal = els.bookAuthor.value.trim() || (isGuest() ? "Guest" : state.profile?.display_name || "Author");
    const categoryVal = els.bookCategory.value.trim() || "General Library";
    if (file && !analysis) analysis = await window.SansBookParser.detectAndParseFile(file, authorVal);

    const authorSlug = window.SansBookParser.slugify(authorVal);
    const secSlug = window.SansBookParser.slugify(categoryVal);
    let folderPath = (els.bookFolder.value.trim() || analysis?.folderPath || `repository/authors/${authorSlug}/${secSlug}/sections`).replace(/^\/+|\/+$/g, "");

    if (file) {
      fileType = guessUploadContentType(file);
      fileName = file.name || "";
      fileSize = Number(file.size || 0);
      docFormat = analysis?.docFormat || "text";
      if (!nonEmptySections.length) chapters = analysis?.chapters || chapters;

      if (supabaseClient) {
        const uploaded = await uploadFileToStorage(file, bookId, folderPath);
        if (uploaded) {
          fileUrl = uploaded.publicUrl;
          storagePath = uploaded.storagePath;
        }
      }
      const diskUrl = await window.SansBookStorage.saveFileBlob(bookId, file, folderPath);
      if (diskUrl && !fileUrl) fileUrl = diskUrl;
    }

    const payload = normalizeBook({
      id: bookId,
      title: els.bookTitle.value.trim(),
      author: authorVal,
      author_slug: authorSlug,
      category: categoryVal,
      folder_path: folderPath,
      license: els.bookLicense.value,
      doc_format: docFormat,
      tags: els.bookTags.value.split(",").map((t) => t.trim()).filter(Boolean),
      language: els.bookLanguage.value.trim(),
      description: els.bookDescription.value.trim(),
      status: isAdmin() ? "approved" : "pending",
      owner_id: existing?.owner_id || (isGuest() ? "guest" : currentUserId()),
      file_name: fileName,
      file_type: fileType,
      file_url: fileUrl,
      storage_path: storagePath,
      file_size: fileSize,
      rights_confirmed: true,
      views: existing?.views || 0,
      downloads: existing?.downloads || 0,
      chapters
    });

    await saveSingleBookPayload(payload, { syncRemote: true, isEdit: Boolean(editId) });
    if (supabaseClient) await loadRemoteData();

    resetBookForm();
    renderAll();
    toast(payload.status === "approved" ? "Published live to Catalog!" : "Uploaded! Ready in My Uploads & sent for review.");
  } catch (err) {
    toast(`Upload failed: ${err?.message || err}`);
  } finally {
    els.bookSubmitBtn.disabled = false;
    els.bookSubmitBtn.textContent = els.bookForm.dataset.editId ? prevBtnText : "Upload Book";
  }
}

async function submitReport(event) {
  event.preventDefault();
  const payload = {
    id: crypto.randomUUID(),
    reporter_id: isGuest() ? null : currentUserId(),
    book_id: els.reportBook.value,
    email: els.reportEmail.value.trim(),
    reason: els.reportReason.value.trim(),
    status: "open",
    created_at: new Date().toISOString()
  };
  state.reports.unshift(payload);
  if (supabaseClient) await supabaseClient.from("reports").insert(payload);
  else saveLocalData();
  els.reportForm.reset();
  renderAll();
  toast("Report submitted");
}

function setAuthTab(tab = "email_otp") {
  state.authTab = tab;
  const isEmailOtp = tab === "email_otp";
  const isPhoneOtp = tab === "phone_otp";
  const isPassword = tab === "password";

  els.tabEmailOtpBtn?.classList.toggle("active", isEmailOtp);
  els.tabPhoneOtpBtn?.classList.toggle("active", isPhoneOtp);
  els.tabPasswordBtn?.classList.toggle("active", isPassword);

  els.otpAuthForm?.classList.toggle("hidden", isPassword);
  els.authForm?.classList.toggle("hidden", !isPassword);

  els.otpEmailWrap?.classList.toggle("hidden", !isEmailOtp);
  els.otpPhoneWrap?.classList.toggle("hidden", !isPhoneOtp);
  els.otpChannelWrap?.classList.toggle("hidden", !isPhoneOtp);
  if (els.otpEmailInput) els.otpEmailInput.required = isEmailOtp;
  if (els.otpPhoneInput) els.otpPhoneInput.required = isPhoneOtp;

  const hasMatchingPending =
    (isEmailOtp && state.pendingOtp?.channel === "email") ||
    (isPhoneOtp && state.pendingOtp && state.pendingOtp.channel !== "email");
  els.otpVerifyBox?.classList.toggle("hidden", !hasMatchingPending);
}

function normalizePhoneInput(raw) {
  const digits = String(raw || "").trim().replace(/[^\d+]/g, "");
  if (!digits) return "";
  if (digits.startsWith("+")) return digits;
  if (digits.length === 10) return `+91${digits}`;
  return `+${digits}`;
}

async function readEdgeInvokeError(error, data) {
  if (data?.error) return data.error;
  try {
    if (error?.context && typeof error.context.json === "function") {
      const payload = await error.context.json();
      if (payload?.error) return payload.error;
    }
  } catch {
    // Ignore parse error
  }
  return error?.message || "Authentication error";
}

function finishSignedInFlow(viaOtp = false) {
  renderAll();
  const code = state.profile?.account_code || makeAccountCode(state.user?.id);
  if (isAdmin()) {
    setView("admin");
    toast(`Welcome Admin (${state.profile.display_name}) — Admin Panel unlocked`);
    return;
  }
  if (viaOtp && !state.profile?.has_password) {
    setView("login");
    toast(`Verified! Your Particular ID is ${code}. You can optionally set a password now.`);
    return;
  }
  setView("home");
  toast(`Signed in as ${state.profile.display_name} (${code})`);
}

async function sendOtp(event) {
  if (event) event.preventDefault();
  const isEmail = state.authTab === "email_otp";
  const channel = isEmail ? "email" : (els.otpChannelSelect?.value || "whatsapp");
  const identifier = isEmail
    ? (els.otpEmailInput?.value.trim().toLowerCase() || "")
    : normalizePhoneInput(els.otpPhoneInput?.value || "");

  if (isEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)) {
    return toast("Enter a valid email address");
  }
  if (!isEmail && !/^\+\d{8,15}$/.test(identifier)) {
    return toast("Enter a valid 10-digit or +country-code mobile number");
  }

  const displayName = els.otpNameInput?.value.trim() || "";
  const role = els.otpRoleSelect?.value === "author" ? "author" : "reader";

  if (els.sendOtpBtn) {
    els.sendOtpBtn.disabled = true;
    els.sendOtpBtn.textContent = "Sending...";
  }

  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient.functions.invoke("otp-auth", {
        body: { action: "send_otp", channel, identifier }
      });
      if (error && !data) {
        const msg = await readEdgeInvokeError(error, data);
        return toast(msg);
      }

      if (data?.delivered) {
        state.pendingOtp = { channel, identifier, displayName, role, mode: "edge" };
        els.otpVerifyBox?.classList.remove("hidden");
        if (els.otpStatusNote) {
          els.otpStatusNote.textContent = `OTP sent via ${data.provider} to ${identifier}. Enter the 6-digit code within 5 minutes.`;
        }
        els.otpCodeInput?.focus();
        return toast(`OTP sent to ${identifier}`);
      }

      if (data?.useSupabaseNativeEmail) {
        const { error: otpErr } = await supabaseClient.auth.signInWithOtp({
          email: identifier,
          options: {
            shouldCreateUser: true,
            emailRedirectTo: window.location.origin,
            data: { display_name: displayName || identifier.split("@")[0], requested_role: role }
          }
        });
        if (otpErr) return toast(otpErr.message);
        state.pendingOtp = { channel: "email", identifier, displayName, role, mode: "supabase_email" };
        els.otpVerifyBox?.classList.remove("hidden");
        if (els.otpStatusNote) {
          els.otpStatusNote.textContent = `Verification email sent to ${identifier}. Enter the 6-digit OTP code from the email (or click the login link inside it).`;
        }
        els.otpCodeInput?.focus();
        return toast(`Email OTP sent to ${identifier}`);
      }

      if (data?.needsProviderSetup) {
        els.otpVerifyBox?.classList.remove("hidden");
        if (els.otpStatusNote) {
          els.otpStatusNote.textContent = `Live ${channel.toUpperCase()} OTP delivery is ready as soon as you add Meta WhatsApp (WHATSAPP_ACCESS_TOKEN + WHATSAPP_PHONE_NUMBER_ID) or Twilio secrets in Supabase Edge Function Secrets. Use Email OTP right now to sign in immediately.`;
        }
        return toast(`Add WhatsApp/Twilio secrets on Supabase for live ${channel.toUpperCase()} OTP.`);
      }

      return toast(data?.error || "Could not send OTP");
    }

    // Pure Local Offline Mode fallback
    const demoCode = String(Math.floor(100000 + Math.random() * 900000));
    state.pendingOtp = { channel, identifier, displayName, role, mode: "local", demoCode };
    els.otpVerifyBox?.classList.remove("hidden");
    if (els.otpStatusNote) {
      els.otpStatusNote.textContent = `Local Preview OTP for ${identifier} (${channel.toUpperCase()}): ${demoCode}`;
    }
    els.otpCodeInput?.focus();
    toast(`Local OTP generated: ${demoCode}`);
  } finally {
    if (els.sendOtpBtn) {
      els.sendOtpBtn.disabled = false;
      els.sendOtpBtn.textContent = "Send OTP";
    }
  }
}

async function verifyOtp() {
  const pending = state.pendingOtp;
  if (!pending) return toast("Request an OTP first");
  const token = (els.otpCodeInput?.value || "").trim();
  if (!/^\d{6}$/.test(token)) return toast("Enter the 6-digit OTP code");

  if (els.verifyOtpBtn) {
    els.verifyOtpBtn.disabled = true;
    els.verifyOtpBtn.textContent = "Verifying...";
  }

  try {
    if (pending.mode === "local" || !supabaseClient) {
      if (token !== pending.demoCode) return toast("Incorrect local OTP code");
      const id = pending.identifier.toLowerCase();
      const existing = getLocalUsersMap()[id];
      const code = existing?.profile?.account_code || makeAccountCode(id);
      state.user = existing?.user || { id, email: pending.channel === "email" ? id : "", phone: pending.channel === "email" ? "" : id };
      state.profile = existing?.profile || {
        id,
        display_name: pending.displayName || (pending.channel === "email" ? id.split("@")[0] : `Member ${id.slice(-4)}`),
        role: pending.role,
        account_code: code,
        email: pending.channel === "email" ? id : null,
        phone: pending.channel === "email" ? null : id,
        has_password: false
      };
      saveLocalUserProfile(state.user, state.profile);
      loadLocalData();
    } else if (pending.mode === "edge") {
      const { data, error } = await supabaseClient.functions.invoke("otp-auth", {
        body: {
          action: "verify_otp",
          channel: pending.channel,
          identifier: pending.identifier,
          token,
          displayName: pending.displayName,
          role: pending.role
        }
      });
      if (error || !data?.verified) {
        return toast(await readEdgeInvokeError(error, data));
      }
      const { data: authData, error: verifyErr } = await supabaseClient.auth.verifyOtp({
        token_hash: data.token_hash,
        type: "email"
      });
      if (verifyErr || !authData?.user) return toast(verifyErr?.message || "Session verification failed");
      state.user = authData.user;
      await loadProfile();
      await loadRemoteData();
    } else if (pending.mode === "supabase_email") {
      let res = await supabaseClient.auth.verifyOtp({ email: pending.identifier, token, type: "email" });
      if (res.error) res = await supabaseClient.auth.verifyOtp({ email: pending.identifier, token, type: "signup" });
      if (res.error || !res.data?.user) return toast(res.error?.message || "Invalid or expired OTP");
      state.user = res.data.user;
      await loadProfile();
      await loadRemoteData();
    } else if (pending.mode === "supabase_phone") {
      const { data, error } = await supabaseClient.auth.verifyOtp({ phone: pending.identifier, token, type: "sms" });
      if (error || !data?.user) return toast(error?.message || "Invalid or expired phone OTP");
      state.user = data.user;
      await loadProfile();
      await loadRemoteData();
    }

    state.pendingOtp = null;
    if (els.otpCodeInput) els.otpCodeInput.value = "";
    els.otpVerifyBox?.classList.add("hidden");
    finishSignedInFlow(true);
  } finally {
    if (els.verifyOtpBtn) {
      els.verifyOtpBtn.disabled = false;
      els.verifyOtpBtn.textContent = "Verify & Sign In";
    }
  }
}

async function saveOptionalPassword(event) {
  event.preventDefault();
  if (isGuest()) return toast("Sign in with OTP first");
  const password = els.newAccountPassword?.value || "";
  if (password.length < 6) return toast("Password must be at least 6 characters");

  if (els.savePasswordBtn) {
    els.savePasswordBtn.disabled = true;
    els.savePasswordBtn.textContent = "Saving...";
  }
  try {
    if (supabaseClient) {
      const { error } = await supabaseClient.auth.updateUser({ password });
      if (error) return toast(error.message);
      await supabaseClient.from("profiles").update({ has_password: true }).eq("id", state.user.id);
      if (state.profile) state.profile.has_password = true;
    } else if (state.profile) {
      state.profile.has_password = true;
      saveLocalUserProfile(state.user, state.profile);
    }
    if (els.newAccountPassword) els.newAccountPassword.value = "";
    updateAccount();
    toast(`Password saved! Sign in anytime with ID ${state.profile?.account_code || ""}, email/mobile + password, or OTP.`);
  } finally {
    if (els.savePasswordBtn) {
      els.savePasswordBtn.disabled = false;
      els.savePasswordBtn.textContent = "Save Password";
    }
  }
}

async function login(event) {
  if (event) event.preventDefault();
  if (!els.authForm.reportValidity()) return;
  const identifier = els.authEmail.value.trim();
  const password = els.authPassword.value;

  if (supabaseClient) {
    const { data: edgeData, error: edgeErr } = await supabaseClient.functions.invoke("otp-auth", {
      body: { action: "resolve_login_id", identifier, password }
    });
    if (edgeData?.session) {
      await supabaseClient.auth.setSession(edgeData.session);
      state.user = edgeData.user;
    } else if (identifier.includes("@")) {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email: identifier.toLowerCase(), password });
      if (error) return toast(error.message);
      state.user = data.user;
    } else if (!/^SB-/i.test(identifier)) {
      const phone = normalizePhoneInput(identifier);
      const { data, error } = await supabaseClient.auth.signInWithPassword({ phone, password });
      if (error) return toast(error.message);
      state.user = data.user;
    } else {
      return toast(await readEdgeInvokeError(edgeErr, edgeData));
    }
    await loadProfile();
    await loadRemoteData();
  } else {
    const lookup = identifier.toUpperCase();
    const users = Object.values(getLocalUsersMap());
    const found = users.find((entry) => entry.profile?.account_code === lookup || entry.user?.id === identifier.toLowerCase());
    state.user = found?.user || { id: identifier.toLowerCase(), email: identifier };
    state.profile = found?.profile || { id: identifier.toLowerCase(), display_name: identifier.split("@")[0], role: "reader", account_code: makeAccountCode(identifier), has_password: true };
    saveLocalUserProfile(state.user, state.profile);
    loadLocalData();
  }

  finishSignedInFlow(false);
}

async function activateDemoAccount(roleKey) {
  const demo = DEMO_ACCOUNTS[roleKey];
  if (!demo) return;
  if (supabaseClient && roleKey !== "guest") {
    return toast("Use real email/password in Cloud Mode.");
  }
  if (supabaseClient && roleKey === "guest") await supabaseClient.auth.signOut();

  const usersMap = getLocalUsersMap();
  const stored = usersMap[demo.id];
  state.user = stored?.user || { id: demo.id, email: demo.email };
  state.profile = stored?.profile || { ...demo };
  saveLocalUserProfile(state.user, state.profile);
  if (supabaseClient) await loadRemoteData();
  else loadLocalData();

  renderAll();
  setView(isAdmin() ? "admin" : "home");
  toast(isGuest() ? "Browsing as Guest" : `Signed in as ${state.profile.display_name} (${currentRole()})`);
}

const AI_PROVIDER_LABELS = {
  auto: "Auto (Cloud / Built-In)",
  builtin: "Built-In Smart AI",
  gemini: "Google Gemini",
  openai: "OpenAI-Compatible",
  ollama: "Local Ollama",
  "Built-In Smart AI": "Built-In Smart AI",
  "Supabase Cloud AI": "Supabase Cloud AI",
  "Google Gemini": "Google Gemini",
  "OpenAI-Compatible LLM": "OpenAI-Compatible LLM",
  "Local Ollama": "Local Ollama"
};

const AI_TASK_LABELS = {
  summarize_section: "Summarize this page",
  summarize_book: "Summarize full book",
  takeaways: "Key takeaways",
  quiz: "Generate a study quiz",
  explain: "Explain simply",
  translate_section: "Translate this page"
};

function updateAiProviderBadge(activeProvider = "") {
  if (!els.aiProviderBadge) return;
  const cfg = window.SansBookAI?.getConfig?.() || { provider: "auto" };
  const key = activeProvider || cfg.provider || "auto";
  els.aiProviderBadge.textContent = AI_PROVIDER_LABELS[key] || key;
}

function appendAiMessage(sender, text, isUser = false) {
  if (!els.aiMessages) return null;
  const card = document.createElement("div");
  card.className = `ai-msg ${isUser ? "user" : "bot"}`;
  const roleEl = document.createElement("small");
  roleEl.textContent = sender;
  const bodyEl = document.createElement("p");
  bodyEl.textContent = text;
  card.append(roleEl, bodyEl);
  els.aiMessages.append(card);
  els.aiMessages.scrollTop = els.aiMessages.scrollHeight;
  return { card, roleEl, bodyEl };
}

function resetReaderAiPanel(book) {
  if (!els.aiMessages) return;
  els.aiMessages.innerHTML = "";
  const title = book?.title || "this book";
  appendAiMessage("AI Assistant", `Ready to help with "${title}". Pick a quick action or ask any question.`);
  updateAiProviderBadge();
}

function syncAiConfigFieldVisibility() {
  if (!els.aiProviderSelect) return;
  const mode = els.aiProviderSelect.value;
  const showKey = mode === "gemini" || mode === "openai";
  const showModel = mode === "gemini" || mode === "openai" || mode === "ollama";
  const showEndpoint = mode === "openai" || mode === "ollama";

  els.aiKeyWrap?.classList.toggle("hidden", !showKey);
  els.aiModelWrap?.classList.toggle("hidden", !showModel);
  els.aiEndpointWrap?.classList.toggle("hidden", !showEndpoint);

  if (els.aiModelInput) {
    if (mode === "gemini") els.aiModelInput.placeholder = "gemini-2.5-flash";
    else if (mode === "ollama") els.aiModelInput.placeholder = "llama3.2";
    else els.aiModelInput.placeholder = "gpt-4o-mini";
  }
  if (els.aiEndpointInput) {
    els.aiEndpointInput.placeholder =
      mode === "ollama" ? "http://localhost:11434" : "https://api.openai.com/v1/chat/completions";
  }
}

function openAiConfigDialog() {
  if (!els.aiConfigDialog || !window.SansBookAI) return;
  const cfg = window.SansBookAI.getConfig();
  if (els.aiProviderSelect) els.aiProviderSelect.value = cfg.provider || "auto";
  if (els.aiApiKeyInput) els.aiApiKeyInput.value = cfg.apiKey || "";
  if (els.aiModelInput) els.aiModelInput.value = cfg.provider === "ollama" ? cfg.ollamaModel || "" : cfg.model || "";
  if (els.aiEndpointInput) els.aiEndpointInput.value = cfg.provider === "ollama" ? cfg.ollamaUrl || "" : cfg.endpoint || "";
  syncAiConfigFieldVisibility();
  els.aiConfigDialog.showModal();
}

function handleAiConfigSubmit(event) {
  event.preventDefault();
  if (!window.SansBookAI) return;
  const provider = els.aiProviderSelect?.value || "auto";
  const modelVal = els.aiModelInput?.value.trim() || "";
  const endpointVal = els.aiEndpointInput?.value.trim() || "";
  const next = {
    provider,
    apiKey: els.aiApiKeyInput?.value.trim() || ""
  };
  if (provider === "ollama") {
    if (modelVal) next.ollamaModel = modelVal;
    if (endpointVal) next.ollamaUrl = endpointVal;
  } else {
    if (modelVal) next.model = modelVal;
    if (endpointVal) next.endpoint = endpointVal;
  }
  window.SansBookAI.saveConfig(next);
  updateAiProviderBadge();
  els.aiConfigDialog?.close();
  toast(`AI provider set to ${AI_PROVIDER_LABELS[provider] || provider}`);
}

async function runReaderAiTask(task, customPrompt = "") {
  const book = state.books.find((item) => item.id === state.currentBookId);
  if (!book) return toast("Open a book first");
  if (!window.SansBookAI) return toast("AI module is not loaded");

  els.aiPanel?.classList.remove("collapsed");
  const label = customPrompt || AI_TASK_LABELS[task] || "Analyze book";
  appendAiMessage("You", label, true);
  const pending = appendAiMessage("AI Assistant", "Analyzing book content...");

  try {
    const targetLang = els.aiTranslateLang?.value || "hi";
    const langLabel = window.SansBookAI.LANGUAGE_NAMES?.[targetLang] || targetLang;
    if (task === "translate_section" && pending) {
      pending.bodyEl.textContent = `Translating current page into ${langLabel}...`;
    }
    const res = await window.SansBookAI.runBookAction({
      task,
      book,
      currentPage: state.currentPage,
      prompt: customPrompt,
      targetLang,
      supabaseClient,
      isGuest: isGuest()
    });
    if (pending) {
      pending.roleEl.textContent = res.provider || "AI Assistant";
      pending.bodyEl.textContent = res.reply || "No answer generated.";
    }
    updateAiProviderBadge(res.provider);
  } catch (err) {
    const msg = err?.message || "AI request failed";
    if (pending) pending.bodyEl.textContent = `Could not complete AI request: ${msg}`;
    toast(msg);
  }
}

async function runDetailBookSummary() {
  const book = state.books.find((item) => item.id === state.detailBookId);
  if (!book || !window.SansBookAI) return;
  if (els.detailAiProviderBadge) els.detailAiProviderBadge.textContent = "Generating AI summary...";
  if (els.detailAiText) els.detailAiText.textContent = `Summarizing "${book.title}"...`;
  try {
    const res = await window.SansBookAI.runBookAction({
      task: "summarize_book",
      book,
      currentPage: 0,
      supabaseClient,
      isGuest: isGuest()
    });
    state.detailLastSummary = res.reply || "";
    if (els.detailAiProviderBadge) els.detailAiProviderBadge.textContent = res.provider || "AI Summary";
    if (els.detailAiText) els.detailAiText.textContent = state.detailLastSummary;
  } catch (err) {
    if (els.detailAiProviderBadge) els.detailAiProviderBadge.textContent = "Summary Error";
    if (els.detailAiText) els.detailAiText.textContent = err?.message || "Could not summarize book.";
  }
}

async function runDetailBookTranslate() {
  const book = state.books.find((item) => item.id === state.detailBookId);
  if (!book || !window.SansBookAI) return;
  const targetLang = els.detailTranslateLang?.value || "hi";
  const langLabel = window.SansBookAI.LANGUAGE_NAMES?.[targetLang] || targetLang;
  if (els.detailAiProviderBadge) els.detailAiProviderBadge.textContent = `Translating to ${langLabel}...`;
  if (els.detailAiText) els.detailAiText.textContent = "Translating book summary...";
  try {
    if (!state.detailLastSummary) {
      const summaryRes = await window.SansBookAI.runBookAction({
        task: "summarize_book",
        book,
        currentPage: 0,
        supabaseClient,
        isGuest: isGuest()
      });
      state.detailLastSummary = summaryRes.reply || book.description || book.title;
    }
    const res = await window.SansBookAI.translateText({
      text: state.detailLastSummary,
      targetLang,
      supabaseClient,
      isGuest: isGuest()
    });
    if (els.detailAiProviderBadge) els.detailAiProviderBadge.textContent = res.provider || `Translated (${langLabel})`;
    if (els.detailAiText) els.detailAiText.textContent = res.reply || "";
  } catch (err) {
    if (els.detailAiProviderBadge) els.detailAiProviderBadge.textContent = "Translation Error";
    if (els.detailAiText) els.detailAiText.textContent = err?.message || "Could not translate right now.";
  }
}

async function handleAiLibrarianSubmit(event) {
  event.preventDefault();
  if (!window.SansBookAI) return;
  const query = els.aiLibrarianInput?.value.trim() || "";
  if (!query) return;

  const answerEl = els.aiLibrarianAnswer;
  const matchesEl = els.aiLibrarianMatches;
  if (answerEl) {
    answerEl.innerHTML = `<small>Searching Catalog...</small><p>${escapeHtml(`Looking for matches for "${query}"...`)}</p>`;
  }
  if (matchesEl) matchesEl.innerHTML = "";

  try {
    const res = await window.SansBookAI.askLibrarian({
      books: approvedBooks(),
      query,
      supabaseClient,
      isGuest: isGuest()
    });
    if (answerEl) {
      answerEl.innerHTML = "";
      const role = document.createElement("small");
      role.textContent = res.provider || "AI Librarian";
      const body = document.createElement("p");
      body.textContent = res.reply || "";
      answerEl.append(role, body);
    }
    if (matchesEl) {
      const matchedBooks = res.books || [];
      if (!matchedBooks.length) {
        matchesEl.innerHTML = '<div class="empty-inline">No direct catalog matches found. Try broader keywords.</div>';
      } else {
        matchedBooks.forEach((book) => {
          const item = document.createElement("div");
          item.className = "list-item";
          item.innerHTML = `<strong>${escapeHtml(book.title)}</strong><span>by ${escapeHtml(book.author)} • ${escapeHtml(book.category)} • ${normalizeChapters(book).length} sections</span><div class="button-row" style="margin-top:6px;"><button type="button" class="mini-btn">Read in BookReader</button><button type="button" class="mini-btn secondary">Details</button></div>`;
          const [readBtn, detailsBtn] = item.querySelectorAll("button");
          readBtn.addEventListener("click", () => {
            els.aiLibrarianDialog?.close();
            openReader(book.id);
          });
          detailsBtn.addEventListener("click", () => {
            els.aiLibrarianDialog?.close();
            openBookDetails(book.id);
          });
          matchesEl.append(item);
        });
      }
    }
  } catch (err) {
    if (answerEl) {
      answerEl.innerHTML = `<small>AI Librarian Error</small><p>${escapeHtml(err?.message || "Unable to search catalog.")}</p>`;
    }
  }
}

async function handleAiAutoFill() {
  if (!window.SansBookAI) return;
  const title = els.bookTitle?.value.trim() || "";
  const hasContent = state.formSections.some((sec) => (sec.text || "").trim().length > 0);
  if (!title && !hasContent) return toast("Enter a book title or section text first");

  const btn = els.aiAutoFillBtn;
  if (btn) {
    btn.disabled = true;
    btn.textContent = "Generating...";
  }
  try {
    const res = await window.SansBookAI.autoFillMetadata({
      title,
      sections: state.formSections,
      supabaseClient,
      isGuest: isGuest()
    });
    if (els.bookDescription && res.description) els.bookDescription.value = res.description;
    if (els.bookTags && res.tags) els.bookTags.value = res.tags;
    toast(`Filled using ${res.provider || "AI"}`);
  } catch (err) {
    toast(err?.message || "Auto-describe failed");
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.textContent = "AI Auto-Describe";
    }
  }
}

async function handleAdminAddMember(event) {
  event.preventDefault();
  if (!isAdmin()) return toast("Admin access required");
  const displayName = els.adminAddName?.value.trim() || "";
  const role = els.adminAddRole?.value || "reader";
  const email = els.adminAddEmail?.value.trim().toLowerCase() || "";
  const phone = els.adminAddPhone?.value.trim() ? normalizePhoneInput(els.adminAddPhone.value) : "";
  const password = els.adminAddPass?.value || "";
  if (!email && !phone) return toast("Enter an email or mobile number");
  if (password && password.length < 6) return toast("Password must be at least 6 characters");

  if (els.adminAddUserBtn) {
    els.adminAddUserBtn.disabled = true;
    els.adminAddUserBtn.textContent = "Saving...";
  }
  try {
    if (supabaseClient) {
      const { data, error } = await supabaseClient.functions.invoke("otp-auth", {
        body: { action: "admin_create_member", displayName, role, email, phone, password }
      });
      if (error || !data?.ok) return toast(await readEdgeInvokeError(error, data));
      await loadRemoteData();
      toast(`Saved ${data.member?.display_name || email || phone} (${data.member?.role || role})`);
    } else {
      const id = (email || phone).toLowerCase();
      const usersMap = getLocalUsersMap();
      const code = usersMap[id]?.profile?.account_code || makeAccountCode(id);
      usersMap[id] = {
        user: { id, email, phone },
        profile: { id, display_name: displayName || id, role, email: email || null, phone: phone || null, account_code: code, has_password: Boolean(password) }
      };
      localStorage.setItem("sansbook.localUsers", JSON.stringify(usersMap));
      toast(`Added local member (${code})`);
    }
    els.adminAddUserForm?.reset();
    renderAll();
  } finally {
    if (els.adminAddUserBtn) {
      els.adminAddUserBtn.disabled = false;
      els.adminAddUserBtn.textContent = "Add / Save Member";
    }
  }
}

async function handleAdminDeleteMember(profile) {
  if (!isAdmin() || !profile?.id) return;
  if (profile.id === currentUserId()) return toast("Cannot remove your own active Admin account");
  if (supabaseClient) {
    const { data, error } = await supabaseClient.functions.invoke("otp-auth", {
      body: { action: "admin_delete_member", targetUserId: profile.id }
    });
    if (error || !data?.ok) return toast(await readEdgeInvokeError(error, data));
    await loadRemoteData();
  } else {
    const usersMap = getLocalUsersMap();
    delete usersMap[profile.id];
    localStorage.setItem("sansbook.localUsers", JSON.stringify(usersMap));
  }
  renderAll();
  toast(`Removed ${profile.display_name || "member"}`);
}

function bindEvents() {
  els.navBtns.forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.view)));
  document.querySelectorAll("[data-go]").forEach((btn) => btn.addEventListener("click", () => setView(btn.dataset.go)));
  document.querySelector("#openAuthorBtn").addEventListener("click", () => setView("author"));

  els.openAuthBtn.addEventListener("click", () => setView("login"));
  els.railAuthBtn?.addEventListener("click", () => setView(isAdmin() ? "admin" : "login"));
  els.logoutBtn.addEventListener("click", () => activateDemoAccount("guest"));
  els.accountSignOutBtn?.addEventListener("click", () => activateDemoAccount("guest"));
  els.toggleAdminPhoneBtn?.addEventListener("click", () => {
    state.showPrivatePhone = !state.showPrivatePhone;
    renderAdmin();
  });
  els.adminAddUserForm?.addEventListener("submit", handleAdminAddMember);
  els.tabEmailOtpBtn?.addEventListener("click", () => setAuthTab("email_otp"));
  els.tabPhoneOtpBtn?.addEventListener("click", () => setAuthTab("phone_otp"));
  els.tabPasswordBtn?.addEventListener("click", () => setAuthTab("password"));
  els.otpAuthForm?.addEventListener("submit", sendOtp);
  els.verifyOtpBtn?.addEventListener("click", verifyOtp);
  els.resendOtpBtn?.addEventListener("click", () => sendOtp());
  els.setPasswordForm?.addEventListener("submit", saveOptionalPassword);
  els.copyAccountIdBtn?.addEventListener("click", async () => {
    const code = els.profileAccountCode?.textContent || "";
    if (!code) return;
    await navigator.clipboard?.writeText(code).catch(() => {});
    toast(`Copied Particular ID: ${code}`);
  });
  els.authForm?.addEventListener("submit", login);
  document.querySelectorAll("[data-demo-role]").forEach((btn) => btn.addEventListener("click", () => activateDemoAccount(btn.dataset.demoRole)));

  els.siteThemeBtn.addEventListener("click", () => {
    state.siteTheme = state.siteTheme === "dark" ? "light" : "dark";
    localStorage.setItem("sansbook.siteTheme", state.siteTheme);
    applySiteTheme();
    if (state.siteTheme === "dark" && state.readerTheme === "paper") state.readerTheme = "dark";
    else if (state.siteTheme === "light" && state.readerTheme === "dark") state.readerTheme = "paper";
    localStorage.setItem("sansbook.readerTheme", state.readerTheme);
    applyReaderAppearance();
    toast(state.siteTheme === "dark" ? "Night mode on" : "Light mode on");
  });

  const openTour = () => els.tourDialog.showModal();
  els.tourBtn.addEventListener("click", openTour);
  els.closeTourBtn.addEventListener("click", () => els.tourDialog.close());
  els.tourBrowseBtn.addEventListener("click", () => { els.tourDialog.close(); setView("home"); });
  els.tourUploadBtn.addEventListener("click", () => { els.tourDialog.close(); setView("author"); });

  let searchDebounceTimer = null;
  els.searchInput.addEventListener("input", () => {
    clearTimeout(searchDebounceTimer);
    searchDebounceTimer = setTimeout(renderBooks, 160);
  });
  els.searchScope?.addEventListener("change", renderBooks);
  els.categoryFilter.addEventListener("change", () => { renderCategories(); renderBooks(); });
  els.sortFilter.addEventListener("change", renderBooks);
  els.clearFiltersBtn.addEventListener("click", () => {
    els.searchInput.value = "";
    if (els.searchScope) els.searchScope.value = "all";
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
    const parsed = Number(prompt("How many books would you like to finish?", String(state.readingGoal)));
    if (Number.isFinite(parsed) && parsed >= 1 && parsed <= 500) {
      state.readingGoal = Math.floor(parsed);
      saveLocalData();
      renderLibrary();
      toast("Goal updated");
    }
  });

  els.addSectionBtn.addEventListener("click", () => {
    state.formSections.push({ title: `Section ${state.formSections.length + 1}`, text: "" });
    renderSectionInputs();
  });

  els.bookFile.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) analyzeSelectedFile(file);
  });
  els.uploadFolderBtn.addEventListener("click", () => els.folderInput.click());
  els.folderInput.addEventListener("change", (event) => {
    const files = [...(event.target.files || [])];
    if (files.length) handleFolderUpload(files.map((file) => ({ file, relativePath: file.webkitRelativePath || file.name })));
  });
  els.dropZone.addEventListener("dragover", (event) => { event.preventDefault(); els.dropZone.classList.add("drag-over"); });
  els.dropZone.addEventListener("dragleave", () => els.dropZone.classList.remove("drag-over"));
  els.dropZone.addEventListener("drop", async (event) => {
    event.preventDefault();
    els.dropZone.classList.remove("drag-over");
    const items = [...(event.dataTransfer?.items || [])];
    const entries = items.map((item) => item.webkitGetAsEntry?.()).filter(Boolean);
    if (entries.some((e) => e.isDirectory) || entries.length > 1) {
      const collected = [];
      for (const entry of entries) collected.push(...(await readDirectoryEntry(entry)));
      if (collected.length) return handleFolderUpload(collected);
    }
    const file = event.dataTransfer?.files?.[0];
    if (file) analyzeSelectedFile(file);
  });

  els.bookForm.addEventListener("submit", handleBookSubmit);
  els.cancelEditBtn.addEventListener("click", resetBookForm);
  els.reportForm.addEventListener("submit", submitReport);
  els.noteForm.addEventListener("submit", addNote);

  els.closeDetailBtn.addEventListener("click", () => els.bookDetailDialog.close());
  els.detailShelfSelect.addEventListener("change", () => { if (state.detailBookId) setBookShelf(state.detailBookId, els.detailShelfSelect.value); });
  els.detailReadBtn.addEventListener("click", () => { if (state.detailBookId) openReader(state.detailBookId); });
  els.detailDownloadBtn.addEventListener("click", () => { if (state.detailBookId) downloadBook(state.detailBookId); });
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
    els.fullscreenBtn.textContent = active ? "Exit" : "Full";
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
    renderReaderSearch(state.books.find((item) => item.id === state.currentBookId));
  });

  els.readerDrawerBtn?.addEventListener("click", () => {
    if (!els.readerDrawer) return;
    const isCollapsed = els.readerDrawer.classList.toggle("collapsed");
    if (!isCollapsed) els.aiPanel?.classList.add("collapsed");
  });
  els.closeDrawerBtn?.addEventListener("click", () => els.readerDrawer?.classList.add("collapsed"));

  const setViewMode = (mode) => {
    state.readerViewMode = mode;
    localStorage.setItem("sansbook.readerViewMode", mode);
    const book = state.books.find((item) => item.id === state.currentBookId);
    if (book) renderReaderBook(book);
    else updateBookReaderModeButtons();
  };
  els.mode1UpBtn?.addEventListener("click", () => setViewMode("1up"));
  els.mode2UpBtn?.addEventListener("click", () => setViewMode("2up"));
  els.modeThumbBtn?.addEventListener("click", () => setViewMode("thumb"));

  els.pageScrubber?.addEventListener("input", (event) => {
    const book = state.books.find((item) => item.id === state.currentBookId);
    if (!book) return;
    state.currentPage = Math.max(0, Number(event.target.value) - 1);
    if (state.readerViewMode === "thumb") state.readerViewMode = "2up";
    renderReaderBook(book);
    saveProgress();
  });

  const goPrev = () => {
    const book = state.books.find((item) => item.id === state.currentBookId);
    if (!book) return;
    const step = state.readerViewMode === "2up" && window.innerWidth > 960 ? 2 : 1;
    const base = state.readerViewMode === "2up" && window.innerWidth > 960 ? Math.floor(state.currentPage / 2) * 2 : state.currentPage;
    state.currentPage = Math.max(0, base - step);
    renderReaderBook(book);
    saveProgress();
  };
  const goNext = () => {
    const book = state.books.find((item) => item.id === state.currentBookId);
    if (!book) return;
    const total = normalizeChapters(book).length;
    const step = state.readerViewMode === "2up" && window.innerWidth > 960 ? 2 : 1;
    const base = state.readerViewMode === "2up" && window.innerWidth > 960 ? Math.floor(state.currentPage / 2) * 2 : state.currentPage;
    state.currentPage = Math.min(total - 1, base + step);
    renderReaderBook(book);
    saveProgress();
  };

  document.querySelector("#prevPageBtn").addEventListener("click", goPrev);
  document.querySelector("#nextPageBtn").addEventListener("click", goNext);
  els.prevEdgeBtn?.addEventListener("click", goPrev);
  els.nextEdgeBtn?.addEventListener("click", goNext);
  document.addEventListener("keydown", (event) => {
    if (!document.querySelector("#readerView").classList.contains("active")) return;
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;
    if (event.key === "ArrowLeft") goPrev();
    if (event.key === "ArrowRight") goNext();
  });

  document.querySelector("#saveProgressBtn").addEventListener("click", async () => { await saveProgress(); toast("Progress synced"); });
  document.querySelector("#bookmarkBtn").addEventListener("click", addBookmark);
  document.querySelector("#highlightBtn").addEventListener("click", addHighlight);

  els.resetDemoBtn.addEventListener("click", async () => {
    ["sansbook.books", "sansbook.reports", "sansbook.reviews", "sansbook.seedVersion", "sansbook.guestUploads", "sansbook.guestUploadIds"].forEach((k) => localStorage.removeItem(k));
    await window.SansBookStorage.clearAllBlobs();
    loadLocalData();
    renderAll();
    toast("Local demo reset");
  });

  els.homeAiBtn?.addEventListener("click", () => {
    els.aiLibrarianDialog?.showModal();
    els.aiLibrarianInput?.focus();
  });
  els.closeAiLibrarianBtn?.addEventListener("click", () => els.aiLibrarianDialog?.close());
  els.openAiSetupFromLibBtn?.addEventListener("click", () => openAiConfigDialog());
  els.aiLibrarianForm?.addEventListener("submit", handleAiLibrarianSubmit);

  els.readerAiBtn?.addEventListener("click", () => {
    if (!els.aiPanel) return;
    const isCollapsed = els.aiPanel.classList.toggle("collapsed");
    if (!isCollapsed) els.readerDrawer?.classList.add("collapsed");
    updateAiProviderBadge();
  });
  els.closeAiPanelBtn?.addEventListener("click", () => els.aiPanel?.classList.add("collapsed"));
  els.aiSettingsBtn?.addEventListener("click", openAiConfigDialog);
  document.querySelectorAll("[data-ai-task]").forEach((btn) => {
    btn.addEventListener("click", () => runReaderAiTask(btn.dataset.aiTask));
  });
  els.aiChatForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const q = els.aiPromptInput?.value.trim() || "";
    if (!q) return;
    els.aiPromptInput.value = "";
    runReaderAiTask("qa", q);
  });

  els.aiAutoFillBtn?.addEventListener("click", handleAiAutoFill);
  els.detailAiSummaryBtn?.addEventListener("click", runDetailBookSummary);
  els.detailAiTranslateBtn?.addEventListener("click", runDetailBookTranslate);

  bindNewsEvents();
  bindPlannerEvents();

  els.closeAiConfigBtn?.addEventListener("click", () => els.aiConfigDialog?.close());
  els.aiProviderSelect?.addEventListener("change", syncAiConfigFieldVisibility);
  els.aiConfigForm?.addEventListener("submit", handleAiConfigSubmit);
  els.resetAiConfigBtn?.addEventListener("click", () => {
    window.SansBookAI?.saveConfig({ provider: "auto", apiKey: "", model: "gemini-2.5-flash", endpoint: "https://api.openai.com/v1/chat/completions", ollamaUrl: "http://localhost:11434", ollamaModel: "llama3.2" });
    updateAiProviderBadge();
    openAiConfigDialog();
    toast("AI settings reset to Auto");
  });

  window.addEventListener("hashchange", () => {
    const target = location.hash.replace("#", "");
    if (VALID_VIEWS.includes(target)) setView(target);
  });
}

// =========================================================
// RESEARCH NEWS, TECH PULSE & COMMUNITY BLOG MODULE
// =========================================================

function combinedNewsFeed() {
  const communityNormalized = (state.communityPosts || []).map((p) => {
    const title = p.title || "Community Blog";
    const why = p.why_created || "";
    const url = p.reference_url || "";
    const authors = [p.author_name || "Community Author"];
    const summaryText = why ? `${why}\n\n${p.body || ""}` : (p.body || "");
    return {
      id: `community:${p.id}`,
      rawPostId: p.id,
      user_id: p.user_id || null,
      kind: "blog",
      isCommunity: true,
      source: "Community Blog",
      sourceBadge: "Community Post",
      title,
      summary: p.body || why || "",
      whyCreated: why,
      topic: p.topic || "Latest Tech",
      authors,
      venue: "SansBook Community Desk",
      published: String(p.created_at || "").slice(0, 10) || new Date().toISOString().slice(0, 10),
      citations: null,
      doi: "",
      url: url || window.SansBookNews?.googleScholarUrl(title, authors) || "#",
      pdfUrl: url.endsWith(".pdf") ? url : "",
      scholarUrl: window.SansBookNews?.googleScholarUrl(title, authors) || `https://scholar.google.com/scholar?q=${encodeURIComponent(title)}`,
      wosUrl: window.SansBookNews?.webOfScienceSearchUrl(title) || "https://www.webofscience.com/wos/woscc/basic-search",
      fullText: `${summaryText}${url ? `\n\nReference Source: ${url}` : ""}`
    };
  });

  const all = [...communityNormalized, ...(state.newsItems || [])];
  const q = state.newsQuery.trim().toLowerCase();
  return all.filter((item) => {
    const kindOk = state.newsKind === "all" || item.kind === state.newsKind;
    if (!kindOk) return false;
    const topicOk = state.newsTopic === "all" || item.topic === state.newsTopic;
    if (!topicOk) return false;
    if (!q) return true;
    return `${item.title} ${item.summary} ${item.whyCreated || ""} ${item.source} ${item.topic} ${(item.authors || []).join(" ")}`.toLowerCase().includes(q);
  });
}

function commentCountForItem(itemId) {
  return (state.communityComments || []).filter((c) => c.item_key === itemId).length;
}

function renderNewsApiBadges() {
  if (!els.newsApiStatusStrip) return;
  els.newsApiStatusStrip.innerHTML = "";
  const statuses = state.newsStatuses || [];
  statuses.forEach((st) => {
    const badge = document.createElement("span");
    badge.className = `news-api-badge ${st.ok ? "ok" : "warn"}`;
    const countLabel = typeof st.count === "number" && !st.linkOnly && !st.requiresKey && !(st.note && st.count === 0)
      ? ` (${st.count})`
      : "";
    badge.textContent = `${st.ok ? "●" : "○"} ${st.label}${countLabel}`;
    if (st.note || st.error) badge.title = st.note || st.error;
    els.newsApiStatusStrip.append(badge);
  });
}

function renderNewsComments(item) {
  if (!els.newsCommentList || !els.newsCommentCount) return;
  const list = (state.communityComments || []).filter((c) => c.item_key === item.id);
  els.newsCommentCount.textContent = pluralize(list.length, "comment");
  els.newsCommentList.innerHTML = "";
  if (!list.length) {
    els.newsCommentList.innerHTML = '<div class="empty-inline">No community notes yet. Be the first to explain why this technology matters!</div>';
    return;
  }
  const typeLabels = {
    why_it_exists: "Why This Tech Came",
    how_it_works: "How It Works",
    discussion: "Discussion",
    critique: "Critique / Limit"
  };
  list.forEach((comment) => {
    const card = document.createElement("div");
    card.className = "list-item";
    const canDelete = !comment.id.startsWith("local-") && ((state.user?.id && comment.user_id === state.user.id) || isAdmin());
    card.innerHTML = `
      <div class="section-heading" style="margin-bottom:4px;">
        <strong>${escapeHtml(comment.author_name || "Reader")} • <small>${escapeHtml(typeLabels[comment.comment_type] || "Discussion")}</small></strong>
        <span class="muted-note">${escapeHtml(String(comment.created_at || "").slice(0, 10))}</span>
      </div>
      <p style="margin:0;white-space:pre-line;">${escapeHtml(comment.body)}</p>
      ${canDelete ? `<div class="button-row" style="margin-top:6px;"><button class="mini-btn secondary" type="button" data-del-comment="${escapeHtml(comment.id)}">Remove</button></div>` : ""}
    `;
    card.querySelector("[data-del-comment]")?.addEventListener("click", () => deleteCommunityComment(comment.id));
    els.newsCommentList.append(card);
  });
}

function renderNewsArticle(item) {
  if (!els.newsArticleWrap || !els.newsReaderEmpty) return;
  if (!item) {
    els.newsArticleWrap.classList.add("hidden");
    els.newsReaderEmpty.classList.remove("hidden");
    return;
  }
  els.newsReaderEmpty.classList.add("hidden");
  els.newsArticleWrap.classList.remove("hidden");

  els.newsArticleSource.textContent = item.sourceBadge || item.source;
  els.newsArticleTopic.textContent = item.topic;
  els.newsArticleDate.textContent = item.published || "";
  els.newsArticleTitle.textContent = item.title;
  const metaParts = [
    item.authors?.length ? `By ${item.authors.join(", ")}` : "",
    item.venue || "",
    typeof item.citations === "number" ? `${item.citations} ${item.kind === "paper" ? "citations" : "points/reactions"}` : "",
    item.doi ? `DOI: ${item.doi}` : ""
  ].filter(Boolean);
  els.newsArticleMeta.textContent = metaParts.join(" • ");

  if (els.newsOfficialLink) {
    const dest = item.pdfUrl || item.url || "#";
    els.newsOfficialLink.href = dest;
    els.newsOfficialLink.classList.toggle("hidden", dest === "#");
  }
  if (els.newsScholarLink) els.newsScholarLink.href = item.scholarUrl || "#";
  if (els.newsWosLink) els.newsWosLink.href = item.wosUrl || "#";

  if (els.newsWhyCreatedBox && els.newsWhyCreatedText) {
    const hasWhy = Boolean(item.whyCreated && item.whyCreated.trim());
    els.newsWhyCreatedBox.classList.toggle("hidden", !hasWhy);
    els.newsWhyCreatedText.textContent = item.whyCreated || "";
  }

  if (els.newsArticleBody) {
    els.newsArticleBody.innerHTML = "";
    const paragraphs = String(item.fullText || item.summary || "").split(/\n+/).filter((p) => p.trim());
    paragraphs.forEach((para) => {
      const pEl = document.createElement("p");
      pEl.textContent = para.trim();
      els.newsArticleBody.append(pEl);
    });
  }

  if (els.newsAiText) {
    els.newsAiText.textContent = 'Click "Explain Why It Matters" to break down why this paper or technology emerged, or click "Translate".';
  }
  renderNewsComments(item);
}

function extractIdeaLines(item) {
  const rawParts = [];
  if (item.whyCreated) rawParts.push(item.whyCreated);
  const text = `${item.summary || ""}\n${item.fullText || ""}`
    .replace(/^Source:.*$/gm, "")
    .replace(/^Published:.*$/gm, "")
    .replace(/^Official URL:.*$/gm, "")
    .replace(/^Full PDF:.*$/gm, "")
    .trim();

  text
    .split(/\n+|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 24)
    .forEach((s) => rawParts.push(s));

  const seen = new Set();
  const cleanLines = [];
  rawParts.forEach((line) => {
    const key = line.toLowerCase().slice(0, 48);
    if (seen.has(key) || cleanLines.length >= 5) return;
    seen.add(key);
    cleanLines.push(line.length > 185 ? `${line.slice(0, 182)}...` : line);
  });

  if (cleanLines.length < 4) {
    const topicLine = `Focus Area: ${item.topic || "Research & Technology"} (${item.source || "Live Wire"}).`;
    const engagementLine = item.citations
      ? `Community Signal: ${item.citations} citations / engagement points recorded.`
      : `Quick Take: Open in BookReader for deep notes, AI breakdown, and translation.`;
    const authorLine = item.authors?.length
      ? `Contributors: ${item.authors.slice(0, 3).join(", ")} · Published ${item.published || "Recent"}.`
      : `Published ${item.published || "Recent"} · ${item.venue || "Open Knowledge Feed"}.`;
    [topicLine, authorLine, engagementLine].forEach((extra) => {
      if (cleanLines.length < 4 && !cleanLines.includes(extra)) cleanLines.push(extra);
    });
  }
  return cleanLines.slice(0, 5);
}

function setNewsViewMode(mode = "reels") {
  state.newsViewMode = mode === "desk" ? "desk" : "reels";
  const isReels = state.newsViewMode === "reels";
  els.newsReelsWrap?.classList.toggle("hidden", !isReels);
  els.newsDeskLayout?.classList.toggle("hidden", isReels);
  els.newsModeReelsBtn?.classList.toggle("secondary", !isReels);
  els.newsModeDeskBtn?.classList.toggle("secondary", isReels);
}

function scrollToReelIndex(index) {
  if (!els.newsReelsTrack) return;
  const cards = els.newsReelsTrack.querySelectorAll(".reel-card");
  if (!cards.length) return;
  const clamped = Math.max(0, Math.min(cards.length - 1, index));
  state.reelsActiveIndex = clamped;
  cards[clamped].scrollIntoView({ behavior: "smooth", block: "start" });
  if (els.newsReelsCounter) {
    els.newsReelsCounter.textContent = `Reel ${clamped + 1} of ${cards.length}`;
  }
}

function renderNewsReels(items) {
  if (!els.newsReelsTrack) return;
  setNewsViewMode(state.newsViewMode || "reels");

  if (!items.length) {
    els.newsReelsTrack.innerHTML = `<div class="empty-state"><h3>Loading reels...</h3><p>Auto-fetching concise 4–5 line blog &amp; research ideas.</p></div>`;
    if (els.newsReelsCounter) els.newsReelsCounter.textContent = "Reel 0 of 0";
    return;
  }

  const prevScrollTop = els.newsReelsTrack.scrollTop;
  els.newsReelsTrack.innerHTML = "";
  items.forEach((item, idx) => {
    const ideaLines = extractIdeaLines(item);
    const card = document.createElement("article");
    card.className = "reel-card";
    card.dataset.reelIndex = String(idx);
    card.innerHTML = `
      <div>
        <div class="reel-head">
          <div class="row-gap">
            <span class="book-category">${escapeHtml(item.topic || "Ideas")}</span>
            <span class="news-source-tag">${escapeHtml(item.sourceBadge || item.source || "Feed")}</span>
          </div>
          <span class="muted-note">#${idx + 1} · ${escapeHtml(item.published || "")}</span>
        </div>
        <h3 class="reel-title">${escapeHtml(item.title)}</h3>
      </div>

      <ol class="reel-lines">
        ${ideaLines.map((line, lineIdx) => `
          <li>
            <span class="reel-line-num">${lineIdx + 1}</span>
            <span>${escapeHtml(line)}</span>
          </li>
        `).join("")}
      </ol>

      <div class="reel-footer">
        <span class="muted-note">${escapeHtml((item.authors || []).join(", ") || item.venue || "SBooks Wire")}</span>
        <div class="row-gap">
          <button class="mini-btn secondary" type="button" data-action="reel-explain">AI Why It Matters</button>
          <button class="mini-btn" type="button" data-action="reel-read">Open in BookReader →</button>
        </div>
      </div>
    `;

    card.querySelector('[data-action="reel-read"]')?.addEventListener("click", () => {
      state.selectedNewsId = item.id;
      openNewsArticleInBookReader();
    });
    card.querySelector('[data-action="reel-explain"]')?.addEventListener("click", () => {
      state.selectedNewsId = item.id;
      setNewsViewMode("desk");
      renderNewsArticle(item);
      runNewsAiExplain();
    });
    els.newsReelsTrack.append(card);
  });

  if (prevScrollTop > 0 && state.newsLoadingMore) {
    els.newsReelsTrack.scrollTop = prevScrollTop;
  }
  const activeIdx = Math.max(0, Math.min(items.length - 1, state.reelsActiveIndex || 0));
  if (els.newsReelsCounter) {
    els.newsReelsCounter.textContent = `Reel ${activeIdx + 1} of ${items.length}`;
  }
}

function renderNews() {
  if (!els.newsFeedList) return;
  renderNewsApiBadges();

  const items = combinedNewsFeed();
  if (els.newsFeedCount) els.newsFeedCount.textContent = pluralize(items.length, "item");

  if (!items.some((x) => x.id === state.selectedNewsId)) {
    state.selectedNewsId = items[0]?.id || null;
  }

  renderNewsReels(items);

  els.newsFeedList.innerHTML = "";
  if (!items.length) {
    els.newsFeedList.innerHTML = state.newsLoading
      ? '<div class="empty-inline">Fetching live OpenAlex, Crossref, arXiv, Hacker News &amp; DEV feeds...</div>'
      : '<div class="empty-inline">No items match this filter. Try "All Topics" or click "Sync Live Feeds".</div>';
    renderNewsArticle(null);
    return;
  }

  items.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `news-feed-card${item.id === state.selectedNewsId ? " active" : ""}`;
    const cCount = commentCountForItem(item.id);
    btn.innerHTML = `
      <div class="news-feed-card-top">
        <span class="news-source-tag">${escapeHtml(item.sourceBadge || item.source)}</span>
        <span>${escapeHtml(item.published || "")}${cCount ? ` • 💬 ${cCount}` : ""}</span>
      </div>
      <h4>${escapeHtml(item.title)}</h4>
      <p>${escapeHtml(item.whyCreated || item.summary || "")}</p>
    `;
    btn.addEventListener("click", () => {
      state.selectedNewsId = item.id;
      renderNews();
    });
    els.newsFeedList.append(btn);
  });

  const activeItem = items.find((x) => x.id === state.selectedNewsId) || items[0];
  renderNewsArticle(activeItem);
}

async function syncResearchNews({ quiet = false, force = false } = {}) {
  if (!window.SansBookNews || state.newsLoading) return;
  const cacheKey = `sansbook.newsCache.${state.newsTopic || "all"}.${state.newsQuery || ""}`;
  if (!force) {
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - Number(cached.ts || 0) < 5 * 60 * 1000 && Array.isArray(cached.items)) {
        state.newsItems = cached.items;
        state.newsStatuses = cached.statuses || [];
        state.newsLastSynced = cached.syncedAt || "cached";
        if (els.newsSyncStatus) {
          els.newsSyncStatus.textContent = `Loaded ${state.newsItems.length} cached research items (${state.newsLastSynced})`;
        }
        renderNews();
        return;
      }
    } catch {
      // ignore sessionStorage parse failures
    }
  }

  state.newsLoading = true;
  if (els.newsRefreshBtn) els.newsRefreshBtn.disabled = true;
  if (els.newsSyncStatus) els.newsSyncStatus.textContent = "Syncing OpenAlex, Crossref, arXiv, Hacker News & DEV.to...";
  renderNews();

  try {
    state.newsPage = 1;
    const res = await window.SansBookNews.fetchAllFeeds({
      query: state.newsQuery,
      topic: state.newsTopic,
      hasLocalApi: state.hasDiskServer,
      page: 1
    });
    state.newsItems = res.items || [];
    state.newsStatuses = res.statuses || [];
    state.newsLastSynced = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    try {
      sessionStorage.setItem(cacheKey, JSON.stringify({
        ts: Date.now(),
        syncedAt: state.newsLastSynced,
        items: state.newsItems,
        statuses: state.newsStatuses
      }));
    } catch {
      // ignore storage quota errors
    }
    if (els.newsSyncStatus) {
      els.newsSyncStatus.textContent = `Synced ${state.newsItems.length} live items at ${state.newsLastSynced}`;
    }
    if (!quiet) toast(`Loaded ${state.newsItems.length} live research & tech items`);
  } catch (err) {
    if (els.newsSyncStatus) els.newsSyncStatus.textContent = `Sync notice: ${err.message || "Network unavailable"}`;
    if (!quiet) toast("Could not reach live feeds — showing community blogs");
  } finally {
    state.newsLoading = false;
    if (els.newsRefreshBtn) els.newsRefreshBtn.disabled = false;
    renderNews();
  }
}

async function loadMoreReels() {
  if (!window.SansBookNews || state.newsLoading || state.newsLoadingMore) return;
  state.newsLoadingMore = true;
  if (els.newsReelsAutoStatus) els.newsReelsAutoStatus.textContent = "Auto-fetching next page of live research & blogs...";
  if (els.newsReelsLoadMoreBtn) els.newsReelsLoadMoreBtn.disabled = true;

  try {
    const nextPage = (state.newsPage || 1) + 1;
    const res = await window.SansBookNews.fetchAllFeeds({
      query: state.newsQuery,
      topic: state.newsTopic,
      hasLocalApi: state.hasDiskServer,
      page: nextPage
    });
    const existing = new Set(state.newsItems.map((x) => x.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 72)));
    const fresh = (res.items || []).filter((item) => {
      const key = item.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 72);
      if (existing.has(key)) return false;
      existing.add(key);
      return true;
    });
    state.newsPage = nextPage;
    if (fresh.length) {
      state.newsItems.push(...fresh);
      renderNews();
      if (els.newsReelsAutoStatus) els.newsReelsAutoStatus.textContent = `Loaded +${fresh.length} fresh reels · Scroll for more`;
    } else if (els.newsReelsAutoStatus) {
      els.newsReelsAutoStatus.textContent = "All recent reels loaded · Click Fetch More or change topic";
    }
  } catch {
    if (els.newsReelsAutoStatus) els.newsReelsAutoStatus.textContent = "Offline fallback active — showing curated & cached reels";
  } finally {
    state.newsLoadingMore = false;
    if (els.newsReelsLoadMoreBtn) els.newsReelsLoadMoreBtn.disabled = false;
  }
}

function updateNewsAutoSyncTimer() {
  if (state.newsTimerId) {
    clearInterval(state.newsTimerId);
    state.newsTimerId = null;
  }
  if (els.newsAutoSyncToggle?.checked) {
    state.newsTimerId = setInterval(() => {
      syncResearchNews({ quiet: true });
    }, 5 * 60 * 1000);
  }
}

function openNewsArticleInBookReader() {
  const item = combinedNewsFeed().find((x) => x.id === state.selectedNewsId);
  if (!item) return;
  const toSlug = (val) => (window.SansBookParser?.slugify ? window.SansBookParser.slugify(val) : String(val || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));
  const bookId = `news-article-${item.id.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  let existing = state.books.find((b) => b.id === bookId);
  if (!existing) {
    existing = normalizeBook({
      id: bookId,
      title: item.title,
      author: (item.authors || []).join(", ") || item.source,
      category: item.topic || "Latest Tech",
      tags: ["research-news", toSlug(item.source)],
      language: "English",
      license: item.source,
      doc_format: "guide",
      description: item.whyCreated || item.summary || "",
      status: "approved",
      file_name: `${toSlug(item.title)}.pdf`,
      file_url: item.pdfUrl || item.url || "",
      chapters: [
        { title: "1. Full Abstract & Article", text: item.fullText || item.summary || item.title },
        {
          title: "2. Why This Technology Exists & Context",
          text: `${item.whyCreated || "Published as a peer-reviewed paper / live industry breakthrough."}\n\nSource: ${item.source}\nVenue: ${item.venue || "Open Research Wire"}\nGoogle Scholar Search: ${item.scholarUrl}\nWeb of Science Lookup: ${item.wosUrl}`
        }
      ],
      views: 1,
      downloads: 0
    });
    state.books.unshift(existing);
  }
  openReader(existing.id);
}

async function runNewsAiExplain() {
  const item = combinedNewsFeed().find((x) => x.id === state.selectedNewsId);
  if (!item || !window.SansBookAI || !els.newsAiText) return;
  els.newsAiText.textContent = "Analyzing why this technology was created and how it works...";
  const virtualBook = {
    title: item.title,
    author: (item.authors || []).join(", ") || item.source,
    category: item.topic,
    description: item.whyCreated || item.summary,
    chapters: [{ title: item.source, text: item.fullText || item.summary }]
  };
  try {
    const res = await window.SansBookAI.runBookAction({
      task: "qa",
      book: virtualBook,
      currentPage: 0,
      prompt: "Explain clearly: 1) Why did this technology or research paper come about (what problem did old methods have)? 2) How does it work simply? 3) What is its real-world impact?",
      supabaseClient,
      isGuest: isGuest()
    });
    if (els.newsAiBadge) els.newsAiBadge.textContent = res.provider || "Built-In Smart AI";
    els.newsAiText.textContent = res.reply || "Explanation ready.";
  } catch (err) {
    els.newsAiText.textContent = `Could not generate AI explanation: ${err.message || err}`;
  }
}

async function runNewsAiTranslate() {
  const item = combinedNewsFeed().find((x) => x.id === state.selectedNewsId);
  if (!item || !window.SansBookAI || !els.newsAiText) return;
  const targetLang = els.newsTranslateLang?.value || "hi";
  els.newsAiText.textContent = "Translating article...";
  const virtualBook = {
    title: item.title,
    author: (item.authors || []).join(", ") || item.source,
    category: item.topic,
    description: item.whyCreated || item.summary,
    chapters: [{ title: item.source, text: item.fullText || item.summary }]
  };
  try {
    const res = await window.SansBookAI.runBookAction({
      task: "translate",
      book: virtualBook,
      currentPage: 0,
      targetLang,
      supabaseClient,
      isGuest: isGuest()
    });
    if (els.newsAiBadge) els.newsAiBadge.textContent = res.provider || "Translator";
    els.newsAiText.textContent = res.reply || "";
  } catch (err) {
    els.newsAiText.textContent = `Translation failed: ${err.message || err}`;
  }
}

async function handleCommunityPostSubmit(event) {
  event.preventDefault();
  const title = els.communityPostTitle?.value.trim() || "";
  const topic = els.communityPostTopic?.value || "AI & LLMs";
  const authorName = els.communityPostAuthor?.value.trim() || state.profile?.display_name || "Guest Contributor";
  const refUrl = els.communityPostUrl?.value.trim() || "";
  const whyCreated = els.communityPostWhy?.value.trim() || "";
  const body = els.communityPostBody?.value.trim() || "";
  if (title.length < 2 || body.length < 10) {
    return toast("Please provide a title and at least 10 characters in the blog body");
  }
  const toSlug = (val) => (window.SansBookParser?.slugify ? window.SansBookParser.slugify(val) : String(val || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""));

  const newPost = {
    id: crypto.randomUUID ? crypto.randomUUID() : `local-${Date.now()}`,
    user_id: !isGuest() && state.user?.id ? state.user.id : null,
    author_name: authorName,
    title,
    topic,
    why_created: whyCreated,
    body,
    reference_url: refUrl || null,
    tags: [toSlug(topic), "community-blog"],
    created_at: new Date().toISOString()
  };

  if (supabaseClient) {
    const { data, error } = await supabaseClient.from("community_posts").insert(newPost).select("*").single();
    if (error) {
      toast(`Saved locally (Cloud notice: ${error.message})`);
    } else if (data) {
      newPost.id = data.id;
      newPost.created_at = data.created_at;
    }
  }

  state.communityPosts = [newPost, ...(state.communityPosts || [])];
  localStorage.setItem("sansbook.communityPosts", JSON.stringify(state.communityPosts.slice(0, 50)));
  state.selectedNewsId = `community:${newPost.id}`;
  state.newsKind = "all";
  els.communityPostForm?.reset();
  els.communityPostForm?.classList.add("hidden");
  renderNews();
  toast("Community blog published!");
}

async function handleNewsCommentSubmit(event) {
  event.preventDefault();
  const activeItem = combinedNewsFeed().find((x) => x.id === state.selectedNewsId);
  if (!activeItem) return toast("Select an article first");
  const authorName = els.newsCommentAuthor?.value.trim() || state.profile?.display_name || "Guest Reader";
  const commentType = els.newsCommentType?.value || "discussion";
  const body = els.newsCommentBody?.value.trim() || "";
  if (body.length < 2) return toast("Please write a comment before posting");

  const commentRow = {
    id: crypto.randomUUID ? crypto.randomUUID() : `local-${Date.now()}`,
    item_key: activeItem.id,
    item_title: activeItem.title.slice(0, 200),
    user_id: !isGuest() && state.user?.id ? state.user.id : null,
    author_name: authorName,
    comment_type: commentType,
    body,
    created_at: new Date().toISOString()
  };

  if (supabaseClient) {
    const { data, error } = await supabaseClient.from("community_comments").insert(commentRow).select("*").single();
    if (!error && data) {
      commentRow.id = data.id;
      commentRow.created_at = data.created_at;
    }
  }

  state.communityComments = [commentRow, ...(state.communityComments || [])];
  localStorage.setItem("sansbook.communityComments", JSON.stringify(state.communityComments.slice(0, 200)));
  if (els.newsCommentBody) els.newsCommentBody.value = "";
  renderNews();
  toast("Comment posted!");
}

async function deleteCommunityComment(commentId) {
  if (supabaseClient) {
    await supabaseClient.from("community_comments").delete().eq("id", commentId);
  }
  state.communityComments = (state.communityComments || []).filter((c) => c.id !== commentId);
  localStorage.setItem("sansbook.communityComments", JSON.stringify(state.communityComments.slice(0, 200)));
  renderNews();
  toast("Comment removed");
}

function bindNewsEvents() {
  els.mobileNavToggle?.addEventListener("click", () => {
    const open = els.mainNavPills?.classList.toggle("open");
    els.mobileNavToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  els.shuffleCoversBtn?.addEventListener("click", () => {
    renderFeaturedCovers(true);
    toast(`Shuffled ${state.featuredCovers.length} front cover${state.featuredCovers.length === 1 ? "" : "s"}!`);
  });

  els.heroCoverCountSelect?.addEventListener("change", () => {
    state.featuredCoverMode = els.heroCoverCountSelect.value || "random";
    renderFeaturedCovers(true);
  });

  els.readerReelsBtn?.addEventListener("click", () => {
    setNewsViewMode("reels");
    setView("news");
  });
  els.newsModeReelsBtn?.addEventListener("click", () => setNewsViewMode("reels"));
  els.newsModeDeskBtn?.addEventListener("click", () => setNewsViewMode("desk"));
  els.newsReelsPrevBtn?.addEventListener("click", () => scrollToReelIndex((state.reelsActiveIndex || 0) - 1));
  els.newsReelsNextBtn?.addEventListener("click", () => scrollToReelIndex((state.reelsActiveIndex || 0) + 1));
  els.newsReelsLoadMoreBtn?.addEventListener("click", loadMoreReels);

  let reelScrollRaf = null;
  els.newsReelsTrack?.addEventListener("scroll", () => {
    if (reelScrollRaf) return;
    reelScrollRaf = requestAnimationFrame(() => {
      reelScrollRaf = null;
      const track = els.newsReelsTrack;
      if (!track) return;
      const cardHeight = track.clientHeight || 1;
      const totalCards = track.querySelectorAll(".reel-card").length;
      if (!totalCards) return;
      const idx = Math.max(0, Math.min(totalCards - 1, Math.round(track.scrollTop / cardHeight)));
      state.reelsActiveIndex = idx;
      if (els.newsReelsCounter) {
        els.newsReelsCounter.textContent = `Reel ${idx + 1} of ${totalCards}`;
      }
      if (idx >= totalCards - 2 && !state.newsLoadingMore) {
        loadMoreReels();
      }
    });
  });

  els.newsRefreshBtn?.addEventListener("click", () => syncResearchNews({ quiet: false, force: true }));
  els.newsAutoSyncToggle?.addEventListener("change", updateNewsAutoSyncTimer);

  els.newsWriteToggleBtn?.addEventListener("click", () => {
    const hidden = els.communityPostForm?.classList.toggle("hidden");
    if (!hidden && els.communityPostAuthor && !els.communityPostAuthor.value && state.profile?.display_name && state.profile.display_name !== "Guest Visitor") {
      els.communityPostAuthor.value = state.profile.display_name;
    }
  });
  els.closeNewsWriterBtn?.addEventListener("click", () => els.communityPostForm?.classList.add("hidden"));
  els.cancelNewsWriterBtn?.addEventListener("click", () => els.communityPostForm?.classList.add("hidden"));
  els.communityPostForm?.addEventListener("submit", handleCommunityPostSubmit);

  els.newsSearchBtn?.addEventListener("click", () => {
    state.newsQuery = els.newsSearchInput?.value.trim() || "";
    syncResearchNews({ quiet: false });
  });
  els.newsSearchInput?.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      state.newsQuery = els.newsSearchInput?.value.trim() || "";
      syncResearchNews({ quiet: false });
    }
  });

  els.newsTopicChips?.querySelectorAll("[data-news-topic]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.newsTopic = btn.dataset.newsTopic || "all";
      els.newsTopicChips.querySelectorAll("[data-news-topic]").forEach((b) => b.classList.toggle("active", b === btn));
      syncResearchNews({ quiet: true });
    });
  });

  els.newsTypeTabs?.querySelectorAll("[data-news-kind]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.newsKind = btn.dataset.newsKind || "all";
      els.newsTypeTabs.querySelectorAll("[data-news-kind]").forEach((b) => b.classList.toggle("active", b === btn));
      renderNews();
    });
  });

  els.newsOpenBookReaderBtn?.addEventListener("click", openNewsArticleInBookReader);
  els.newsAiWhyBtn?.addEventListener("click", runNewsAiExplain);
  els.newsAiTranslateBtn?.addEventListener("click", runNewsAiTranslate);
  els.newsCommentForm?.addEventListener("submit", handleNewsCommentSubmit);

  els.newsSourcesBtn?.addEventListener("click", () => {
    if (els.wosApiKeyInput && window.SansBookNews) {
      els.wosApiKeyInput.value = window.SansBookNews.getWosKey();
    }
    els.newsSourcesDialog?.showModal();
  });
  els.closeNewsSourcesBtn?.addEventListener("click", () => els.newsSourcesDialog?.close());
  els.wosConfigForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    window.SansBookNews?.saveWosKey(els.wosApiKeyInput?.value || "");
    els.newsSourcesDialog?.close();
    syncResearchNews({ quiet: false });
  });
  els.clearWosKeyBtn?.addEventListener("click", () => {
    if (els.wosApiKeyInput) els.wosApiKeyInput.value = "";
    window.SansBookNews?.saveWosKey("");
    toast("Cleared Web of Science key");
  });
}

/* ======================== PRIVATE STUDY PLANNER (CALENDAR + HOUR-WISE + VOICE + AI) ======================== */

function offsetIso(baseIso, deltaDays) {
  const [y, m, d] = String(baseIso || localTodayIso()).split("-").map(Number);
  const dt = new Date(y, (m || 1) - 1, (d || 1) + Number(deltaDays || 0));
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
}

function formatHourLabel(hhmm) {
  const hour = Number(String(hhmm || "09:00").split(":")[0]);
  if (hour === 0) return "12:00 AM";
  if (hour === 12) return "12:00 PM";
  return hour > 12 ? `${String(hour - 12).padStart(2, "0")}:00 PM` : `${String(hour).padStart(2, "0")}:00 AM`;
}

function formatHumanPlannerDate(iso) {
  const today = localTodayIso();
  const tomorrow = offsetIso(today, 1);
  const dayAfter = offsetIso(today, 2);
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const shortStr = dt.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  if (iso === today) return `Today · ${shortStr}`;
  if (iso === tomorrow) return `Tomorrow (Kal) · ${shortStr}`;
  if (iso === dayAfter) return `Day After (Parson) · ${shortStr}`;
  return shortStr;
}

function populatePlannerSelects() {
  if (els.plannerTaskHour && !els.plannerTaskHour.options.length) {
    for (let h = 6; h <= 23; h += 1) {
      const slot = `${String(h).padStart(2, "0")}:00`;
      const opt = document.createElement("option");
      opt.value = slot;
      opt.textContent = formatHourLabel(slot);
      if (slot === "09:00") opt.selected = true;
      els.plannerTaskHour.append(opt);
    }
  }
  if (els.plannerTaskBook) {
    const prev = els.plannerTaskBook.value;
    els.plannerTaskBook.innerHTML = `<option value="">Any / Custom Topic</option>`;
    approvedBooks()
      .slice()
      .sort((a, b) => a.title.localeCompare(b.title))
      .forEach((book) => {
        const opt = document.createElement("option");
        opt.value = book.id;
        opt.textContent = book.title;
        els.plannerTaskBook.append(opt);
      });
    if (prev) els.plannerTaskBook.value = prev;
  }
}

function setPlannerDate(isoDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(isoDate || ""))) return;
  state.plannerDate = isoDate;
  state.plannerMonthDate = `${isoDate.slice(0, 7)}-01`;
  renderPlanner();
}

function renderPlanner() {
  if (!els.plannerHourSchedule || !els.plannerCalGrid) return;
  populatePlannerSelects();

  const today = localTodayIso();
  const tomorrow = offsetIso(today, 1);
  const dayAfter = offsetIso(today, 2);

  if (els.plannerTaskDate && els.plannerTaskDate.value !== state.plannerDate) {
    els.plannerTaskDate.value = state.plannerDate;
  }
  if (els.plannerSelectedDateBadge) {
    els.plannerSelectedDateBadge.textContent = state.plannerDate;
  }
  if (els.plannerDayHeading) {
    els.plannerDayHeading.textContent = formatHumanPlannerDate(state.plannerDate);
  }

  els.plannerTodayBtn?.classList.toggle("active", state.plannerDate === today);
  els.plannerTomorrowBtn?.classList.toggle("active", state.plannerDate === tomorrow);
  els.plannerDayAfterBtn?.classList.toggle("active", state.plannerDate === dayAfter);

  const accountCode = state.profile?.account_code || (isGuest() ? "SB-GUEST" : makeAccountCode(state.user?.id));
  if (els.plannerIdentityNote) {
    if (isGuest()) {
      els.plannerIdentityNote.textContent = "Guest Local Mode · Saved only in this browser. Sign in to sync privately across devices.";
    } else {
      const label = state.profile?.display_name || state.user?.email || "User";
      els.plannerIdentityNote.textContent = `Private to YOUR ID (${label} · ${accountCode}) · Only visible to you`;
    }
  }
  if (els.plannerAuthCtaBtn) {
    els.plannerAuthCtaBtn.textContent = isGuest() ? "Sign In to Sync Privately" : `ID: ${accountCode}`;
  }

  const dayTodos = state.plannerTodos.filter((t) => t.task_date === state.plannerDate);
  const doneCount = dayTodos.filter((t) => t.completed).length;
  if (els.plannerDayProgress) {
    els.plannerDayProgress.textContent = `${doneCount}/${dayTodos.length} done on ${state.plannerDate}`;
  }

  renderPlannerCalendar();
  renderPlannerHourlySchedule();
}

function renderPlannerCalendar() {
  const [yr, mo] = (state.plannerMonthDate || `${localTodayIso().slice(0, 7)}-01`).split("-").map(Number);
  const firstOfMonth = new Date(yr, (mo || 1) - 1, 1);
  if (els.plannerMonthLabel) {
    els.plannerMonthLabel.textContent = firstOfMonth.toLocaleDateString(undefined, { month: "long", year: "numeric" });
  }

  const countByDate = new Map();
  state.plannerTodos.forEach((todo) => {
    const entry = countByDate.get(todo.task_date) || { total: 0, pending: 0 };
    entry.total += 1;
    if (!todo.completed) entry.pending += 1;
    countByDate.set(todo.task_date, entry);
  });

  const startOffset = firstOfMonth.getDay();
  const gridStart = new Date(yr, (mo || 1) - 1, 1 - startOffset);
  const today = localTodayIso();

  els.plannerCalGrid.innerHTML = "";
  for (let i = 0; i < 42; i += 1) {
    const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
    const cellIso = `${cellDate.getFullYear()}-${String(cellDate.getMonth() + 1).padStart(2, "0")}-${String(cellDate.getDate()).padStart(2, "0")}`;
    const isCurrentMonth = cellDate.getMonth() === firstOfMonth.getMonth();
    const counts = countByDate.get(cellIso);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "planner-day-btn";
    if (!isCurrentMonth) btn.classList.add("other-month");
    if (cellIso === today) btn.classList.add("today");
    if (cellIso === state.plannerDate) btn.classList.add("selected");
    btn.innerHTML = `
      <span>${cellDate.getDate()}</span>
      ${counts ? `<span class="planner-day-dot" title="${counts.total} task(s)">${counts.pending || "✓"}</span>` : ""}
    `;
    btn.addEventListener("click", () => setPlannerDate(cellIso));
    els.plannerCalGrid.append(btn);
  }
}

function renderPlannerHourlySchedule() {
  const filterMode = state.plannerFilter || "all";
  const todosForDay = state.plannerTodos.filter((t) => {
    if (t.task_date !== state.plannerDate) return false;
    if (filterMode === "pending") return !t.completed;
    if (filterMode === "done") return Boolean(t.completed);
    return true;
  });

  const byHour = new Map();
  todosForDay.forEach((t) => {
    const slot = String(t.hour_slot || "09:00").slice(0, 5);
    if (!byHour.has(slot)) byHour.set(slot, []);
    byHour.get(slot).push(t);
  });

  els.plannerHourSchedule.innerHTML = "";
  const slots = new Set([...byHour.keys()]);
  if (filterMode === "all") {
    for (let h = 6; h <= 23; h += 1) {
      slots.add(`${String(h).padStart(2, "0")}:00`);
    }
  }

  const orderedSlots = [...slots].sort((a, b) => a.localeCompare(b));
  if (!orderedSlots.length) {
    els.plannerHourSchedule.innerHTML = `<div class="empty-state">No ${escapeHtml(filterMode)} tasks on ${escapeHtml(state.plannerDate)}. Switch filter to All Hours or add a plan above.</div>`;
    return;
  }

  orderedSlots.forEach((slot) => {
    const tasks = byHour.get(slot) || [];
    const row = document.createElement("div");
    row.className = `planner-hour-row${tasks.length ? " has-tasks" : ""}`;

    const labelEl = document.createElement("div");
    labelEl.className = "planner-hour-label";
    labelEl.textContent = formatHourLabel(slot);

    const contentEl = document.createElement("div");
    if (!tasks.length) {
      const addQuick = document.createElement("button");
      addQuick.type = "button";
      addQuick.className = "planner-hour-slot-empty";
      addQuick.textContent = `+ Schedule study task at ${formatHourLabel(slot)}`;
      addQuick.addEventListener("click", () => {
        if (els.plannerTaskHour) els.plannerTaskHour.value = slot;
        els.plannerTaskTitle?.focus();
      });
      contentEl.append(addQuick);
    } else {
      tasks.forEach((todo) => {
        const linkedBook = todo.book_id ? state.books.find((b) => b.id === todo.book_id) : null;
        const item = document.createElement("div");
        item.className = `planner-task-item${todo.completed ? " done" : ""}`;

        const left = document.createElement("div");
        left.className = "planner-task-left";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = Boolean(todo.completed);
        checkbox.ariaLabel = `Mark ${todo.title} completed`;
        checkbox.addEventListener("change", () => togglePlannerTodoDone(todo.id));

        const textWrap = document.createElement("div");
        const titleEl = document.createElement("div");
        titleEl.className = "planner-task-title";
        titleEl.textContent = todo.title;

        const metaEl = document.createElement("div");
        metaEl.className = "planner-task-meta";
        const badgeText = todo.source === "ai" ? "AI Plan" : (todo.source === "voice" ? "Voice Note" : "Manual");
        metaEl.innerHTML = `<span class="badge accent">${escapeHtml(badgeText)}</span>` +
          (linkedBook ? ` · <span>📖 ${escapeHtml(linkedBook.title)}</span>` : "");
        textWrap.append(titleEl, metaEl);
        left.append(checkbox, textWrap);

        const actions = document.createElement("div");
        actions.className = "row-gap";
        if (linkedBook) {
          const openBtn = document.createElement("button");
          openBtn.type = "button";
          openBtn.className = "mini-btn secondary";
          openBtn.textContent = "Read →";
          openBtn.addEventListener("click", () => openReader(linkedBook.id));
          actions.append(openBtn);
        }
        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "mini-btn ghost";
        delBtn.textContent = "✕";
        delBtn.title = "Delete task";
        delBtn.addEventListener("click", () => deletePlannerTodo(todo.id));
        actions.append(delBtn);

        item.append(left, actions);
        contentEl.append(item);
      });
    }

    row.append(labelEl, contentEl);
    els.plannerHourSchedule.append(row);
  });
}

async function savePlannerTodosBatch(newEntries) {
  if (!Array.isArray(newEntries) || !newEntries.length) return;
  const userId = currentUserId();
  const rows = newEntries.map((entry) => ({
    id: entry.id || crypto.randomUUID(),
    user_id: userId,
    task_date: entry.task_date || state.plannerDate || localTodayIso(),
    hour_slot: entry.hour_slot || "09:00",
    title: String(entry.title || "").trim().slice(0, 180),
    notes: String(entry.notes || "").trim(),
    book_id: entry.book_id || null,
    source: entry.source || "manual",
    completed: Boolean(entry.completed),
    created_at: new Date().toISOString()
  })).filter((r) => r.title);

  if (!rows.length) return;

  if (supabaseClient && !isGuest()) {
    const dbRows = rows.map(({ id, user_id, task_date, hour_slot, title, notes, book_id, source, completed }) => ({
      id, user_id, task_date, hour_slot, title, notes, book_id, source, completed
    }));
    const { data, error } = await supabaseClient.from("study_todos").insert(dbRows).select("*");
    if (error) {
      toast(`Could not save task: ${error.message}`);
      return;
    }
    state.plannerTodos.push(...(data || rows));
  } else {
    state.plannerTodos.push(...rows);
    saveLocalData();
  }
}

async function togglePlannerTodoDone(todoId) {
  const todo = state.plannerTodos.find((t) => t.id === todoId);
  if (!todo) return;
  todo.completed = !todo.completed;
  renderPlanner();

  if (supabaseClient && !isGuest()) {
    const { error } = await supabaseClient
      .from("study_todos")
      .update({ completed: todo.completed })
      .eq("id", todoId)
      .eq("user_id", state.user.id);
    if (error) toast(`Sync error: ${error.message}`);
  } else {
    saveLocalData();
  }
}

async function deletePlannerTodo(todoId) {
  state.plannerTodos = state.plannerTodos.filter((t) => t.id !== todoId);
  renderPlanner();

  if (supabaseClient && !isGuest()) {
    const { error } = await supabaseClient
      .from("study_todos")
      .delete()
      .eq("id", todoId)
      .eq("user_id", state.user.id);
    if (error) toast(`Delete error: ${error.message}`);
  } else {
    saveLocalData();
  }
}

function handlePlannerVoiceToggle() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    if (els.plannerVoiceStatus) {
      els.plannerVoiceStatus.textContent = "Browser mic dictation unavailable here — type or paste your plan below and click Convert!";
    }
    toast("Type your plan or use Chrome/Android mic for Audio Mode");
    return;
  }

  if (state.plannerRecognizing && state.plannerRecObj) {
    state.plannerRecObj.stop();
    return;
  }

  const rec = new SpeechRec();
  rec.lang = els.plannerVoiceLang?.value || "en-IN";
  rec.continuous = true;
  rec.interimResults = true;
  const baseText = (els.plannerVoiceText?.value || "").trim();

  rec.onstart = () => {
    state.plannerRecognizing = true;
    if (els.plannerVoiceBtn) {
      els.plannerVoiceBtn.textContent = "⏹ Stop Speaking";
      els.plannerVoiceBtn.classList.add("primary");
    }
    if (els.plannerVoiceStatus) {
      els.plannerVoiceStatus.textContent = "Listening... speak your Aaj / Kal / Parson hour-wise plan";
    }
  };

  rec.onresult = (event) => {
    let spoken = "";
    for (let i = 0; i < event.results.length; i += 1) {
      spoken += `${event.results[i][0].transcript} `;
    }
    if (els.plannerVoiceText) {
      els.plannerVoiceText.value = baseText ? `${baseText}, ${spoken.trim()}` : spoken.trim();
    }
  };

  rec.onerror = (event) => {
    if (els.plannerVoiceStatus) {
      els.plannerVoiceStatus.textContent = `Mic status: ${event.error || "stopped"} — you can also type your plan below`;
    }
  };

  rec.onend = () => {
    state.plannerRecognizing = false;
    state.plannerRecObj = null;
    if (els.plannerVoiceBtn) {
      els.plannerVoiceBtn.textContent = "🎤 Start Speaking";
      els.plannerVoiceBtn.classList.remove("primary");
    }
    if (els.plannerVoiceStatus && els.plannerVoiceStatus.textContent.startsWith("Listening")) {
      els.plannerVoiceStatus.textContent = "Recording captured! Click 'Convert to Calendar & Hourly Schedule'.";
    }
  };

  state.plannerRecObj = rec;
  rec.start();
}

async function handlePlannerParseAndSave() {
  const transcript = (els.plannerVoiceText?.value || "").trim();
  if (!transcript) {
    toast("Speak or type your study plan first");
    return;
  }

  if (els.plannerParseBtn) {
    els.plannerParseBtn.disabled = true;
    els.plannerParseBtn.textContent = "Converting...";
  }

  try {
    const res = await window.SansBookAI.parseStudyPlan({
      transcript,
      baseDate: state.plannerDate || localTodayIso(),
      books: approvedBooks(),
      supabaseClient,
      isGuest: isGuest()
    });
    const tasks = res?.tasks || [];
    if (!tasks.length) {
      toast("Could not extract tasks — try adding time or topic");
      return;
    }

    const sourceTag = res.provider === "local" ? "voice" : "ai";
    await savePlannerTodosBatch(tasks.map((t) => ({ ...t, source: sourceTag })));

    const firstDate = tasks[0].task_date || state.plannerDate;
    state.plannerDate = firstDate;
    state.plannerMonthDate = `${firstDate.slice(0, 7)}-01`;
    if (els.plannerVoiceText) els.plannerVoiceText.value = "";
    renderPlanner();
    toast(`Added ${tasks.length} study task${tasks.length > 1 ? "s" : ""} (${res.provider === "local" ? "Smart Parser" : res.provider})`);
  } catch (err) {
    toast(`Plan error: ${err.message || "Could not parse"}`);
  } finally {
    if (els.plannerParseBtn) {
      els.plannerParseBtn.disabled = false;
      els.plannerParseBtn.textContent = "Convert to Calendar & Hourly Schedule →";
    }
  }
}

function bindPlannerEvents() {
  els.railPlannerBtn?.addEventListener("click", () => setView("planner"));
  els.plannerAuthCtaBtn?.addEventListener("click", () => {
    if (isGuest()) setView("login");
  });

  els.plannerTodayBtn?.addEventListener("click", () => setPlannerDate(localTodayIso()));
  els.plannerTomorrowBtn?.addEventListener("click", () => setPlannerDate(offsetIso(localTodayIso(), 1)));
  els.plannerDayAfterBtn?.addEventListener("click", () => setPlannerDate(offsetIso(localTodayIso(), 2)));

  els.plannerPrevMonthBtn?.addEventListener("click", () => {
    const [yr, mo] = state.plannerMonthDate.split("-").map(Number);
    const prev = new Date(yr, mo - 2, 1);
    state.plannerMonthDate = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, "0")}-01`;
    renderPlannerCalendar();
  });

  els.plannerNextMonthBtn?.addEventListener("click", () => {
    const [yr, mo] = state.plannerMonthDate.split("-").map(Number);
    const next = new Date(yr, mo, 1);
    state.plannerMonthDate = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, "0")}-01`;
    renderPlannerCalendar();
  });

  els.plannerStatusFilter?.addEventListener("change", () => {
    state.plannerFilter = els.plannerStatusFilter.value || "all";
    renderPlannerHourlySchedule();
  });

  els.plannerTaskDate?.addEventListener("change", () => {
    if (els.plannerTaskDate.value) setPlannerDate(els.plannerTaskDate.value);
  });

  els.plannerAddForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const title = els.plannerTaskTitle?.value.trim() || "";
    if (!title) return;
    const taskDate = els.plannerTaskDate?.value || state.plannerDate || localTodayIso();
    const hourSlot = els.plannerTaskHour?.value || "09:00";
    const bookId = els.plannerTaskBook?.value || null;
    await savePlannerTodosBatch([{ task_date: taskDate, hour_slot: hourSlot, title, book_id: bookId, source: "manual" }]);
    if (els.plannerTaskTitle) els.plannerTaskTitle.value = "";
    setPlannerDate(taskDate);
    toast(`Scheduled "${title}" at ${formatHourLabel(hourSlot)}`);
  });

  els.plannerVoiceBtn?.addEventListener("click", handlePlannerVoiceToggle);
  els.plannerParseBtn?.addEventListener("click", handlePlannerParseAndSave);
  els.plannerClearVoiceBtn?.addEventListener("click", () => {
    if (els.plannerVoiceText) els.plannerVoiceText.value = "";
    if (els.plannerVoiceStatus) els.plannerVoiceStatus.textContent = "Ready · Supports Hinglish, Hindi & English";
  });
}

function dismissSplashLoader(minHoldMs = 700) {
  const splash = els.appSplashLoader;
  if (!splash) return;
  const hideNow = () => {
    splash.classList.add("is-done");
    setTimeout(() => splash.remove(), 600);
  };
  const remaining = Math.max(0, minHoldMs - (performance.now() - BOOT_START_MS));
  setTimeout(hideNow, remaining);
}

async function init() {
  els.appSplashLoader?.addEventListener("click", () => dismissSplashLoader(0));
  setTimeout(() => dismissSplashLoader(0), 2200);

  renderSectionInputs();
  setAuthTab("email_otp");
  bindEvents();
  if (supabaseClient) {
    supabaseClient.auth.onAuthStateChange(async (eventName, session) => {
      if (eventName === "SIGNED_IN" && session?.user && state.user?.id !== session.user.id) {
        state.user = session.user;
        await loadProfile();
        await loadRemoteData();
        finishSignedInFlow(true);
      }
    });
  }

  const catalogPromise = loadExternalCatalog();
  await loadState({ catalogPromise });

  const initial = location.hash.replace("#", "");
  const initialView = initial && VALID_VIEWS.includes(initial)
    ? (initial === "admin" && !isAdmin() ? "home" : initial)
    : (isAdmin() ? "admin" : "home");

  renderAll({ immediateAll: initialView !== "home" });
  setView(initialView);
  dismissSplashLoader(720);

  updateNewsAutoSyncTimer();
  if (initialView === "news") {
    syncResearchNews({ quiet: true });
  } else {
    setTimeout(() => {
      if (!state.newsItems.length && !state.newsLoading) {
        syncResearchNews({ quiet: true });
      }
    }, 4500);
  }
}

init();

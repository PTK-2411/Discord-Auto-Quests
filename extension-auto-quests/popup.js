// Discord Auto Quests - Popup Script (v2.4.2)

// i18n Translations Dictionary (Default: English)
const TRANSLATIONS = {
  en: {
    appTitle: 'Auto Quests',
    subtitle: 'PTK Tool • v2.4.2 by PTKhoa',
    autoRunTitle: 'Auto-run when opening discord.com',
    autoRun: 'Auto',
    notConnected: 'Not connected',
    orbsCount: '-- Orbs',
    tokenLabel: '🔑 Token:',
    noToken: 'No token set',
    extractTabBtn: '📥 From Tab',
    copyTokenBtn: '📋 Copy',
    btnCopyToken: '📋 Copy',
    copyTokenTitle: 'Copy token to clipboard',
    changeToken: 'Change',
    closeToken: 'Close',
    tokenPlaceholder: 'Paste Discord token (or open discord.com)',
    saveBtn: 'Save',
    startNow: 'Start Now',
    stop: 'Stop',
    stopping: 'Stopping...',
    starting: 'Starting...',
    refreshTitle: 'Refresh data from Discord',
    clearLogsTitle: 'Clear logs',
    questsTab: 'Quests',
    logsTab: 'Logs',
    emptyQuestsAllDoneStrong: 'Great job!',
    emptyQuestsAllDoneText: 'You have no active quests remaining.',
    emptyQuestsNoAuthText: 'Open a <strong>discord.com</strong> tab or click below to sync token automatically:',
    syncTokenTabBtn: '📥 Get Token from Discord Tab',
    ready: 'Ready',
    running: 'Running...',
    refreshing: 'Refreshing...',
    progress: 'Progress',
    remaining: 'remaining',
    done: 'Done',
    waiting: 'Waiting',
    claimed: 'Claimed',
    expired: 'Expired',
    failed: 'Failed',
    skipped: 'Skipped',
    runSingleQuest: 'Run',
    showExpiredQuests: 'Show expired quests',
    hideExpiredQuests: 'Hide expired quests',
    toastStartSingleSuccess: 'Quest started!',
    toastAlreadyRunning: 'A process is currently running!',
    footerAuthor: 'PTK Tool by PTKhoa',
    toastAutoEnabled: 'Auto-run enabled when opening Discord.',
    toastAutoDisabled: 'Auto-run disabled.',
    toastStopRequested: 'Requesting stop...',
    toastStartSuccess: 'Quest execution started!',
    toastWorkerError: 'Worker connection error:',
    toastRefreshSuccess: 'Refreshed data from Discord successfully!',
    toastRefreshFailed: 'Failed to refresh:',
    toastLogsCleared: 'All logs cleared.',
    toastTokenSaved: 'Discord account connected successfully!',
    toastTokenInvalid: 'Please enter a valid Discord token.',
    toastTokenExtracted: '✔ Successfully synced token from Discord tab!',
    toastTokenCopied: '✔ Token copied to clipboard!',
    toastNoTokenToCopy: 'No token to copy! Please connect or extract token first.',
    toastCopyFailed: 'Failed to copy token to clipboard.',
    toastNoDiscordTab: 'No Discord tab found. Please open discord.com first!',
    alertNoDiscordTab: 'Please open https://discord.com and log in before extracting token!',
    toastNoTokenFound: 'No token found in Discord tab. Please make sure you are logged in!',
    toastExtractFailed: 'Failed to extract token from Discord tab.',
    alertNoTokenToRun: 'Please connect a Discord account or open discord.com first!',
    updateTitle: 'Update Available!',
    updateDesc: 'New version is available on GitHub.',
    btnAcceptUpdate: 'Update Now',
    btnDismissUpdate: 'Later',
    btnReloadExtension: 'Reload Extension',
    updateDownloading: 'Downloading update from GitHub...',
    updateDownloadSuccess: 'Update downloaded to Downloads! Extract zip and reload extension.',
    updateDownloadFailed: 'Download failed:'
  },
  vi: {
    appTitle: 'Auto Quests',
    subtitle: 'PTK Tool • v2.4.2 by PTKhoa',
    autoRunTitle: 'Tự động chạy khi mở tab discord.com',
    autoRun: 'Tự động',
    notConnected: 'Chưa kết nối',
    orbsCount: '-- Orbs',
    tokenLabel: '🔑 Token:',
    noToken: 'Chưa có token',
    extractTabBtn: '📥 Lấy từ tab',
    copyTokenBtn: '📋 Sao chép',
    btnCopyToken: '📋 Sao chép',
    copyTokenTitle: 'Sao chép token vào clipboard',
    changeToken: 'Đổi',
    closeToken: 'Đóng',
    tokenPlaceholder: 'Dán token Discord (hoặc mở tab discord.com)',
    saveBtn: 'Lưu',
    startNow: 'Chạy ngay',
    stop: 'Dừng lại',
    stopping: 'Đang dừng...',
    starting: 'Đang khởi động...',
    refreshTitle: 'Làm mới dữ liệu từ Discord',
    clearLogsTitle: 'Xóa nhật ký',
    questsTab: 'Nhiệm vụ',
    logsTab: 'Nhật ký (Logs)',
    emptyQuestsAllDoneStrong: 'Tuyệt vời!',
    emptyQuestsAllDoneText: 'Bạn không còn nhiệm vụ nào cần làm.',
    emptyQuestsNoAuthText: 'Mở tab <strong>discord.com</strong> hoặc bấm nút bên dưới để lấy token tự động:',
    syncTokenTabBtn: '📥 Lấy Token từ tab Discord',
    ready: 'Sẵn sàng',
    running: 'Đang chạy...',
    refreshing: 'Đang làm mới...',
    progress: 'Tiến độ',
    remaining: 'còn lại',
    done: 'Đã xong',
    waiting: 'Đang chờ',
    claimed: 'Đã nhận',
    expired: 'Hết hạn',
    failed: 'Thất bại',
    skipped: 'Bỏ qua',
    runSingleQuest: 'Làm',
    showExpiredQuests: 'Hiện nhiệm vụ đã hết hạn',
    hideExpiredQuests: 'Ẩn nhiệm vụ đã hết hạn',
    toastStartSingleSuccess: 'Đã bắt đầu làm nhiệm vụ!',
    toastAlreadyRunning: 'Tiến trình nhiệm vụ đang chạy, vui lòng chờ!',
    footerAuthor: 'PTK Tool by PTKhoa',
    toastAutoEnabled: 'Đã bật tự động làm nhiệm vụ khi mở Discord.',
    toastAutoDisabled: 'Đã tắt chế độ tự động.',
    toastStopRequested: 'Đang yêu cầu dừng tiến trình...',
    toastStartSuccess: 'Đã bắt đầu tiến trình thực thi nhiệm vụ!',
    toastWorkerError: 'Lỗi kết nối worker:',
    toastRefreshSuccess: 'Đã làm mới dữ liệu từ Discord thành công!',
    toastRefreshFailed: 'Không thể làm mới:',
    toastLogsCleared: 'Đã xóa toàn bộ nhật ký.',
    toastTokenSaved: 'Kết nối tài khoản Discord thành công!',
    toastTokenInvalid: 'Vui lòng dán token Discord hợp lệ.',
    toastTokenExtracted: '✔ Đã tự động kết nối tài khoản Discord từ tab!',
    toastTokenCopied: '✔ Đã sao chép token vào clipboard!',
    toastNoTokenToCopy: 'Chưa có token để sao chép! Vui lòng kết nối tài khoản trước.',
    toastCopyFailed: 'Không thể sao chép token vào clipboard.',
    toastNoDiscordTab: 'Chưa mở tab Discord. Hãy mở discord.com trước!',
    alertNoDiscordTab: 'Vui lòng mở tab https://discord.com và đăng nhập trước khi lấy token!',
    toastNoTokenFound: 'Chưa tìm thấy token trong tab Discord. Hãy đăng nhập tài khoản!',
    toastExtractFailed: 'Không thể trích xuất token từ tab Discord.',
    alertNoTokenToRun: 'Vui lòng kết nối tài khoản Discord hoặc mở tab discord.com trước!',
    updateTitle: 'Có phiên bản mới!',
    updateDesc: 'Đã có bản cập nhật mới trên GitHub.',
    btnAcceptUpdate: 'Cập nhật ngay',
    btnDismissUpdate: 'Để sau',
    btnReloadExtension: 'Tải lại tiện ích',
    updateDownloading: 'Đang tải bản cập nhật từ GitHub...',
    updateDownloadSuccess: 'Đã tải thành công vào thư mục Tải về! Hãy giải nén file zip và tải lại tiện ích.',
    updateDownloadFailed: 'Tải thất bại:'
  }
};

// Log string translations between English and Vietnamese
const LOG_TRANSLATIONS = [
  { vi: 'Mở trình duyệt khi bật tự động — đang kiểm tra nhiệm vụ và thực hiện...', en: 'Browser opened with Auto-run enabled — checking quests and executing...' },
  { vi: 'Khởi động tiến trình Discord Auto Quests...', en: 'Starting Discord Auto Quests process...' },
  { vi: 'Khởi động tiến trình làm nhiệm vụ đơn lẻ', en: 'Starting single quest execution' },
  { vi: 'Bắt đầu thực hiện nhiệm vụ:', en: 'Starting execution for quest:' },
  { vi: 'Tìm thấy nhiệm vụ:', en: 'Found quest:' },
  { vi: 'không khả dụng hoặc đã hoàn thành.', en: 'is not available or already completed.' },
  { vi: 'Đã xử lý xong nhiệm vụ', en: 'Single quest' },
  { vi: 'Discord Auto Quests Extension đã sẵn sàng hoạt động!', en: 'Discord Auto Quests Extension is ready!' },
  { vi: 'Phát hiện tiến trình chưa hoàn tất sau khi khởi động lại trình duyệt. Đang tiếp tục...', en: 'Detected unfinished run after browser restart. Resuming...' },
  { vi: 'Kích hoạt chế độ Auto Quests tự động...', en: 'Triggering automatic Quest execution...' },
  { vi: 'Đã tự động kết nối tài khoản Discord', en: 'Automatically connected Discord account' },
  { vi: 'Đã tự động nhận diện tài khoản Discord từ tab đang mở!', en: 'Recognized Discord account from open tab!' },
  { vi: 'Đăng nhập thành công:', en: 'Logged in successfully:' },
  { vi: 'Số Orbs hiện tại:', en: 'Current Orbs balance:' },
  { vi: 'Tổng kết số Orbs hiện tại:', en: 'Final Orbs balance:' },
  { vi: 'Không có nhiệm vụ nào cần làm. Bạn đã hoàn tất hết!', en: 'No active quests remaining. All caught up!' },
  { vi: 'nhiệm vụ — chạy song song tất cả...', en: 'quests — running all in parallel...' },
  { vi: 'Tìm thấy', en: 'Found' },
  { vi: 'Đang xử lý:', en: 'Processing:' },
  { vi: 'Đang ghi danh (enroll) quest:', en: 'Enrolling quest:' },
  { vi: 'Đã ghi danh thành công!', en: 'Enrolled successfully!' },
  { vi: 'Ghi danh thất bại:', en: 'Enrollment failed:' },
  { vi: 'Bắt đầu xem video', en: 'Starting video watch' },
  { vi: 'Lỗi gửi tiến độ video:', en: 'Video progress error:' },
  { vi: 'Đang bị giới hạn tần suất (Rate limit 429). Tạm dừng', en: 'Rate limited (429). Pausing for' },
  { vi: 'Bắt đầu chạy nhiệm vụ chơi game', en: 'Starting game play quest' },
  { vi: 'heartbeat mỗi 60s', en: 'heartbeat every 60s' },
  { vi: 'Không tìm thấy Application ID cho quest', en: 'Application ID not found for quest' },
  { vi: 'Tiến độ:', en: 'Progress:' },
  { vi: 'còn lại', en: 'remaining' },
  { vi: 'Lỗi gửi heartbeat:', en: 'Heartbeat error:' },
  { vi: 'chưa hỗ trợ tự động trên trình duyệt. Bỏ qua.', en: 'is not supported for browser automation. Skipping.' },
  { vi: 'Đã hoàn thành nhiệm vụ:', en: 'Completed quest:' },
  { vi: 'Đang nhận thưởng...', en: 'Claiming reward...' },
  { vi: 'Nhận thưởng thành công:', en: 'Reward claimed successfully:' },
  { vi: 'Nhận thưởng thất bại:', en: 'Reward claim failed:' },
  { vi: 'Nhiệm vụ', en: 'Quest' },
  { vi: 'chưa thể hoàn thành.', en: 'could not be completed.' },
  { vi: 'Đã dừng thực thi theo yêu cầu của bạn.', en: 'Execution stopped as requested.' },
  { vi: 'Tất cả nhiệm vụ khả dụng đã được xử lý xong!', en: 'All available quests have been processed!' },
  { vi: 'Lỗi tiến trình:', en: 'Execution error:' },
  { vi: 'Đang yêu cầu dừng tiến trình...', en: 'Requesting stop...' },
  { vi: 'Đã làm mới dữ liệu từ Discord!', en: 'Refreshed data from Discord successfully!' },
  { vi: 'Lỗi làm mới:', en: 'Refresh error:' },
  { vi: 'Đã lưu và kết nối token thủ công thành công!', en: 'Saved and connected token manually!' },
  { vi: 'Token không hợp lệ hoặc lỗi Discord:', en: 'Invalid token or Discord error:' },
  { vi: 'Quá trình đang chạy, vui lòng chờ...', en: 'Process is currently running, please wait...' },
  { vi: 'Tự động nhận thưởng:', en: 'Auto-claimed reward:' }
];

function localizeLogText(text) {
  if (!text || typeof text !== 'string') return text;
  let result = text;
  if (currentLang === 'en') {
    for (const item of LOG_TRANSLATIONS) {
      if (result.includes(item.vi)) {
        result = result.split(item.vi).join(item.en);
      }
    }
  } else if (currentLang === 'vi') {
    for (const item of LOG_TRANSLATIONS) {
      if (result.includes(item.en)) {
        result = result.split(item.en).join(item.vi);
      }
    }
  }
  return result;
}

let currentLang = 'en'; // Default language is English

function t(key) {
  return (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key]) || TRANSLATIONS.en[key] || key;
}

// Elements
const autoRunToggle = document.getElementById('autoRunToggle');
const autoRunLabel = document.getElementById('autoRunLabel');
const autoRunText = document.getElementById('autoRunText');
const langBtnEn = document.getElementById('langBtnEn');
const langBtnVi = document.getElementById('langBtnVi');

const userAvatar = document.getElementById('userAvatar');
const userStatusDot = document.getElementById('userStatusDot');
const userName = document.getElementById('userName');
const userId = document.getElementById('userId');
const userOrbs = document.getElementById('userOrbs');

const runBtn = document.getElementById('runBtn');
const runBtnIcon = document.getElementById('runBtnIcon');
const runBtnText = document.getElementById('runBtnText');
const refreshBtn = document.getElementById('refreshBtn');
const refreshIcon = document.getElementById('refreshIcon') || (refreshBtn ? refreshBtn.querySelector('.btn-icon') : null);
const clearLogsBtn = document.getElementById('clearLogsBtn');
const questCount = document.getElementById('questCount');
const questList = document.getElementById('questList');
const logConsole = document.getElementById('logConsole');
const statusIndicator = document.getElementById('statusIndicator');
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const questsTabBtn = document.getElementById('questsTabBtn');
const logsTabBtn = document.getElementById('logsTabBtn');
const toastEl = document.getElementById('toast');

const tokenBadgeLabel = document.getElementById('tokenBadgeLabel');
const tokenStatusText = document.getElementById('tokenStatusText');
const toggleTokenBtn = document.getElementById('toggleTokenBtn');
const extractTabTokenBtn = document.getElementById('extractTabTokenBtn');
const btnCopyToken = document.getElementById('btnCopyToken') || document.getElementById('copyTokenBtn');
const tokenInputRow = document.getElementById('tokenInputRow');
const tokenInput = document.getElementById('tokenInput');
const saveTokenBtn = document.getElementById('saveTokenBtn');
const footerAuthor = document.getElementById('footerAuthor');

// Update banner elements
const updateBanner = document.getElementById('updateBanner');
const updateBannerTitle = document.getElementById('updateBannerTitle');
const updateBannerVersion = document.getElementById('updateBannerVersion');
const updateBannerDesc = document.getElementById('updateBannerDesc');
const btnAcceptUpdate = document.getElementById('btnAcceptUpdate');
const btnDismissUpdate = document.getElementById('btnDismissUpdate');
const btnReloadExtension = document.getElementById('btnReloadExtension');
let currentUpdateState = null;

// Special Event banner elements
const eventBanner = document.getElementById('eventBanner');
const eventBannerIcon = document.getElementById('eventBannerIcon');
const eventBannerTitle = document.getElementById('eventBannerTitle');
const eventBannerDesc = document.getElementById('eventBannerDesc');
const btnDismissEvent = document.getElementById('btnDismissEvent');
let activeSpecialEvent = null;
let isEventDismissedThisSession = false;

// Special celebration events configuration
const SPECIAL_EVENTS = [
  {
    id: 'ptk_birthday',
    // 1 week before 24/11 (from 17/11) to the end of 24/11
    startMonth: 11,
    startDay: 17,
    endMonth: 11,
    endDay: 24,
    icon: '🎂',
    title: {
      en: 'Happy Birthday PTKhoa! 🎉',
      vi: 'Chúc Mừng Sinh Nhật Tác Giả PTKhoa! 🎉'
    },
    desc: {
      en: 'Wishing PTKhoa a joyful birthday and continued success with Discord Auto Quests!',
      vi: 'Chúc PTKhoa một ngày sinh nhật thật nhiều niềm vui, sức khỏe và luôn thành công!'
    }
  },
  {
    id: 'new_year',
    // 31/12 to 02/01
    startMonth: 12,
    startDay: 31,
    endMonth: 1,
    endDay: 2,
    icon: '🎆',
    title: {
      en: 'Happy New Year! 🎆',
      vi: 'Chúc Mừng Năm Mới! 🎆'
    },
    desc: {
      en: 'Wishing you a happy, healthy, and successful New Year!',
      vi: 'Chúc bạn một năm mới an khang thịnh vượng, dồi dào sức khỏe và vạn sự như ý!'
    }
  },
  {
    id: 'womens_day',
    // 08/03 (Quốc tế Phụ nữ)
    startMonth: 3,
    startDay: 8,
    endMonth: 3,
    endDay: 8,
    icon: '💐',
    title: {
      en: "Happy International Women's Day! 💐",
      vi: 'Chúc Mừng Ngày Quốc Tế Phụ Nữ 8/3! 💐'
    },
    desc: {
      en: 'Wishing all amazing women happiness, joy, and success!',
      vi: 'Chúc một nửa thế giới luôn xinh đẹp, rạng rỡ, hạnh phúc và thành công!'
    }
  },
  {
    id: 'august_3rd',
    // 03/08
    startMonth: 8,
    startDay: 3,
    endMonth: 8,
    endDay: 3,
    icon: '✨',
    title: {
      en: 'Special Celebration (Aug 3)! ✨',
      vi: 'Sự Kiện Đặc Biệt 3/8! ✨'
    },
    desc: {
      en: 'Wishing you a wonderful day and happy questing!',
      vi: 'Chúc bạn một ngày tuyệt vời và làm nhiệm vụ Discord thật suôn sẻ!'
    }
  },
  {
    id: 'vietnam_national_day',
    // 02/09 (Quốc khánh Việt Nam)
    startMonth: 9,
    startDay: 2,
    endMonth: 9,
    endDay: 2,
    icon: '⭐',
    title: {
      en: 'Happy Vietnam National Day! ⭐',
      vi: 'Chúc Mừng Quốc Khánh Việt Nam 2/9! ⭐'
    },
    desc: {
      en: 'Celebrating Vietnam National Day with pride and joy!',
      vi: 'Nhiệt liệt chào mừng ngày Quốc khánh 2/9! Tự hào Việt Nam!'
    }
  },
  {
    id: 'halloween',
    // 31/10
    startMonth: 10,
    startDay: 31,
    endMonth: 10,
    endDay: 31,
    icon: '🎃',
    title: {
      en: 'Happy Halloween! 🎃',
      vi: 'Chúc Mừng Halloween! 🎃'
    },
    desc: {
      en: 'Trick or treat! Wishing you a spooktacular and fun day!',
      vi: 'Chúc bạn một mùa Halloween thú vị, bất ngờ và ngập tràn niềm vui!'
    }
  },
  {
    id: 'christmas',
    // 24/12 to 25/12
    startMonth: 12,
    startDay: 24,
    endMonth: 12,
    endDay: 25,
    icon: '🎄',
    title: {
      en: 'Merry Christmas! 🎄',
      vi: 'Chúc Mừng Giáng Sinh! 🎄'
    },
    desc: {
      en: 'Wishing you peace, warmth, and holiday joy!',
      vi: 'Chúc bạn một mùa Giáng sinh an lành, ấm áp và hạnh phúc bên gia đình!'
    }
  }
];

function isDateInEventRange(month, day, event) {
  const { startMonth, startDay, endMonth, endDay } = event;
  if (startMonth === endMonth) {
    return month === startMonth && day >= startDay && day <= endDay;
  }
  if (startMonth < endMonth) {
    if (month === startMonth) return day >= startDay;
    if (month === endMonth) return day <= endDay;
    return month > startMonth && month < endMonth;
  }
  if (startMonth > endMonth) {
    if (month === startMonth) return day >= startDay;
    if (month === endMonth) return day <= endDay;
    return month > startMonth || month < endMonth;
  }
  return false;
}

function getActiveSpecialEvent(date = new Date()) {
  const month = date.getMonth() + 1;
  const day = date.getDate();
  for (const ev of SPECIAL_EVENTS) {
    if (isDateInEventRange(month, day, ev)) {
      return ev;
    }
  }
  return null;
}

function showSpecialEventBanner(event) {
  if (!eventBanner) return;
  eventBanner.classList.remove('hidden');
  if (eventBannerIcon) eventBannerIcon.textContent = event.icon || '🎉';
  const titleText = (event.title && (event.title[currentLang] || event.title.en)) || '';
  const descText = (event.desc && (event.desc[currentLang] || event.desc.en)) || '';
  if (eventBannerTitle) eventBannerTitle.textContent = titleText;
  if (eventBannerDesc) eventBannerDesc.textContent = descText;
}

async function renderSpecialEventBanner(event = getActiveSpecialEvent()) {
  activeSpecialEvent = event;
  if (!eventBanner) return;

  if (!event || isEventDismissedThisSession) {
    eventBanner.classList.add('hidden');
    return;
  }

  showSpecialEventBanner(event);

  const todayStr = new Date().toISOString().split('T')[0];
  const dismissKey = `dismissed_event_${event.id}_${todayStr}`;
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    try {
      const res = await chrome.storage.local.get([dismissKey]);
      if (res && res[dismissKey]) {
        eventBanner.classList.add('hidden');
      }
    } catch {}
  }
}

function parseSemVer(versionStr) {
  if (typeof versionStr !== 'string') return [0, 0, 0];
  const cleaned = versionStr.trim().replace(/^[vV]/, '');
  const parts = cleaned.split(/[-+]/)[0].split('.').map(n => parseInt(n, 10) || 0);
  while (parts.length < 3) parts.push(0);
  return parts.slice(0, 3);
}

function compareVersions(local, remote) {
  const [lMajor, lMinor, lPatch] = parseSemVer(local);
  const [rMajor, rMinor, rPatch] = parseSemVer(remote);

  if (lMajor !== rMajor) return lMajor > rMajor ? 1 : -1;
  if (lMinor !== rMinor) return lMinor > rMinor ? 1 : -1;
  if (lPatch !== rPatch) return lPatch > rPatch ? 1 : -1;
  return 0;
}

function renderUpdateBanner(updateState) {
  currentUpdateState = updateState || null;
  if (!updateBanner) return;
  const currentManifestVer = (typeof chrome !== 'undefined' && chrome.runtime?.getManifest?.()?.version) || '2.4.1';
  if (!updateState || !updateState.updateAvailable || compareVersions(currentManifestVer, updateState.latestVersion) >= 0) {
    updateBanner.classList.add('hidden');
    return;
  }

  updateBanner.classList.remove('hidden');
  if (updateBannerTitle) updateBannerTitle.textContent = t('updateTitle');
  if (updateBannerVersion) {
    updateBannerVersion.textContent = `v${currentManifestVer} → v${updateState.latestVersion}`;
  }
  if (updateBannerDesc) updateBannerDesc.textContent = t('updateDesc');
  if (btnAcceptUpdate) {
    btnAcceptUpdate.textContent = t('btnAcceptUpdate');
    btnAcceptUpdate.disabled = false;
    btnAcceptUpdate.classList.remove('hidden');
  }
  if (btnDismissUpdate) {
    btnDismissUpdate.textContent = t('btnDismissUpdate');
    btnDismissUpdate.classList.remove('hidden');
  }
  if (btnReloadExtension) {
    btnReloadExtension.textContent = t('btnReloadExtension');
    btnReloadExtension.classList.add('hidden');
  }
}

let isCurrentlyRunning = false;
let isCurrentlyStopping = false;
let toastTimer = null;
let isRefreshing = false;
let lastCachedQuests = [];
let lastCachedUser = null;
let lastCachedOrbs = null;
let currentToken = '';

// Connect persistent port to keep worker alive while popup is open
let backgroundPort = null;
if (typeof chrome !== 'undefined' && chrome.runtime && typeof chrome.runtime.connect === 'function') {
  try {
    backgroundPort = chrome.runtime.connect({ name: 'popup' });
    backgroundPort.onMessage.addListener(handleIncomingMessage);
  } catch (e) {
    console.warn('Could not establish persistent port to worker:', e);
  }
}

function showToast(message, type = 'info') {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.className = `toast ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.className = 'toast hidden';
  }, 3500);
}

function maskToken(token) {
  if (!token || typeof token !== 'string') return t('noToken');
  const tStr = token.trim();
  if (tStr.length <= 10) return '••••••••';
  return tStr.slice(0, 6) + '...' + tStr.slice(-4);
}

function getTaskIcon(type) {
  switch (type) {
    case 'WATCH_VIDEO':
    case 'WATCH_VIDEO_ON_MOBILE':
      return '🎬';
    case 'PLAY_ON_DESKTOP':
      return '🎮';
    case 'STREAM_ON_DESKTOP':
      return '📡';
    case 'PLAY_ACTIVITY':
      return '🕹️';
    case 'PLAY_ON_XBOX':
    case 'PLAY_ON_PLAYSTATION':
      return '🎯';
    default:
      return '🎮';
  }
}

function renderUser(user, orbs) {
  lastCachedUser = user;
  lastCachedOrbs = orbs;

  if (user && user.id) {
    if (userName) userName.textContent = user.global_name || user.username;
    if (userId) userId.textContent = `@${user.username}`;
    if (userStatusDot) userStatusDot.classList.add('online');

    if (userAvatar) {
      if (user.avatar) {
        userAvatar.src = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=80`;
      } else {
        userAvatar.src = 'icons/icon48.png';
      }
    }
  } else {
    if (userName) userName.textContent = t('notConnected');
    if (userId) userId.textContent = '#0000';
    if (userStatusDot) userStatusDot.classList.remove('online');
    if (userAvatar) userAvatar.src = 'icons/icon48.png';
  }

  if (userOrbs) {
    if (orbs !== undefined && orbs !== null) {
      userOrbs.textContent = `${orbs} Orbs`;
    } else {
      userOrbs.textContent = t('orbsCount');
    }
  }
}

function formatCountdown(countdown) {
  if (countdown <= 0) return t('done');
  const m = Math.floor(countdown / 60);
  const s = countdown % 60;
  return m > 0 ? `${m}m ${s}s ${t('remaining')}` : `${s}s ${t('remaining')}`;
}

let showExpiredQuests = false;

function toggleExpiredQuests(forceVal) {
  if (typeof forceVal === 'boolean') {
    showExpiredQuests = forceVal;
  } else {
    showExpiredQuests = !showExpiredQuests;
  }
  renderQuests(lastCachedQuests);
}

function renderQuests(quests = []) {
  lastCachedQuests = quests;
  if (questCount) questCount.textContent = quests.length;
  if (!questList) return;

  const expiredQuests = quests.filter(q => q.state === 'expired');
  const activeQuests = quests.filter(q => q.state !== 'expired');
  const displayQuests = showExpiredQuests ? quests : activeQuests;

  if (quests.length === 0) {
    const isUserConnected = userName && userName.textContent !== t('notConnected') && userName.textContent !== 'Not connected' && userName.textContent !== 'Chưa kết nối';
    if (isUserConnected) {
      questList.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">✨</span>
          <p><strong>${t('emptyQuestsAllDoneStrong')}</strong> ${t('emptyQuestsAllDoneText')}</p>
        </div>
      `;
    } else {
      questList.innerHTML = `
        <div class="empty-state">
          <span class="empty-icon">🎮</span>
          <p>${t('emptyQuestsNoAuthText')}</p>
          <button id="syncDiscordBtn" class="btn btn-primary" style="margin-top: 10px; width: auto; font-size: 12px; padding: 7px 16px;">${t('syncTokenTabBtn')}</button>
        </div>
      `;
      const syncBtn = document.getElementById('syncDiscordBtn');
      if (syncBtn) {
        syncBtn.addEventListener('click', () => extractTokenFromActiveTab(true));
      }
    }
    return;
  }

  // If all quests are expired and showExpiredQuests is false, show empty message with toggle button
  if (displayQuests.length === 0 && expiredQuests.length > 0) {
    questList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">✨</span>
        <p><strong>${t('emptyQuestsAllDoneStrong')}</strong> ${t('emptyQuestsAllDoneText')}</p>
      </div>
      <div class="expired-toggle-wrap">
        <button type="button" id="btnToggleExpired" class="btn-toggle-expired">
          👁️ ${t('showExpiredQuests')} (${expiredQuests.length})
        </button>
      </div>
    `;
    const toggleBtn = questList.querySelector ? questList.querySelector('#btnToggleExpired') : document.getElementById('btnToggleExpired');
    if (toggleBtn && toggleBtn.addEventListener) {
      toggleBtn.addEventListener('click', () => {
        showExpiredQuests = true;
        renderQuests(lastCachedQuests);
      });
    }
    return;
  }

  // Update in-place to avoid UI flicker
  const existingCards = questList.querySelectorAll('.quest-card');
  const canUpdateInPlace = existingCards.length === displayQuests.length;

  if (canUpdateInPlace) {
    let matchesAll = true;
    for (let i = 0; i < displayQuests.length; i++) {
      if (existingCards[i].dataset.questId !== displayQuests[i].id) {
        matchesAll = false;
        break;
      }
    }

    if (matchesAll) {
      displayQuests.forEach((q, i) => {
        const card = existingCards[i];
        const isRunningThis = q.state === 'running';
        const percent = Math.min(100, Math.max(0, Math.round(((q.target - q.countdown) / (q.target || 1)) * 100))) || 0;
        const isDone = q.state === 'done' || q.state === 'claimed';

        if (isRunningThis) {
          card.classList.add('running');
        } else {
          card.classList.remove('running');
        }

        const fill = card.querySelector('.progress-fill');
        if (fill) {
          fill.style.width = `${percent}%`;
          if (isDone) fill.classList.add('done');
          else fill.classList.remove('done');
        }

        const footerSpan = card.querySelector('.quest-footer-info');
        if (footerSpan) {
          footerSpan.textContent = `${t('progress')}: ${percent}% (${formatCountdown(q.countdown)})`;
        }

        const badge = card.querySelector('.status-badge');
        if (badge) {
          badge.className = `status-badge ${q.state}`;
          badge.textContent = t(q.state) || q.state;
        }

        const actionBtn = card.querySelector('.btn-quest-action');
        if (actionBtn) {
          if (q.state === 'expired') {
            actionBtn.style.display = 'none';
          } else {
            actionBtn.style.display = '';
            const isActionDisabled = isDone || isCurrentlyRunning || isCurrentlyStopping;
            actionBtn.disabled = isActionDisabled;
            if (isDone) {
              actionBtn.className = 'btn-quest-action done';
              actionBtn.textContent = `✔ ${t('done')}`;
            } else if (isRunningThis) {
              actionBtn.className = 'btn-quest-action running';
              actionBtn.textContent = `⏳ ${t('running')}`;
            } else {
              actionBtn.className = 'btn-quest-action';
              actionBtn.textContent = `▶ ${t('runSingleQuest')}`;
            }
          }
        }
      });

      // Update toggle button text if present
      const toggleBtn = questList.querySelector ? questList.querySelector('#btnToggleExpired') : null;
      if (toggleBtn && expiredQuests.length > 0) {
        toggleBtn.textContent = `${showExpiredQuests ? `🙈 ${t('hideExpiredQuests')}` : `👁️ ${t('showExpiredQuests')}`} (${expiredQuests.length})`;
      }
      return;
    }
  }

  // Render cards
  questList.innerHTML = '';
  displayQuests.forEach((q) => {
    const card = document.createElement('div');
    const isRunningThis = q.state === 'running';
    card.className = `quest-card ${isRunningThis ? 'running' : ''}`;
    card.dataset.questId = q.id;

    const isExpired = q.state === 'expired';
    const percent = Math.min(100, Math.max(0, Math.round(((q.target - q.countdown) / (q.target || 1)) * 100))) || 0;
    const isDone = q.state === 'done' || q.state === 'claimed';
    const isActionDisabled = isDone || isCurrentlyRunning || isCurrentlyStopping || isExpired;
    const actionText = isDone ? `✔ ${t('done')}` : (isRunningThis ? `⏳ ${t('running')}` : `▶ ${t('runSingleQuest')}`);
    const actionClass = isDone ? 'done' : (isRunningThis ? 'running' : '');
    const actionBtnHtml = isExpired ? '' : `<button type="button" class="btn-quest-action ${actionClass}" data-quest-id="${q.id}" ${isActionDisabled ? 'disabled' : ''} title="${isDone ? t('done') : t('runSingleQuest')}">${actionText}</button>`;

    card.innerHTML = `
      <div class="quest-header">
        <div class="quest-title-wrap">
          <span class="quest-icon">${getTaskIcon(q.taskType)}</span>
          <span class="quest-name" title="${q.name}">${q.name}</span>
        </div>
        <span class="quest-reward">${q.reward}</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill ${isDone ? 'done' : ''}" style="width: ${percent}%;"></div>
      </div>
      <div class="quest-footer">
        <span class="quest-footer-info">${t('progress')}: ${percent}% (${formatCountdown(q.countdown)})</span>
        <div class="quest-card-actions">
          ${actionBtnHtml}
          <span class="status-badge ${q.state}">${t(q.state) || q.state}</span>
        </div>
      </div>
    `;

    const singleBtn = card.querySelector ? card.querySelector('.btn-quest-action') : null;
    if (singleBtn && singleBtn.addEventListener) {
      singleBtn.dataset.questId = q.id;
      singleBtn.addEventListener('click', (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        startSingleQuest(q.id);
      });
    }

    questList.appendChild(card);
  });

  // Append toggle button if there are expired quests
  if (expiredQuests.length > 0) {
    const toggleWrap = document.createElement('div');
    toggleWrap.className = 'expired-toggle-wrap';
    const toggleBtnText = showExpiredQuests ? `🙈 ${t('hideExpiredQuests')}` : `👁️ ${t('showExpiredQuests')}`;
    toggleWrap.innerHTML = `
      <button type="button" id="btnToggleExpired" class="btn-toggle-expired">
        ${toggleBtnText} (${expiredQuests.length})
      </button>
    `;
    const toggleBtn = toggleWrap.querySelector ? toggleWrap.querySelector('#btnToggleExpired') : null;
    if (toggleBtn && toggleBtn.addEventListener) {
      toggleBtn.addEventListener('click', () => {
        showExpiredQuests = !showExpiredQuests;
        renderQuests(lastCachedQuests);
      });
    }
    questList.appendChild(toggleWrap);
  }
}

let lastCachedLogs = [];

function renderLogs(logs = []) {
  lastCachedLogs = logs || [];
  if (!logConsole) return;
  logConsole.innerHTML = '';
  lastCachedLogs.forEach(log => {
    appendLogEntry(log, false);
  });
  logConsole.scrollTop = logConsole.scrollHeight;
}

function appendLogEntry(log, scroll = true) {
  if (!logConsole || !log) return;
  const entry = document.createElement('div');
  entry.className = `log-entry ${log.level || 'info'}`;
  const localized = localizeLogText(log.text);
  entry.innerHTML = `
    <span class="log-time">[${log.time || ''}]</span>
    <span class="log-text">${localized}</span>
  `;
  logConsole.appendChild(entry);
  if (scroll) {
    logConsole.scrollTop = logConsole.scrollHeight;
  }
}

function updateRunningUI(running, isStopping = false) {
  isCurrentlyRunning = running;
  isCurrentlyStopping = isStopping;
  if (!runBtn) return;
  runBtn.disabled = false;

  if (questList && questList.querySelectorAll) {
    const actionBtns = questList.querySelectorAll('.btn-quest-action');
    if (actionBtns && actionBtns.length > 0) {
      actionBtns.forEach(btn => {
        if (!btn.classList.contains('done')) {
          btn.disabled = running || isStopping;
        }
      });
    }
  }

  if (isStopping) {
    runBtn.classList.add('running');
    runBtn.disabled = true;
    if (runBtnIcon) runBtnIcon.textContent = '⏳';
    if (runBtnText) runBtnText.textContent = t('stopping');
    if (statusIndicator) {
      statusIndicator.textContent = t('stopping');
      statusIndicator.className = 'status-pill stopping';
    }
  } else if (running) {
    runBtn.classList.add('running');
    if (runBtnIcon) runBtnIcon.textContent = '⏹';
    if (runBtnText) runBtnText.textContent = t('stop');
    if (statusIndicator) {
      statusIndicator.textContent = t('running');
      statusIndicator.className = 'status-pill running';
    }
  } else {
    runBtn.classList.remove('running');
    if (runBtnIcon) runBtnIcon.textContent = '⚡';
    if (runBtnText) runBtnText.textContent = t('startNow');
    if (statusIndicator) {
      statusIndicator.textContent = t('ready');
      statusIndicator.className = 'status-pill ready';
    }
  }
}

function applyTranslations() {
  // Update toggle buttons active class
  if (langBtnEn) {
    if (currentLang === 'en') langBtnEn.classList.add('active');
    else langBtnEn.classList.remove('active');
  }
  if (langBtnVi) {
    if (currentLang === 'vi') langBtnVi.classList.add('active');
    else langBtnVi.classList.remove('active');
  }

  // Header & Controls
  const appTitleEl = document.getElementById('appTitle');
  if (appTitleEl) appTitleEl.textContent = t('appTitle');
  const appSubtitleEl = document.getElementById('appSubtitle');
  if (appSubtitleEl) appSubtitleEl.textContent = t('subtitle');
  if (autoRunLabel) autoRunLabel.title = t('autoRunTitle');
  if (autoRunText) autoRunText.textContent = t('autoRun');

  // Token Bar
  if (tokenBadgeLabel) tokenBadgeLabel.textContent = t('tokenLabel');
  if (extractTabTokenBtn) extractTabTokenBtn.textContent = t('extractTabBtn');
  if (btnCopyToken) {
    btnCopyToken.textContent = t('btnCopyToken');
    btnCopyToken.title = t('copyTokenTitle');
  }
  if (toggleTokenBtn && tokenInputRow) {
    toggleTokenBtn.textContent = tokenInputRow.classList.contains('hidden') ? t('changeToken') : t('closeToken');
  }
  if (tokenInput) tokenInput.placeholder = t('tokenPlaceholder');
  if (saveTokenBtn) saveTokenBtn.textContent = t('saveBtn');

  // Action Bar titles
  if (refreshBtn) refreshBtn.title = t('refreshTitle');
  if (clearLogsBtn) clearLogsBtn.title = t('clearLogsTitle');

  // Tabs
  if (questsTabBtn) {
    questsTabBtn.innerHTML = `${t('questsTab')} (<span id="questCount">${lastCachedQuests.length}</span>)`;
  }
  if (logsTabBtn) logsTabBtn.textContent = t('logsTab');

  // User & Status
  if (!lastCachedUser) {
    if (userName) userName.textContent = t('notConnected');
    if (userOrbs) userOrbs.textContent = t('orbsCount');
  }
  if (footerAuthor) footerAuthor.textContent = t('footerAuthor');

  // Update token masked text if empty
  if (tokenStatusText) {
    chrome.storage.local.get(['token']).then(d => {
      if (!d.token) tokenStatusText.textContent = t('noToken');
    });
  }

  // Update buttons
  updateRunningUI(isCurrentlyRunning, isCurrentlyStopping);

  // Re-render quests with new language
  renderQuests(lastCachedQuests);

  // Re-render logs with new language
  if (lastCachedLogs && lastCachedLogs.length > 0) {
    renderLogs(lastCachedLogs);
  }

  // Update banner translations
  if (updateBanner && !updateBanner.classList.contains('hidden') && currentUpdateState) {
    if (updateBannerTitle) updateBannerTitle.textContent = t('updateTitle');
    if (updateBannerDesc) updateBannerDesc.textContent = t('updateDesc');
    if (btnAcceptUpdate && !btnAcceptUpdate.disabled) btnAcceptUpdate.textContent = t('btnAcceptUpdate');
    if (btnDismissUpdate) btnDismissUpdate.textContent = t('btnDismissUpdate');
    if (btnReloadExtension) btnReloadExtension.textContent = t('btnReloadExtension');
  }

  // Update special event banner language if visible
  if (eventBanner && !eventBanner.classList.contains('hidden') && activeSpecialEvent) {
    showSpecialEventBanner(activeSpecialEvent);
  }
}

function setLanguage(lang) {
  currentLang = (lang === 'vi') ? 'vi' : 'en';
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    chrome.storage.local.set({ appLang: currentLang });
  }
  applyTranslations();
}

async function loadData() {
  const data = await chrome.storage.local.get([
    'user',
    'orbs',
    'quests',
    'logs',
    'isRunning',
    'isStopping',
    'autoRunEnabled',
    'token',
    'appLang'
  ]);

  // Load language (default to en)
  currentLang = (data.appLang === 'vi') ? 'vi' : 'en';
  applyTranslations();

  renderUser(data.user, data.orbs);
  renderQuests(data.quests);
  renderLogs(data.logs);
  updateRunningUI(Boolean(data.isRunning), Boolean(data.isStopping));

  currentToken = data.token || '';
  if (tokenStatusText) {
    tokenStatusText.textContent = maskToken(data.token);
  }

  if (data.autoRunEnabled !== undefined && autoRunToggle) {
    autoRunToggle.checked = data.autoRunEnabled;
  }

  // Check update status
  checkUpdateStatus();

  // Render special event celebration banner if active
  renderSpecialEventBanner();
}

async function checkUpdateStatus() {
  try {
    const res = await chrome.storage.local.get(['updateState', 'dismissedUpdateVersion']);
    if (res.updateState) {
      currentUpdateState = res.updateState;
      if (res.dismissedUpdateVersion !== res.updateState.latestVersion) {
        renderUpdateBanner(res.updateState);
      }
    }
  } catch (e) {
    console.warn('Storage read updateState error:', e);
  }

  try {
    chrome.runtime.sendMessage({ action: 'CHECK_UPDATE' }, (resp) => {
      if (chrome.runtime?.lastError) return;
      if (resp && resp.success && resp.updateState) {
        currentUpdateState = resp.updateState;
        chrome.storage.local.get(['dismissedUpdateVersion']).then(d => {
          if (d.dismissedUpdateVersion !== resp.updateState.latestVersion) {
            renderUpdateBanner(resp.updateState);
          }
        }).catch(() => {});
      }
    });
  } catch (e) {
    console.warn('SendMessage CHECK_UPDATE error:', e);
  }
}

function handleIncomingMessage(message) {
  if (!message) return;

  if (message.action === 'UPDATE_CHECK_RESULT' && message.updateState) {
    currentUpdateState = message.updateState;
    chrome.storage.local.get(['dismissedUpdateVersion']).then(d => {
      if (d.dismissedUpdateVersion !== message.updateState.latestVersion) {
        renderUpdateBanner(message.updateState);
      }
    }).catch(() => {});
  } else if (message.action === 'LOG_ADDED') {
    if (message.entry) {
      lastCachedLogs.push(message.entry);
      if (lastCachedLogs.length > 300) lastCachedLogs.shift();
      appendLogEntry(message.entry);
    }
  } else if (message.action === 'LOGS_CLEARED') {
    lastCachedLogs = [];
    if (logConsole) logConsole.innerHTML = '';
  } else if (message.action === 'STATE_UPDATED') {
    if (message.state.user || message.state.orbs !== undefined) {
      renderUser(message.state.user, message.state.orbs);
    }
    if (message.state.quests) {
      renderQuests(message.state.quests);
    }
    if (message.state.isRunning !== undefined) {
      updateRunningUI(message.state.isRunning, message.state.isStopping);
    }
    if (message.state.token) {
      currentToken = message.state.token;
      if (tokenStatusText) {
        tokenStatusText.textContent = maskToken(message.state.token);
      }
    }
  }
}

// Runtime message listener
if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.onMessage) {
  chrome.runtime.onMessage.addListener(handleIncomingMessage);
}

// Event Listeners

// 0. Language Switcher Buttons
if (langBtnEn) {
  langBtnEn.addEventListener('click', () => setLanguage('en'));
}
if (langBtnVi) {
  langBtnVi.addEventListener('click', () => setLanguage('vi'));
}

// 1. Auto Run Toggle
if (autoRunToggle) {
  autoRunToggle.addEventListener('change', async (e) => {
    const enabled = e.target.checked;
    await chrome.storage.local.set({ autoRunEnabled: enabled });
    showToast(enabled ? t('toastAutoEnabled') : t('toastAutoDisabled'), 'info');
  });
}

// 2. Run / Stop Button
if (runBtn) {
  runBtn.addEventListener('click', () => {
    if (isCurrentlyRunning) {
      updateRunningUI(true, true);
      chrome.runtime.sendMessage({ action: 'STOP_RUN' }, () => {
        showToast(t('toastStopRequested'), 'info');
      });

      setTimeout(() => {
        chrome.storage.local.get(['isRunning', 'isStopping']).then(d => {
          updateRunningUI(Boolean(d.isRunning), Boolean(d.isStopping));
        });
      }, 3000);
    } else {
      runBtn.disabled = true;
      if (runBtnIcon) runBtnIcon.textContent = '⏳';
      if (runBtnText) runBtnText.textContent = t('starting');
      if (statusIndicator) {
        statusIndicator.textContent = t('starting');
        statusIndicator.className = 'status-pill starting';
      }

      chrome.runtime.sendMessage({ action: 'START_RUN' }, (response) => {
        if (chrome.runtime.lastError) {
          updateRunningUI(false);
          showToast(`${t('toastWorkerError')} ${chrome.runtime.lastError.message}`, 'error');
          return;
        }

        if (response && response.success) {
          updateRunningUI(true, false);
          showToast(t('toastStartSuccess'), 'success');
        } else if (response && response.error) {
          updateRunningUI(false);
          showToast(response.error, 'error');
          try { alert(response.error); } catch {}
        } else {
          updateRunningUI(false);
        }
      });
    }
  });
}

// 3. Refresh Data Button
if (refreshBtn) {
  refreshBtn.addEventListener('click', () => {
    if (isRefreshing) return;
    isRefreshing = true;

    if (refreshIcon) refreshIcon.classList.add('spinning');
    refreshBtn.disabled = true;
    if (statusIndicator) {
      statusIndicator.textContent = t('refreshing');
      statusIndicator.className = 'status-pill refreshing';
    }

    chrome.runtime.sendMessage({ action: 'REFRESH_DATA' }, (response) => {
      isRefreshing = false;
      if (refreshIcon) refreshIcon.classList.remove('spinning');
      refreshBtn.disabled = false;

      if (chrome.runtime.lastError) {
        updateRunningUI(isCurrentlyRunning);
        showToast(`${t('toastRefreshFailed')} ${chrome.runtime.lastError.message}`, 'error');
        return;
      }

      if (response && response.success && response.state) {
        renderUser(response.state.user, response.state.orbs);
        renderQuests(response.state.quests);
        updateRunningUI(isCurrentlyRunning);
        showToast(t('toastRefreshSuccess'), 'success');
      } else if (response && response.error) {
        updateRunningUI(isCurrentlyRunning);
        showToast(response.error, 'error');
        try { alert(response.error); } catch {}
      } else {
        loadData();
      }
    });
  });
}

// 4. Clear Logs Button
if (clearLogsBtn) {
  clearLogsBtn.addEventListener('click', () => {
    chrome.runtime.sendMessage({ action: 'CLEAR_LOGS' }, () => {
      if (logConsole) logConsole.innerHTML = '';
      showToast(t('toastLogsCleared'), 'info');
    });
  });
}

// 5. Token Configuration & Manual Input
if (toggleTokenBtn && tokenInputRow) {
  toggleTokenBtn.addEventListener('click', () => {
    const isHidden = tokenInputRow.classList.contains('hidden');
    if (isHidden) {
      tokenInputRow.classList.remove('hidden');
      toggleTokenBtn.textContent = t('closeToken');
      chrome.storage.local.get(['token']).then(d => {
        if (d.token && tokenInput) tokenInput.value = d.token;
      });
      if (tokenInput) tokenInput.focus();
    } else {
      tokenInputRow.classList.add('hidden');
      toggleTokenBtn.textContent = t('changeToken');
    }
  });
}

if (saveTokenBtn && tokenInput) {
  saveTokenBtn.addEventListener('click', () => {
    const val = tokenInput.value.trim();
    if (!val) {
      showToast(t('toastTokenInvalid'), 'error');
      return;
    }

    saveTokenBtn.disabled = true;
    saveTokenBtn.textContent = '...';

    chrome.runtime.sendMessage({ action: 'SET_TOKEN', token: val }, (res) => {
      saveTokenBtn.disabled = false;
      saveTokenBtn.textContent = t('saveBtn');

      if (chrome.runtime.lastError) {
        showToast(`Error: ${chrome.runtime.lastError.message}`, 'error');
        return;
      }

      if (res && res.success) {
        currentToken = val;
        if (tokenStatusText) tokenStatusText.textContent = maskToken(val);
        tokenInputRow.classList.add('hidden');
        if (toggleTokenBtn) toggleTokenBtn.textContent = t('changeToken');
        if (res.state) {
          renderUser(res.state.user, res.state.orbs);
          renderQuests(res.state.quests);
        }
        showToast(t('toastTokenSaved'), 'success');
      } else {
        showToast(res?.error || 'Could not save token.', 'error');
      }
    });
  });
}

// 5b. Copy Token to Clipboard with Fallback
async function copyTokenToClipboard() {
  let token = currentToken;
  if (tokenInput && tokenInput.value && tokenInput.value.trim()) {
    if (!token || (tokenInputRow && !tokenInputRow.classList.contains('hidden'))) {
      token = tokenInput.value.trim();
    }
  }
  if (!token && typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    try {
      const data = await chrome.storage.local.get(['token']);
      if (data && data.token) {
        token = data.token;
        currentToken = data.token;
      }
    } catch (e) {
      console.warn('Storage get token error in copyTokenToClipboard:', e);
    }
  }

  if (token) {
    token = String(token).replace(/"/g, '').trim();
  }

  if (!token) {
    showToast(t('toastNoTokenToCopy'), 'warning');
    return false;
  }

  let copied = false;
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(token);
      copied = true;
    } catch (e) {
      console.warn('navigator.clipboard.writeText failed, attempting fallback:', e);
    }
  }

  if (!copied && typeof document !== 'undefined') {
    let textarea;
    try {
      textarea = document.createElement('textarea');
      textarea.value = token;
      textarea.style.position = 'fixed';
      textarea.style.top = '0';
      textarea.style.left = '0';
      textarea.style.opacity = '0';
      if (document.body && typeof document.body.appendChild === 'function') {
        document.body.appendChild(textarea);
        if (typeof textarea.focus === 'function') textarea.focus();
        if (typeof textarea.select === 'function') textarea.select();
        copied = Boolean(document.execCommand && document.execCommand('copy'));
      }
    } catch (e) {
      console.warn('Fallback copy error:', e);
    } finally {
      if (textarea && document.body && typeof document.body.removeChild === 'function') {
        try {
          document.body.removeChild(textarea);
        } catch (_) {}
      }
    }
  }

  if (!copied) {
    showToast(t('toastCopyFailed'), 'error');
    return false;
  }

  showToast(t('toastTokenCopied'), 'success');
  return true;
}

if (btnCopyToken) {
  btnCopyToken.addEventListener('click', () => {
    copyTokenToClipboard();
  });
}

// 6. Navigation Tabs
tabButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => b.classList.remove('active'));
    tabContents.forEach(c => c.classList.remove('active'));

    btn.classList.add('active');
    const target = document.getElementById(btn.dataset.tab);
    if (target) {
      target.classList.add('active');
    }
  });
});

// 7. Token Extraction from Active Discord Tab
async function extractTokenFromActiveTab(showAlert = true) {
  try {
    if (extractTabTokenBtn) {
      extractTabTokenBtn.disabled = true;
      extractTabTokenBtn.textContent = '...';
    }

    if (typeof chrome === 'undefined' || !chrome.runtime || typeof chrome.runtime.sendMessage !== 'function') {
      if (extractTabTokenBtn) {
        extractTabTokenBtn.disabled = false;
        extractTabTokenBtn.textContent = t('extractTabBtn');
      }
      return;
    }

    chrome.runtime.sendMessage({ action: 'EXTRACT_TOKEN_NOW' }, async (response) => {
      if (response && response.success && response.token) {
        if (extractTabTokenBtn) {
          extractTabTokenBtn.disabled = false;
          extractTabTokenBtn.textContent = t('extractTabBtn');
        }
        currentToken = response.token.replace(/"/g, '').trim();
        if (tokenStatusText) tokenStatusText.textContent = maskToken(response.token);
        if (response.state) {
          renderUser(response.state.user, response.state.orbs);
          renderQuests(response.state.quests);
        } else {
          loadData();
        }
        showToast(t('toastTokenExtracted'), 'success');
        return;
      }

      if (typeof chrome === 'undefined' || !chrome.tabs || typeof chrome.tabs.query !== 'function') {
        if (extractTabTokenBtn) {
          extractTabTokenBtn.disabled = false;
          extractTabTokenBtn.textContent = t('extractTabBtn');
        }
        return;
      }

      chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        let tab = tabs && tabs[0];
        const isDiscordTab = tab && tab.url && (tab.url.startsWith('https://discord.com/') || tab.url.includes('discord.com'));

        if (!isDiscordTab) {
          chrome.tabs.query({}, function (allTabs) {
            const foundTab = allTabs && allTabs.find(tTab => tTab.url && tTab.url.includes('discord.com'));
            if (!foundTab) {
              if (extractTabTokenBtn) {
                extractTabTokenBtn.disabled = false;
                extractTabTokenBtn.textContent = t('extractTabBtn');
              }
              if (showAlert) {
                showToast(t('toastNoDiscordTab'), 'warn');
                try { alert(t('alertNoDiscordTab')); } catch {}
              }
              return;
            }
            executeDirectExtraction(foundTab, showAlert);
          });
        } else {
          executeDirectExtraction(tab, showAlert);
        }
      });
    });
  } catch (err) {
    if (extractTabTokenBtn) {
      extractTabTokenBtn.disabled = false;
      extractTabTokenBtn.textContent = t('extractTabBtn');
    }
    if (showAlert) showToast(`Error: ${err.message}`, 'error');
  }
}

function executeDirectExtraction(tab, showAlert) {
  if (typeof chrome === 'undefined' || !chrome.scripting || typeof chrome.scripting.executeScript !== 'function') {
    if (extractTabTokenBtn) {
      extractTabTokenBtn.disabled = false;
      extractTabTokenBtn.textContent = t('extractTabBtn');
    }
    return;
  }

  chrome.scripting.executeScript(
    {
      target: { tabId: tab.id },
      func: function () {
        try {
          if (typeof localStorage !== 'undefined') {
            const tVal = localStorage.token || localStorage.getItem('token');
            if (tVal) return String(tVal).replace(/"/g, '').trim();
          }
        } catch (e) {}
        return null;
      }
    },
    function (results) {
      if (extractTabTokenBtn) {
        extractTabTokenBtn.disabled = false;
        extractTabTokenBtn.textContent = t('extractTabBtn');
      }

      if (chrome.runtime.lastError || !results || results.length === 0) {
        if (showAlert) {
          showToast(t('toastExtractFailed'), 'error');
        }
        return;
      }

      const token = results[0]?.result;
      if (token && typeof token === 'string' && token.length > 0) {
        const cleanToken = token.replace(/"/g, '').trim();
        currentToken = cleanToken;
        chrome.storage.local.set({ token: cleanToken });
        if (tokenStatusText) tokenStatusText.textContent = maskToken(cleanToken);
        showToast(t('toastTokenExtracted'), 'success');

        chrome.runtime.sendMessage({ action: 'TOKEN_EXTRACTED', token: cleanToken }, () => {
          chrome.runtime.sendMessage({ action: 'REFRESH_DATA' }, (res) => {
            if (res && res.success && res.state) {
              renderUser(res.state.user, res.state.orbs);
              renderQuests(res.state.quests);
            }
          });
        });
      } else {
        if (showAlert) {
          showToast(t('toastNoTokenFound'), 'warn');
        }
      }
    }
  );
}

function startSingleQuest(questId) {
  if (!questId) return;
  const targetQuest = lastCachedQuests.find(q => q.id === questId);
  if (targetQuest && targetQuest.state === 'expired') {
    return;
  }
  if (isCurrentlyRunning) {
    showToast(t('toastAlreadyRunning'), 'warn');
    return;
  }

  chrome.storage.local.get(['token']).then(data => {
    if (!data.token) {
      showToast(t('alertNoTokenToRun'), 'error');
      try { alert(t('alertNoTokenToRun')); } catch {}
      return;
    }

    updateRunningUI(true, false);
    if (statusIndicator) {
      statusIndicator.textContent = t('starting');
      statusIndicator.className = 'status-pill starting';
    }

    chrome.runtime.sendMessage({ action: 'START_SINGLE_QUEST', questId }, (response) => {
      if (chrome.runtime.lastError) {
        updateRunningUI(false);
        showToast(`${t('toastWorkerError')} ${chrome.runtime.lastError.message}`, 'error');
        return;
      }

      if (response && response.success) {
        updateRunningUI(true, false);
        showToast(t('toastStartSingleSuccess'), 'success');
      } else if (response && response.error) {
        updateRunningUI(false);
        showToast(response.error, 'error');
        try { alert(response.error); } catch {}
      } else {
        updateRunningUI(false);
      }
    });
  });
}

if (questList) {
  questList.addEventListener('click', (e) => {
    const target = e.target;
    if (!target) return;
    const btn = (target.closest && target.closest('.btn-quest-action')) || (target.classList?.contains('btn-quest-action') ? target : null);
    if (btn && btn.dataset && btn.dataset.questId && !btn.disabled) {
      startSingleQuest(btn.dataset.questId);
    }
  });
}

// Update Banner Button Listeners
if (btnAcceptUpdate) {
  btnAcceptUpdate.addEventListener('click', () => {
    btnAcceptUpdate.disabled = true;
    btnAcceptUpdate.textContent = t('updateDownloading');
    showToast(t('updateDownloading'), 'info');

    chrome.runtime.sendMessage({
      action: 'DOWNLOAD_UPDATE',
      version: currentUpdateState?.latestVersion,
      url: currentUpdateState?.downloadUrl
    }, (res) => {
      if (chrome.runtime?.lastError) {
        btnAcceptUpdate.disabled = false;
        btnAcceptUpdate.textContent = t('btnAcceptUpdate');
        showToast(`${t('updateDownloadFailed')} ${chrome.runtime.lastError.message}`, 'error');
        return;
      }

      if (res && res.success) {
        showToast(t('updateDownloadSuccess'), 'success');
        btnAcceptUpdate.classList.add('hidden');
        if (updateBannerDesc) {
          updateBannerDesc.textContent = t('updateDownloadSuccess');
        }
        if (btnReloadExtension) {
          btnReloadExtension.classList.remove('hidden');
        }
      } else {
        btnAcceptUpdate.disabled = false;
        btnAcceptUpdate.textContent = t('btnAcceptUpdate');
        showToast(`${t('updateDownloadFailed')} ${(res && res.error) || 'Unknown error'}`, 'error');
      }
    });
  });
}

if (btnDismissUpdate) {
  btnDismissUpdate.addEventListener('click', () => {
    if (updateBanner) updateBanner.classList.add('hidden');
    if (currentUpdateState && currentUpdateState.latestVersion) {
      chrome.storage.local.set({ dismissedUpdateVersion: currentUpdateState.latestVersion });
    }
  });
}

if (btnDismissEvent) {
  btnDismissEvent.addEventListener('click', () => {
    isEventDismissedThisSession = true;
    if (eventBanner) eventBanner.classList.add('hidden');
    if (activeSpecialEvent && typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      const todayStr = new Date().toISOString().split('T')[0];
      const dismissKey = `dismissed_event_${activeSpecialEvent.id}_${todayStr}`;
      chrome.storage.local.set({ [dismissKey]: true });
    }
  });
}

if (btnReloadExtension) {
  btnReloadExtension.addEventListener('click', () => {
    btnReloadExtension.disabled = true;
    btnReloadExtension.textContent = '...';
    chrome.runtime.sendMessage({ action: 'RELOAD_EXTENSION' });
  });
}

// Initial Data & Language Load
loadData();


import { onScopeDispose, ref } from 'vue'

declare const __BUILD_TIME__: string

export const buildTime = __BUILD_TIME__

const CHECK_EVERY = 5 * 60_000
/** 同一個新版在這段時間內只重新載入一次，避免一直重整 */
const RETRY_AFTER = 60_000
const STORAGE_KEY = 'site-update'

async function fetchLatest(): Promise<string | undefined> {
  try {
    const response = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' })
    if (!response.ok) return undefined
    return ((await response.json()) as { version: string }).version
  } catch {
    // 沒有網路時照常使用目前的版本
    return undefined
  }
}

function triedRecently(version: string) {
  const [tried, at] = (sessionStorage.getItem(STORAGE_KEY) ?? '').split('|')
  return tried === version && Date.now() - Number(at) < RETRY_AFTER
}

async function loadLatest(version: string) {
  sessionStorage.setItem(STORAGE_KEY, `${version}|${Date.now()}`)
  // GitHub Pages 讓瀏覽器把首頁存 10 分鐘，先強制抓新的再重新載入
  await fetch('./', { cache: 'reload' }).catch(() => undefined)
  // 記下目前位置，vue-router 重新載入後會捲回來
  const scroll = { left: window.scrollX, top: window.scrollY }
  window.history.replaceState({ ...window.history.state, scroll }, '')
  window.location.reload()
}

/** 打開或切回網站時有新版就自動載入；正在看的時候只提示，不打斷 */
export function useSiteUpdate() {
  const newVersion = ref<string>()

  async function check(reading: boolean) {
    const latest = await fetchLatest()
    if (!latest || latest === buildTime) return
    if (reading || triedRecently(latest)) newVersion.value = latest
    else await loadLatest(latest)
  }

  if (import.meta.env.PROD) {
    const onVisible = () => {
      if (document.visibilityState === 'visible') void check(false)
    }
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') void check(true)
    }, CHECK_EVERY)
    document.addEventListener('visibilitychange', onVisible)
    onScopeDispose(() => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', onVisible)
    })
    void check(false)
  }

  return {
    newVersion,
    update: () => (newVersion.value ? loadLatest(newVersion.value) : undefined),
  }
}

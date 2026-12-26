import { onScopeDispose, ref } from 'vue'

/**
 * 用目前位置搜尋 Google 地圖。
 * 網址一定要帶座標：用瀏覽器開沒有座標的搜尋，Google 會用網路位置猜，在日本用漫遊可能會列出台灣的地點
 */
export function useNearbySearch() {
  const position = ref<string>()
  const status = ref<'locating' | 'ready' | 'failed'>('locating')

  function locate() {
    if (!('geolocation' in navigator)) {
      status.value = 'failed'
      return
    }
    status.value = 'locating'
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        position.value = `${coords.latitude.toFixed(5)},${coords.longitude.toFixed(5)}`
        status.value = 'ready'
      },
      () => {
        position.value = undefined
        status.value = 'failed'
      },
      { enableHighAccuracy: true, timeout: 10_000, maximumAge: 0 },
    )
  }

  /** 搭車移動後再切回來，位置已經不同，要重新定位 */
  const onVisible = () => {
    if (document.visibilityState === 'visible') locate()
  }

  const searchUrl = (keyword: string) => {
    const query = encodeURIComponent(keyword)
    return position.value
      ? `https://www.google.com/maps/search/${query}/@${position.value},16z`
      : `https://www.google.com/maps/search/?api=1&query=${query}`
  }

  locate()
  document.addEventListener('visibilitychange', onVisible)
  onScopeDispose(() => document.removeEventListener('visibilitychange', onVisible))

  return { status, locate, searchUrl }
}

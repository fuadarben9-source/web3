/**
 * Pemuat data materi bahasa. Setiap bahasa berada di chunk terpisah supaya
 * halaman utama tetap ringan dan materi hanya diunduh saat dibutuhkan.
 */
const loaders = {
  jepang: () => import('./languageMaterials/jepang.js'),
  mandarin: () => import('./languageMaterials/mandarin.js'),
  korea: () => import('./languageMaterials/korea.js'),
}

export const speechLangBySlug = {
  jepang: 'ja-JP',
  mandarin: 'zh-CN',
  korea: 'ko-KR',
}

export function loadLanguageMaterial(slug) {
  const loader = loaders[slug]
  if (!loader) {
    return Promise.reject(new Error(`Materi bahasa tidak dikenal: ${slug}`))
  }
  return loader().then((module) => module.default)
}

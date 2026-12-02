/**
 * Ambil data materi bahasa dari repositori sumber, lalu tulis file data
 * terstruktur untuk halaman materi di portofolio.
 *
 * Sumber: https://github.com/fuadarben9-source/fuadarben
 * Jalankan: npm run sync:lang
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import vm from 'node:vm'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outputDir = path.join(root, 'src', 'data', 'languageMaterials')
const rawBase = 'https://raw.githubusercontent.com/fuadarben9-source/fuadarben/main'

const sources = {
  jepang: {
    file: 'nihongo.html',
    script: 'jp',
    reading: 'yomi',
    roman: 'romaji',
  },
  mandarin: {
    file: 'mandarin.html',
    script: 'hz',
    reading: null,
    roman: 'py',
  },
  korea: {
    file: 'korea.html',
    script: 'kr',
    reading: null,
    roman: 'romaji',
  },
}

// Nama kategori versi bahasa aslinya, supaya tampilan tetap terasa natural.
const categoryNative = {
  'Salam & Ungkapan': { jepang: '挨拶・表現', mandarin: '问候与表达' },
  Angka: { jepang: '数字', mandarin: '数字' },
  Keluarga: { jepang: '家族', mandarin: '家庭' },
  'Kata Ganti': { jepang: '代名詞', mandarin: '代词' },
  Warna: { jepang: '色', mandarin: '颜色' },
  Waktu: { jepang: '時間', mandarin: '时间' },
  'Hari & Musim': { jepang: '曜日と季節', mandarin: '星期与季节' },
  'Makanan & Minuman': { jepang: '食べ物と飲み物', mandarin: '食物和饮料' },
  'Anggota Tubuh': { jepang: '体の部位', mandarin: '身体部位' },
  Tempat: { jepang: '場所', mandarin: '地点' },
  'Kata Kerja': { jepang: '動詞', mandarin: '动词' },
  'Kata Sifat': { jepang: '形容詞', mandarin: '形容词' },
  Hewan: { jepang: '動物', mandarin: '动物' },
  'Alam & Cuaca': { jepang: '自然と天気', mandarin: '自然与天气' },
  Pakaian: { jepang: '衣服', mandarin: '衣服' },
  Transportasi: { jepang: '交通', mandarin: '交通' },
  'Sekolah & Pekerjaan': { jepang: '学校と仕事', mandarin: '学校与职业' },
  Pekerjaan: { jepang: '仕事', mandarin: '工作' },
  Kesehatan: { jepang: '健康', mandarin: '健康' },
  Teknologi: { jepang: 'テクノロジー', mandarin: '科技' },
  Emosi: { jepang: '感情', mandarin: '情感' },
  Perjalanan: { jepang: '旅行', mandarin: '旅行' },
}

function createStubElement() {
  const element = {
    addEventListener() {},
    removeEventListener() {},
    appendChild() {},
    removeChild() {},
    insertBefore() {},
    querySelector() {
      return createStubElement()
    },
    querySelectorAll() {
      return []
    },
    setAttribute() {},
    getAttribute() {
      return null
    },
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false } },
    style: {},
    dataset: {},
    innerHTML: '',
    textContent: '',
    value: '',
    children: [],
    closest() {
      return createStubElement()
    },
    getBoundingClientRect() {
      return { top: 0, left: 0, right: 0, bottom: 0, width: 0, height: 0 }
    },
  }
  return element
}

function runSourceScripts(html) {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1])
  const sandbox = {
    console,
    document: {
      getElementById() {
        return createStubElement()
      },
      querySelector() {
        return createStubElement()
      },
      querySelectorAll() {
        return []
      },
      createElement() {
        return createStubElement()
      },
      addEventListener() {},
      body: createStubElement(),
      documentElement: createStubElement(),
    },
    window: {
      speechSynthesis: { getVoices() { return [] }, cancel() {}, speak() {} },
      addEventListener() {},
      matchMedia() {
        return { matches: false, addEventListener() {} }
      },
    },
    navigator: { language: 'id-ID' },
    localStorage: { getItem() { return null }, setItem() {} },
    setTimeout,
    clearTimeout,
  }
  sandbox.globalThis = sandbox
  vm.createContext(sandbox)
  vm.runInContext(
    `${scripts.join('\n')}\n;globalThis.__DATA = { VOCAB, L2, L3, L4, L5 };`,
    sandbox,
    { timeout: 20000 },
  )
  return sandbox.__DATA
}

function parseCategory(rawCategory, slug) {
  const raw = String(rawCategory ?? '').trim()
  const match = raw.match(/^(.+?)\s*\((.+)\)$/)
  if (match) {
    return { label: match[2].trim(), native: match[1].trim() }
  }
  return { label: raw, native: categoryNative[raw]?.[slug] ?? '' }
}

function makeNormalizer(source) {
  return function normalize(raw) {
    return {
      script: String(raw?.[source.script] ?? '').trim(),
      reading: source.reading ? String(raw?.[source.reading] ?? '').trim() : '',
      roman: String(raw?.[source.roman] ?? '').trim(),
      meaning: String(raw?.id ?? '').trim(),
    }
  }
}

function buildMaterial(data, slug, source) {
  const normalize = makeNormalizer(source)

  const vocab = []
  const categories = []
  const seenCategories = new Set()

  const addWord = (word, rawCategory) => {
    const category = parseCategory(rawCategory, slug)
    if (!seenCategories.has(category.label)) {
      seenCategories.add(category.label)
      categories.push(category)
    }
    vocab.push({
      cat: category.label,
      ...normalize(word),
    })
  }

  for (const word of data.VOCAB ?? []) {
    addWord(word, word.cat)
  }
  for (const group of data.L4?.vocab ?? []) {
    for (const word of group.items ?? []) {
      addWord(word, group.kategori)
    }
  }

  const mapItem = (item) => normalize(item)

  const particles = (data.L2?.particles ?? []).map((particle) => ({
    ...normalize(particle),
    function: String(particle.fungsi ?? '').trim(),
    example: String(particle.ch ?? '').trim(),
    exampleRoman: String(particle.cp ?? '').trim(),
    exampleMeaning: String(particle.ci ?? '').trim(),
  }))

  const measure = (data.L2?.measure ?? []).map((item) => ({
    ...normalize(item),
    example: String(item.contoh ?? '').trim(),
  }))

  const toPattern = (pattern, level) => ({
    level,
    name: String(pattern.nama ?? '').trim(),
    formula: String(pattern.formula ?? '').trim(),
    ...normalize(pattern),
    note: String(pattern.note ?? '').trim(),
  })

  const patterns = [
    ...(data.L2?.patterns ?? []).map((pattern) => toPattern(pattern, 2)),
    ...(data.L4?.patterns ?? []).map((pattern) => toPattern(pattern, 4)),
    ...(data.L5?.patterns ?? []).map((pattern) => toPattern(pattern, 5)),
  ]

  const idioms = (data.L5?.idioms ?? []).map((idiom) => toPattern(idiom, 5))

  const toDialog = (dialog, level) => ({
    level,
    title: String(dialog.judul ?? '').trim(),
    lines: (dialog.baris ?? []).map((line) => ({
      speaker: String(line.spk ?? '').trim(),
      ...normalize(line),
    })),
  })

  const dialogs = [
    ...(data.L3?.dialogs ?? []).map((dialog) => toDialog(dialog, 3)),
    ...(data.L4?.dialogs ?? []).map((dialog) => toDialog(dialog, 4)),
    ...(data.L5?.dialogs ?? []).map((dialog) => toDialog(dialog, 5)),
  ]

  const phrases = (data.L3?.phrases ?? []).map((group) => ({
    category: String(group.kategori ?? '').trim(),
    items: (group.items ?? []).map(mapItem),
  }))

  const toReading = (reading, level) => ({
    level,
    title: String(reading.judul ?? '').trim(),
    sentences: (reading.kalimat ?? []).map(mapItem),
  })

  const reading = [
    ...(data.L3?.reading ?? []).map((item) => toReading(item, 3)),
    ...(data.L5?.reading ?? []).map((item) => toReading(item, 5)),
  ]

  return {
    slug,
    repo: 'https://github.com/fuadarben9-source/fuadarben',
    source: `${rawBase}/${source.file}`,
    categories,
    vocab,
    particles,
    measure,
    patterns,
    idioms,
    dialogs,
    phrases,
    reading,
  }
}

await fs.mkdir(outputDir, { recursive: true })

for (const [slug, source] of Object.entries(sources)) {
  const response = await fetch(`${rawBase}/${source.file}`)
  if (!response.ok) {
    throw new Error(`Gagal mengunduh ${source.file}: ${response.status}`)
  }
  const html = await response.text()
  const data = runSourceScripts(html)
  const material = buildMaterial(data, slug, source)
  const output = path.join(outputDir, `${slug}.js`)
  await fs.writeFile(
    output,
    `/* eslint-disable */\n// Dibuat otomatis oleh scripts/sync-language-data.mjs.\n// Sumber: ${material.source}\nconst material = ${JSON.stringify(material, null, 2)}\n\nexport default material\n`,
  )
  console.log(
    `${slug}: ${material.vocab.length} kosakata, ${material.categories.length} kategori, ` +
      `${material.patterns.length} pola, ${material.dialogs.length} dialog, ` +
      `${material.phrases.length} kelompok frasa, ${material.reading.length} bacaan`,
  )
}

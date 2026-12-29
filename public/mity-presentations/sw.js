// Saves the whole app so it works without a connection. scripts/offline.ts fills in the file lists.
// The Bible has its own cache, so an app update doesn't download it again.
const CACHES = Object.entries({"app":{"version":"c5f6057d676c","files":["assets/bricolage-grotesque-extra-wght-normal-CgLch1Jp.woff2","assets/bricolage-grotesque-latin-ext-wght-normal-DXDYb96W.woff2","assets/bricolage-grotesque-latin-wght-normal-BxCaGILC.woff2","assets/bricolage-grotesque-vietnamese-wght-normal-BZepcnHa.woff2","assets/eb-garamond-cyrillic-ext-wght-italic-k-TDuEXC.woff2","assets/eb-garamond-cyrillic-ext-wght-normal-DBykSgQL.woff2","assets/eb-garamond-cyrillic-wght-italic-CNdmrr_j.woff2","assets/eb-garamond-cyrillic-wght-normal-B2oLrdIB.woff2","assets/eb-garamond-extra-wght-italic-_0JbeyUs.woff2","assets/eb-garamond-extra-wght-normal-BVSzGXm5.woff2","assets/eb-garamond-greek-ext-wght-italic-mHaER0qA.woff2","assets/eb-garamond-greek-ext-wght-normal-DwrA9Ifx.woff2","assets/eb-garamond-greek-wght-italic-BY-t7IlJ.woff2","assets/eb-garamond-greek-wght-normal-II1D8Uwl.woff2","assets/eb-garamond-latin-ext-wght-italic-Deijlvo8.woff2","assets/eb-garamond-latin-ext-wght-normal-CKcV54vV.woff2","assets/eb-garamond-latin-wght-italic-DyHkVUZJ.woff2","assets/eb-garamond-latin-wght-normal-CPCXp5h1.woff2","assets/eb-garamond-vietnamese-wght-italic-CIM03ipT.woff2","assets/eb-garamond-vietnamese-wght-normal-CaR5qKww.woff2","assets/index-BF7fG3i6.js","assets/index-BKgnblPQ.css","assets/marcellus-latin-400-normal-D3-Blw1c.woff2","assets/marcellus-latin-ext-400-normal-DDSsrBKT.woff2","icon-192.png","icon-512.png","./","manifest.webmanifest","sample/country-road.jpg","sample/rembrandt.jpg","sample/twilight.jpg"]},"bible":{"version":"636480eafb4a","files":["bible/asv/1CH.json","bible/asv/1CO.json","bible/asv/1JN.json","bible/asv/1KI.json","bible/asv/1PE.json","bible/asv/1SA.json","bible/asv/1TH.json","bible/asv/1TI.json","bible/asv/2CH.json","bible/asv/2CO.json","bible/asv/2JN.json","bible/asv/2KI.json","bible/asv/2PE.json","bible/asv/2SA.json","bible/asv/2TH.json","bible/asv/2TI.json","bible/asv/3JN.json","bible/asv/ACT.json","bible/asv/AMO.json","bible/asv/COL.json","bible/asv/DAN.json","bible/asv/DEU.json","bible/asv/ECC.json","bible/asv/EPH.json","bible/asv/EST.json","bible/asv/EXO.json","bible/asv/EZK.json","bible/asv/EZR.json","bible/asv/GAL.json","bible/asv/GEN.json","bible/asv/HAB.json","bible/asv/HAG.json","bible/asv/HEB.json","bible/asv/HOS.json","bible/asv/ISA.json","bible/asv/JAS.json","bible/asv/JDG.json","bible/asv/JER.json","bible/asv/JHN.json","bible/asv/JOB.json","bible/asv/JOL.json","bible/asv/JON.json","bible/asv/JOS.json","bible/asv/JUD.json","bible/asv/LAM.json","bible/asv/LEV.json","bible/asv/LUK.json","bible/asv/MAL.json","bible/asv/MAT.json","bible/asv/MIC.json","bible/asv/MRK.json","bible/asv/NAM.json","bible/asv/NEH.json","bible/asv/NUM.json","bible/asv/OBA.json","bible/asv/PHM.json","bible/asv/PHP.json","bible/asv/PRO.json","bible/asv/PSA.json","bible/asv/README.txt","bible/asv/REV.json","bible/asv/ROM.json","bible/asv/RUT.json","bible/asv/SNG.json","bible/asv/TIT.json","bible/asv/ZEC.json","bible/asv/ZEP.json","bible/web/1CH.json","bible/web/1CO.json","bible/web/1JN.json","bible/web/1KI.json","bible/web/1PE.json","bible/web/1SA.json","bible/web/1TH.json","bible/web/1TI.json","bible/web/2CH.json","bible/web/2CO.json","bible/web/2JN.json","bible/web/2KI.json","bible/web/2PE.json","bible/web/2SA.json","bible/web/2TH.json","bible/web/2TI.json","bible/web/3JN.json","bible/web/ACT.json","bible/web/AMO.json","bible/web/COL.json","bible/web/DAN.json","bible/web/DEU.json","bible/web/ECC.json","bible/web/EPH.json","bible/web/EST.json","bible/web/EXO.json","bible/web/EZK.json","bible/web/EZR.json","bible/web/GAL.json","bible/web/GEN.json","bible/web/HAB.json","bible/web/HAG.json","bible/web/HEB.json","bible/web/HOS.json","bible/web/ISA.json","bible/web/JAS.json","bible/web/JDG.json","bible/web/JER.json","bible/web/JHN.json","bible/web/JOB.json","bible/web/JOL.json","bible/web/JON.json","bible/web/JOS.json","bible/web/JUD.json","bible/web/LAM.json","bible/web/LEV.json","bible/web/LUK.json","bible/web/MAL.json","bible/web/MAT.json","bible/web/MIC.json","bible/web/MRK.json","bible/web/NAM.json","bible/web/NEH.json","bible/web/NUM.json","bible/web/OBA.json","bible/web/PHM.json","bible/web/PHP.json","bible/web/PRO.json","bible/web/PSA.json","bible/web/REV.json","bible/web/ROM.json","bible/web/RUT.json","bible/web/SNG.json","bible/web/TIT.json","bible/web/ZEC.json","bible/web/ZEP.json"]}}).map(([name, { version, files }]) => ({
  name: `mity-${name}-${version}`,
  files,
}))

self.addEventListener('install', (event) => {
  event.waitUntil(Promise.all(CACHES.map(save)))
})

// A new version waits until every window is closed, so nothing changes during a presentation.
self.addEventListener('activate', (event) => {
  event.waitUntil(removeOldCaches().then(() => self.clients.claim()))
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return
  event.respondWith(respond(request))
})

async function save({ name, files }) {
  const cache = await caches.open(name)
  if ((await cache.keys()).length === files.length) return
  await cache.addAll(files.map((file) => new Request(file, { cache: 'no-cache' })))
}

async function removeOldCaches() {
  const current = CACHES.map(({ name }) => name)
  const names = await caches.keys()
  await Promise.all(
    names.filter((name) => name.startsWith('mity-') && !current.includes(name)).map((name) => caches.delete(name)),
  )
}

async function respond(request) {
  const wanted = request.mode === 'navigate' ? self.registration.scope : request
  for (const { name } of CACHES) {
    // These are fixed, same-origin build assets. Preview/static hosts may vary
    // responses by Origin, which differs between precaching and module loading.
    const saved = await (await caches.open(name)).match(wanted, { ignoreVary: true })
    if (saved) return saved
  }
  return fetch(request)
}

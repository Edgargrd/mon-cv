import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'

const cv = JSON.parse(document.querySelector('#cv-data').textContent)
const initials = cv.identity.name.split(/\s+/).map((part) => part[0]).join('')
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[character])
const safeHref = (value) => /^(mailto:|#)/.test(value) ? escapeHtml(value) : '#'
const safePhoto = (value) => typeof value === 'string' && /^data:image\/(?:webp|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
const profilePhoto = safePhoto(cv.identity.photo)
  ? `<img src="${escapeHtml(cv.identity.photo)}" alt="Portrait de ${escapeHtml(cv.identity.name)}" width="80" height="80" class="size-16 rounded-full object-cover ring-2 ring-lime-300 sm:size-20" />`
  : ''
const icon = (path) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-4 shrink-0" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="${path}" /></svg>`
const detailsList = (details) => `<ul class="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">${details.map((detail) => `<li class="flex gap-3">${icon('M5 12h14m-6-6 6 6-6 6')}<span>${escapeHtml(detail)}</span></li>`).join('')}</ul>`
const sectionHeading = (title, number, id) => `
  <div class="mb-8 flex items-end gap-4 border-b border-slate-200 pb-4">
    <span class="font-mono text-xs font-semibold tracking-widest text-teal-700">${number}</span>
    <h2 id="${escapeHtml(id)}" class="text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">${escapeHtml(title)}</h2>
  </div>`

const projectCards = cv.projects.map((project, index) => `
  <article class="group rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-teal-700/40 sm:p-7 print:!transition-none" data-aos="fade-up" data-aos-delay="${index * 100}">
    <div class="flex flex-wrap items-center justify-between gap-3">
      <span class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-teal-800"><span class="size-2 rounded-full bg-lime-500"></span>${escapeHtml(project.year)}</span>
      <span class="text-xs font-medium text-slate-500">${escapeHtml(project.focus)}</span>
    </div>
    <h3 class="mt-4 text-xl font-semibold leading-snug text-slate-950">${escapeHtml(project.title)}</h3>
    <p class="mt-1 text-sm font-medium text-slate-500">${escapeHtml(project.organization)}</p>
    ${detailsList(project.details)}
  </article>`).join('')

const experienceItems = cv.experience.map((item) => `
  <article class="relative border-l border-slate-200 pb-9 pl-6 last:pb-0 print:!transition-none" data-aos="fade-up">
    <span class="absolute -left-[5px] top-1 size-2.5 rounded-full border-2 border-teal-700 bg-white"></span>
    <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <h3 class="text-lg font-semibold text-slate-950">${escapeHtml(item.role)}</h3>
      <span class="font-mono text-xs text-slate-500">${escapeHtml(item.dates)}</span>
    </div>
    <p class="mt-1 text-sm font-medium text-teal-800">${escapeHtml(item.organization)}${item.location ? ` · ${escapeHtml(item.location)}` : ''}</p>
    ${detailsList(item.details)}
  </article>`).join('')

const educationItems = cv.education.map((item, index) => `
  <article class="border-t border-slate-200 py-5 first:border-t-0 first:pt-0 last:pb-0 print:!transition-none" data-aos="fade-up" data-aos-delay="${index * 75}">
    <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 class="text-lg font-semibold text-slate-950">${escapeHtml(item.degree)}</h3>
      <span class="font-mono text-xs text-slate-500">${escapeHtml(item.dates)}</span>
    </div>
    <p class="mt-1 text-sm font-medium text-teal-800">${escapeHtml(item.school)}${item.distinction ? ` <span class="text-slate-500">· ${escapeHtml(item.distinction)}</span>` : ''}</p>
    <p class="mt-3 text-sm leading-6 text-slate-600">${escapeHtml(item.details)}</p>
  </article>`).join('')

const skillCards = cv.skills.map((skill, index) => `
  <article class="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 print:!transition-none" data-aos="fade-up" data-aos-delay="${index * 75}">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <h3 class="max-w-sm text-lg font-semibold leading-snug text-slate-950">${escapeHtml(skill.category)}</h3>
      <span class="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-900">${escapeHtml(skill.level)}</span>
    </div>
    <ul class="mt-5 flex flex-wrap gap-2">${skill.items.map((item) => `<li class="rounded border border-slate-200 px-2.5 py-1.5 text-xs leading-4 text-slate-700">${escapeHtml(item)}</li>`).join('')}</ul>
  </article>`).join('')

const languageItems = cv.languages.map((language) => `
  <li class="flex items-baseline justify-between gap-3 border-b border-slate-200 py-3 last:border-b-0">
    <span class="font-medium text-slate-900">${escapeHtml(language.name)}</span>
    <span class="text-right text-sm text-slate-600">${escapeHtml(language.level)}${language.detail ? ` <span class="block text-xs text-slate-500">${escapeHtml(language.detail)}</span>` : ''}</span>
  </li>`).join('')

const interestItems = cv.interests.map((interest) => `
  <li class="border-l-2 border-lime-500 pl-4">
    <h3 class="font-semibold text-slate-900">${escapeHtml(interest.title)}</h3>
    <p class="mt-1 text-sm leading-6 text-slate-600">${escapeHtml(interest.detail)}</p>
  </li>`).join('')

const navigation = cv.navigation.map((item) => `<a class="shrink-0 rounded px-2 py-2 text-xs font-medium text-slate-600 transition-colors hover:text-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-2.5 sm:text-sm" href="${safeHref(`#${item.id}`)}">${escapeHtml(item.label)}</a>`).join('')

document.title = `${cv.identity.name} — CV`
document.querySelector('#app').innerHTML = `
  <nav aria-label="Navigation principale" class="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur print:hidden">
    <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-8">
      <a href="#accueil" class="shrink-0 py-3 text-sm font-bold tracking-tight text-slate-950 focus-visible:outline-2 focus-visible:outline-teal-700" aria-label="${escapeHtml(cv.identity.name)}, accueil">${escapeHtml(initials)}<span class="text-teal-700">.</span></a>
      <div class="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none]">${navigation}</div>
      <button id="print-cv" type="button" class="inline-flex shrink-0 items-center gap-2 rounded bg-teal-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 sm:px-4 sm:text-sm" aria-label="Imprimer ou enregistrer le CV en PDF">${icon('M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z')}<span class="hidden sm:inline">Imprimer / PDF</span><span class="sm:hidden">PDF</span></button>
    </div>
  </nav>

  <main id="accueil" class="overflow-hidden bg-white pt-14 text-slate-900 print:pt-0">
    <header class="relative isolate scroll-mt-20 bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900 text-white print:bg-white print:bg-none print:text-black">
      <div aria-hidden="true" class="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(to_right,#d1fae5_1px,transparent_1px),linear-gradient(to_bottom,#d1fae5_1px,transparent_1px)] [background-size:48px_48px]"></div>
      <div class="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16 lg:px-10 lg:py-28">
        <div data-aos="fade-up">
          <p class="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-lime-300 print:text-slate-700"><span class="size-2 rounded-full bg-lime-400 print:bg-teal-800"></span>${escapeHtml(cv.identity.location)} <span class="text-teal-300 print:text-slate-500">/</span> ${escapeHtml(cv.identity.mobility)}</p>
          <h1 class="flex max-w-4xl flex-wrap items-center gap-x-3 gap-y-2 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl print:text-black"><span>${escapeHtml(cv.identity.name)}</span>${profilePhoto}<span class="text-lime-300 print:text-teal-800">.</span></h1>
          <p class="mt-6 max-w-3xl text-lg font-medium leading-relaxed text-teal-50 sm:text-2xl print:text-slate-800">${escapeHtml(cv.identity.target)}</p>
          <p class="mt-5 max-w-2xl text-sm leading-6 text-teal-100 sm:text-base print:text-slate-700">${escapeHtml(cv.identity.tagline)}</p>
        </div>
        <div class="flex flex-wrap items-center gap-3 lg:justify-end print:hidden" data-aos="fade-up" data-aos-delay="150">
          <a href="mailto:${encodeURIComponent(cv.identity.email)}" class="inline-flex items-center gap-2 rounded bg-lime-300 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">${icon('M4 6h16v12H4zM4 7l8 6 8-6')}Écrire un e-mail</a>
          <a href="#projets" class="inline-flex items-center gap-2 rounded border border-teal-200/50 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Voir les projets ${icon('M5 12h14m-6-6 6 6-6 6')}</a>
        </div>
      </div>
      <div class="h-1 w-full bg-gradient-to-r from-lime-400 via-teal-400 to-cyan-300 print:hidden"></div>
    </header>

    <section id="profil" class="scroll-mt-24 border-b border-slate-100" aria-labelledby="profile-title">
      <div class="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[180px_1fr] lg:gap-14 lg:px-10" data-aos="fade-up">
        <h2 id="profile-title" class="text-xs font-bold uppercase tracking-widest text-teal-800">${escapeHtml(cv.sections.profile)}</h2>
        <p class="max-w-4xl text-lg leading-8 text-slate-700">${escapeHtml(cv.profile)}</p>
      </div>
    </section>

    <section id="projets" class="scroll-mt-24 bg-slate-50" aria-labelledby="projects-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.projects, '01', 'projects-title')}
        <div class="grid gap-5 lg:grid-cols-2">${projectCards}</div>
      </div>
    </section>

    <section id="experiences" class="scroll-mt-24" aria-labelledby="experience-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.experience, '02', 'experience-title')}
        <div class="max-w-4xl">${experienceItems}</div>
      </div>
    </section>

    <section id="formation" class="scroll-mt-24 bg-slate-50" aria-labelledby="education-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.education, '03', 'education-title')}
        <div class="max-w-4xl divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white p-5 sm:p-7">${educationItems}</div>
      </div>
    </section>

    <section id="competences" class="scroll-mt-24" aria-labelledby="skills-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.skills, '04', 'skills-title')}
        <div class="grid gap-4 lg:grid-cols-3">${skillCards}</div>
      </div>
    </section>

    <section id="complements" class="scroll-mt-24 bg-slate-50" aria-label="${escapeHtml(cv.sections.languages)} & ${escapeHtml(cv.sections.interests)}">
      <div class="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div data-aos="fade-up">
          <h2 class="mb-5 text-2xl font-semibold tracking-tight text-slate-950">${escapeHtml(cv.sections.languages)}</h2>
          <ul class="max-w-xl border-t border-slate-200">${languageItems}</ul>
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <h2 class="mb-5 text-2xl font-semibold tracking-tight text-slate-950">${escapeHtml(cv.sections.interests)}</h2>
          <ul class="space-y-5">${interestItems}</ul>
        </div>
      </div>
    </section>

    <section id="contact" class="scroll-mt-24 bg-teal-950 text-white" aria-labelledby="contact-title">
      <div class="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center md:justify-between lg:px-10" data-aos="fade-up">
        <div>
          <p class="mb-2 text-xs font-semibold uppercase tracking-widest text-lime-300">${escapeHtml(cv.identity.location)} · ${escapeHtml(cv.identity.mobility)}</p>
          <h2 id="contact-title" class="text-3xl font-semibold tracking-tight sm:text-4xl">${escapeHtml(cv.sections.contact)}</h2>
          <a href="mailto:${encodeURIComponent(cv.identity.email)}" class="mt-3 inline-block text-lg text-teal-100 underline decoration-teal-400 underline-offset-4 hover:text-white">${escapeHtml(cv.identity.email)}</a>
        </div>
        <a href="mailto:${encodeURIComponent(cv.identity.email)}" class="inline-flex w-fit items-center gap-2 rounded bg-lime-300 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-lime-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden">${icon('M4 6h16v12H4zM4 7l8 6 8-6')}Contacter ${escapeHtml(cv.identity.name)}</a>
      </div>
    </section>
  </main>
  <footer class="border-t border-slate-200 bg-white">
    <div class="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
      <span>${escapeHtml(cv.identity.name)} · CV</span>
      <a href="./mentions-legales.html" class="w-fit font-medium text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-teal-700">Mentions légales</a>
    </div>
  </footer>
`

document.querySelectorAll('[data-aos]').forEach((element) => element.classList.add('print:!transition-none'))
document.querySelector('#print-cv').addEventListener('click', () => window.print())
let printRevealedElements = []
window.addEventListener('beforeprint', () => {
  printRevealedElements = [...document.querySelectorAll('[data-aos]:not(.aos-animate)')]
  printRevealedElements.forEach((element) => element.classList.add('aos-animate'))
})
window.addEventListener('afterprint', () => {
  printRevealedElements.forEach((element) => element.classList.remove('aos-animate'))
  printRevealedElements = []
  AOS.refresh()
})
AOS.init({
  duration: 650,
  once: true,
  offset: 70,
  disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
})

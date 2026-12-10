import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  BriefcaseBusiness,
  CarFront,
  ChartNoAxesColumnIncreasing,
  ExternalLink,
  FolderKanban,
  GraduationCap,
  Heart,
  Languages,
  Mail,
  MapPin,
  Moon,
  Printer,
  QrCode,
  Sun,
  UserRound,
  X,
} from 'lucide'
import QRCode from 'qrcode'

gsap.registerPlugin(ScrollTrigger)

const cv = JSON.parse(document.querySelector('#cv-data').textContent)
const themePreferenceKey = 'edgar-cv-theme'
const systemThemePreference = window.matchMedia('(prefers-color-scheme: dark)')
let savedTheme = ''
try {
  savedTheme = localStorage.getItem(themePreferenceKey) || ''
} catch {}
let currentTheme = savedTheme === 'dark' || savedTheme === 'light'
  ? savedTheme
  : systemThemePreference.matches ? 'dark' : 'light'
document.documentElement.classList.toggle('dark', currentTheme === 'dark')

const publicUrl = (() => {
  try {
    const url = new URL(cv.publicUrl)
    return url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
})()
const makeQrSvg = (url) => {
  const { modules } = QRCode.create(url, { errorCorrectionLevel: 'M' })
  const quietZone = 4
  const viewSize = modules.size + quietZone * 2
  const paths = []

  for (let row = 0; row < modules.size; row += 1) {
    let column = 0
    while (column < modules.size) {
      while (column < modules.size && !modules.get(row, column)) column += 1
      const start = column
      while (column < modules.size && modules.get(row, column)) column += 1
      if (start < column) paths.push(`M${start + quietZone} ${row + quietZone}h${column - start}v1h-${column - start}z`)
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${viewSize} ${viewSize}" role="img" aria-label="QR code vers le CV en ligne" shape-rendering="crispEdges" class="size-full"><path fill="#fff" d="M0 0h${viewSize}v${viewSize}H0z"/><path fill="#0F172A" d="${paths.join('')}"/></svg>`
}
const qrSvg = publicUrl ? makeQrSvg(publicUrl) : ''
const initials = cv.identity.name.split(/\s+/).map((part) => part[0]).join('')
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
})[character])
const printQr = publicUrl
  ? `<aside class="hidden items-center gap-4 border-t border-slate-300 pt-4 print:flex print:break-inside-avoid"><div class="size-24 shrink-0 rounded bg-white p-1 print:size-28">${qrSvg}</div><div><p class="font-semibold text-primary">Version interactive en ligne</p><p class="mt-1 break-all text-xs text-slate-600">${escapeHtml(publicUrl)}</p></div></aside>`
  : ''
const lucideIcon = (iconNode, className = 'size-5') => `<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${className} shrink-0">${iconNode.map(([tag, attributes]) => `<${tag} ${Object.entries(attributes).map(([name, value]) => `${name}="${escapeHtml(value)}"`).join(' ')} />`).join('')}</svg>`
const safeHref = (value) => /^(mailto:|#)/.test(value) ? escapeHtml(value) : '#'
const safeExternalHref = (value) => {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? escapeHtml(url.href) : ''
  } catch {
    return ''
  }
}
const safePhoto = (value) => typeof value === 'string' && /^data:image\/(?:webp|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
const profilePhoto = safePhoto(cv.identity.photo)
  ? `<figure data-gsap-intro class="relative order-1 mx-auto size-40 rounded-2xl border-2 border-accent bg-white/10 p-1 shadow-[0_0_36px_#4f46e566] sm:size-52 lg:order-2 lg:size-64 print:!opacity-100 print:!transform-none print:shadow-none"><img src="${escapeHtml(cv.identity.photo)}" alt="Portrait de ${escapeHtml(cv.identity.name)}" width="400" height="400" class="aspect-square size-full rounded-xl object-cover object-center ring-1 ring-white/50" /></figure>`
  : ''
const heroLayoutClass = profilePhoto
  ? 'grid grid-cols-1 items-center gap-8 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16 lg:px-10 lg:py-24'
  : 'mx-auto flex w-full max-w-5xl flex-col items-center gap-8 px-5 py-14 text-center sm:px-8 sm:py-20 lg:py-24'
const heroContentClass = profilePhoto
  ? 'order-2 text-center lg:order-1 lg:text-left'
  : 'w-full text-center'
const heroParagraphAlignment = profilePhoto ? 'mx-auto lg:mx-0' : 'mx-auto'
const heroDesktopAlignment = profilePhoto ? 'lg:justify-start' : 'lg:justify-center'
const highlightBadges = cv.highlights.map((highlight) => `<li data-gsap-intro class="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold leading-4 text-white backdrop-blur print:!opacity-100 print:!transform-none print:border-slate-300 print:bg-slate-50 print:text-primary"><span aria-hidden="true" class="size-1.5 shrink-0 rounded-full bg-indigo-200 print:bg-accent"></span>${escapeHtml(highlight)}</li>`).join('')
const icon = (path) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="size-4 shrink-0" stroke="currentColor" stroke-width="1.8"><path stroke-linecap="round" stroke-linejoin="round" d="${path}" /></svg>`
const detailsList = (details) => `<ul class="mt-4 space-y-2.5 text-sm leading-6 text-slate-600">${details.map((detail) => `<li class="flex gap-3">${icon('M5 12h14m-6-6 6 6-6 6')}<span>${escapeHtml(detail)}</span></li>`).join('')}</ul>`
const sectionHeading = (title, number, id, sectionIcon) => `
  <div class="mb-8 flex items-end gap-4 border-b border-slate-200 pb-4">
    <span class="font-mono text-xs font-semibold tracking-widest text-accent">${number}</span>
    <h2 id="${escapeHtml(id)}" class="inline-flex items-center gap-3 text-2xl font-semibold tracking-tight text-primary sm:text-3xl">${lucideIcon(sectionIcon, 'size-5 text-accent')}${escapeHtml(title)}</h2>
  </div>`

const projectCards = cv.projects.map((project, index) => `
  <article class="group relative rounded-lg border border-slate-200 bg-white p-5 transition-colors hover:border-accent/40 sm:p-7 print:!opacity-100 print:!transform-none print:!transition-none" data-gsap-timeline-item>
    <span aria-hidden="true" class="absolute -left-[28px] top-7 size-2.5 rounded-full border-2 border-accent bg-white"></span>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <span class="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-accent"><span class="size-2 rounded-full bg-accent"></span>${escapeHtml(project.year)}</span>
      <span class="text-xs font-medium text-slate-500">${escapeHtml(project.focus)}</span>
    </div>
    <h3 class="mt-4 text-xl font-semibold leading-snug text-primary">${escapeHtml(project.title)}</h3>
    <p class="mt-1 text-sm font-medium text-slate-500">${escapeHtml(project.organization)}</p>
    ${detailsList(project.details)}
  </article>`).join('')

const experienceItems = cv.experience.map((item) => `
  <article class="relative pb-9 pl-6 last:pb-0 print:!opacity-100 print:!transform-none print:!transition-none" data-gsap-timeline-item>
    <span aria-hidden="true" class="absolute -left-[28px] top-1 size-2.5 rounded-full border-2 border-accent bg-white"></span>
    <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
      <h3 class="text-lg font-semibold text-primary">${escapeHtml(item.role)}</h3>
      <span class="font-mono text-xs text-slate-500">${escapeHtml(item.dates)}</span>
    </div>
    <p class="mt-1 text-sm font-medium text-accent">${escapeHtml(item.organization)}${item.location ? ` · ${escapeHtml(item.location)}` : ''}</p>
    ${detailsList(item.details)}
  </article>`).join('')

const educationItems = cv.education.map((item, index) => `
  <article class="border-t border-slate-200 py-5 first:border-t-0 first:pt-0 last:pb-0 print:!transition-none" data-aos="fade-up" data-aos-delay="${index * 75}">
    <div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
      <h3 class="text-lg font-semibold text-primary">${escapeHtml(item.degree)}</h3>
      <span class="font-mono text-xs text-slate-500">${escapeHtml(item.dates)}</span>
    </div>
    <p class="mt-1 text-sm font-medium text-accent">${escapeHtml(item.school)}${item.distinction ? ` <span class="text-slate-500">· ${escapeHtml(item.distinction)}</span>` : ''}</p>
    <p class="mt-3 text-sm leading-6 text-slate-600">${escapeHtml(item.details)}</p>
  </article>`).join('')

const skillIndicatorFill = (level) => ({
  'Mise en pratique': 0.62,
  'Pratique appliquée': 0.78,
  'Autonomie opérationnelle': 0.9,
}[level] ?? 0.7)
const skillCards = cv.skills.map((skill, index) => `
  <article class="rounded-lg border border-slate-200 bg-white p-5 sm:p-6 print:!transition-none" data-aos="fade-up" data-aos-delay="${index * 75}">
    <div class="flex flex-wrap items-start justify-between gap-3">
      <h3 class="max-w-sm text-lg font-semibold leading-snug text-primary">${escapeHtml(skill.category)}</h3>
      <span class="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">${escapeHtml(skill.level)}</span>
    </div>
    <div aria-hidden="true" class="mt-4 h-1.5 overflow-hidden rounded-full bg-slate-100 print:bg-slate-200"><span data-skill-fill="${skillIndicatorFill(skill.level)}" class="block size-full origin-left scale-x-100 rounded-full bg-accent print:!transform-none"></span></div>
    <ul class="mt-5 flex flex-wrap gap-2">${skill.items.map((item) => `<li class="rounded border border-slate-200 px-2.5 py-1.5 text-xs leading-4 text-slate-700">${escapeHtml(item)}</li>`).join('')}</ul>
  </article>`).join('')

const languageItems = cv.languages.map((language) => `
  <li class="flex items-baseline justify-between gap-3 border-b border-slate-200 py-3 last:border-b-0">
    <span class="font-medium text-slate-900">${escapeHtml(language.name)}</span>
    <span class="text-right text-sm text-slate-600">${escapeHtml(language.level)}${language.detail ? ` <span class="block text-xs text-slate-500">${escapeHtml(language.detail)}</span>` : ''}</span>
  </li>`).join('')

const interestItems = cv.interests.map((interest) => `
  <li class="border-l-2 border-accent pl-4">
    <h3 class="font-semibold text-primary">${escapeHtml(interest.title)}</h3>
    <p class="mt-1 text-sm leading-6 text-slate-600">${escapeHtml(interest.detail)}</p>
  </li>`).join('')

const navigation = cv.navigation.map((item) => `<a class="shrink-0 rounded px-2 py-2 text-xs font-medium text-slate-600 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-2.5 sm:text-sm" href="${safeHref(`#${item.id}`)}">${escapeHtml(item.label)}</a>`).join('')
const socialLinks = [
  ['linkedin', 'LinkedIn'],
  ['github', 'GitHub'],
].map(([key, label]) => {
  const href = safeExternalHref(cv.identity[key])
  return href ? `<a href="${href}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-sm text-indigo-100 underline decoration-indigo-300 underline-offset-4 hover:text-white">${lucideIcon(ExternalLink, 'size-4 text-indigo-200')}<span>${label}</span></a>` : ''
}).join('')

document.title = `${cv.identity.name} — CV`
document.querySelector('#app').innerHTML = `
  <nav aria-label="Navigation principale" class="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-background/95 shadow-sm backdrop-blur print:hidden">
    <div class="mx-auto flex max-w-6xl items-center gap-3 px-4 sm:px-6 lg:px-8">
      <a href="#accueil" class="shrink-0 py-3 text-sm font-bold tracking-tight text-primary focus-visible:outline-2 focus-visible:outline-accent" aria-label="${escapeHtml(cv.identity.name)}, accueil">${escapeHtml(initials)}<span class="text-accent">.</span></a>
      <div class="flex min-w-0 flex-1 items-center gap-1 overflow-x-auto py-1 [scrollbar-width:none]">${navigation}</div>
      <button id="print-cv" type="button" class="inline-flex shrink-0 items-center gap-2 rounded bg-primary px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-4 sm:text-sm" aria-label="Imprimer ou enregistrer le CV en PDF">${lucideIcon(Printer, 'size-4 text-indigo-200')}<span class="hidden sm:inline">Imprimer / PDF</span><span class="sm:hidden">PDF</span></button>
      <button id="theme-toggle" type="button" class="inline-flex size-9 shrink-0 items-center justify-center rounded border border-slate-200 text-accent transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-slate-700 dark:hover:bg-slate-800" aria-label="Activer le thème sombre" title="Activer le thème sombre">${lucideIcon(currentTheme === 'dark' ? Sun : Moon, 'size-4')}<span class="sr-only">Activer le thème sombre</span></button>
    </div>
  </nav>

  <main id="accueil" class="overflow-hidden bg-background pt-14 text-primary print:pt-0">
    <header class="relative isolate scroll-mt-20 bg-gradient-to-br from-primary via-primary to-indigo-950 text-white print:bg-white print:bg-none print:text-black">
      <div aria-hidden="true" class="absolute inset-0 -z-10 opacity-20 [background-image:linear-gradient(to_right,#c7d2fe20_1px,transparent_1px),linear-gradient(to_bottom,#c7d2fe20_1px,transparent_1px)] [background-size:48px_48px]"></div>
      <div class="mx-auto max-w-6xl ${heroLayoutClass}">
        <div class="${heroContentClass}">
          <h1 data-gsap-intro class="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl ${heroDesktopAlignment} print:!opacity-100 print:!transform-none print:text-black"><span>${escapeHtml(cv.identity.name)}</span><span class="text-indigo-200 print:text-accent">.</span></h1>
          <p data-gsap-intro class="${heroParagraphAlignment} mt-6 max-w-3xl text-lg font-medium leading-relaxed text-indigo-100 sm:text-2xl print:!opacity-100 print:!transform-none print:text-slate-800">${escapeHtml(cv.identity.target)}</p>
          <p data-gsap-intro class="${heroParagraphAlignment} mt-5 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base print:!opacity-100 print:!transform-none print:text-slate-700">${escapeHtml(cv.identity.tagline)}</p>
          <ul class="mt-7 flex flex-wrap justify-center gap-2.5 ${heroDesktopAlignment}">${highlightBadges}</ul>
          <div data-gsap-intro class="mt-7 flex flex-wrap items-center justify-center gap-3 ${heroDesktopAlignment} print:hidden">
          <a href="mailto:${encodeURIComponent(cv.identity.email)}" class="inline-flex items-center gap-2 rounded bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">${lucideIcon(Mail, 'size-4 text-white')}Écrire un e-mail</a>
          <a href="#projets" class="inline-flex items-center gap-2 rounded border border-indigo-200/50 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Voir les projets ${icon('M5 12h14m-6-6 6 6-6 6')}</a>
          </div>
        </div>
        ${profilePhoto}
      </div>
      <div class="h-1 w-full bg-gradient-to-r from-indigo-400 via-accent to-indigo-600 print:hidden"></div>
    </header>

    <section id="profil" class="scroll-mt-24 border-b border-slate-100" aria-labelledby="profile-title">
      <div class="mx-auto grid max-w-6xl gap-6 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[180px_1fr] lg:gap-14 lg:px-10" data-aos="fade-up">
        <h2 id="profile-title" class="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-accent">${lucideIcon(UserRound, 'size-5 text-accent')}${escapeHtml(cv.sections.profile)}</h2>
        <p class="max-w-4xl text-lg leading-8 text-slate-700">${escapeHtml(cv.profile)}</p>
      </div>
    </section>

    <section id="projets" class="scroll-mt-24 bg-background" aria-labelledby="projects-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.projects, '01', 'projects-title', FolderKanban)}
        <div class="relative max-w-4xl pl-8" data-gsap-timeline="projects">
          <span aria-hidden="true" class="absolute bottom-2 left-2 top-2 w-px origin-top scale-y-100 bg-accent/60 print:!transform-none" data-timeline-line></span>
          <div class="space-y-5">${projectCards}</div>
        </div>
      </div>
    </section>

    <section id="experiences" class="scroll-mt-24" aria-labelledby="experience-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.experience, '02', 'experience-title', BriefcaseBusiness)}
        <div class="relative max-w-4xl pl-8" data-gsap-timeline="experience">
          <span aria-hidden="true" class="absolute bottom-2 left-2 top-2 w-px origin-top scale-y-100 bg-accent/60 print:!transform-none" data-timeline-line></span>
          <div>${experienceItems}</div>
        </div>
      </div>
    </section>

    <section id="formation" class="scroll-mt-24 bg-background" aria-labelledby="education-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.education, '03', 'education-title', GraduationCap)}
        <div class="max-w-4xl divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white p-5 sm:p-7">${educationItems}</div>
      </div>
    </section>

    <section id="competences" class="scroll-mt-24" aria-labelledby="skills-title">
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
        ${sectionHeading(cv.sections.skills, '04', 'skills-title', ChartNoAxesColumnIncreasing)}
        <div class="grid gap-4 lg:grid-cols-3">${skillCards}</div>
      </div>
    </section>

    <section id="complements" class="scroll-mt-24 bg-background" aria-label="${escapeHtml(cv.sections.languages)} & ${escapeHtml(cv.sections.interests)}">
      <div class="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-20 lg:px-10">
        <div data-aos="fade-up">
          <h2 class="mb-5 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight text-primary">${lucideIcon(Languages, 'size-5 text-accent')}${escapeHtml(cv.sections.languages)}</h2>
          <ul class="max-w-xl border-t border-slate-200">${languageItems}</ul>
        </div>
        <div data-aos="fade-up" data-aos-delay="100">
          <h2 class="mb-5 inline-flex items-center gap-3 text-2xl font-semibold tracking-tight text-primary">${lucideIcon(Heart, 'size-5 text-accent')}${escapeHtml(cv.sections.interests)}</h2>
          <ul class="space-y-5">${interestItems}</ul>
        </div>
      </div>
    </section>

    <section id="contact" class="scroll-mt-24 bg-primary text-white" aria-labelledby="contact-title">
      <div class="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-14 sm:px-8 sm:py-16 md:flex-row md:items-center md:justify-between lg:px-10" data-aos="fade-up">
        <div>
          <div class="mb-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-wide text-indigo-100">
            <span class="inline-flex items-center gap-2">${lucideIcon(MapPin, 'size-4 text-indigo-200')}${escapeHtml(cv.identity.location)}</span>
            <span class="inline-flex items-center gap-2">${lucideIcon(CarFront, 'size-4 text-indigo-200')}${escapeHtml(cv.identity.mobility)}</span>
          </div>
          <h2 id="contact-title" class="mb-3 inline-flex items-center gap-3 text-3xl font-semibold tracking-tight sm:text-4xl">${lucideIcon(Mail, 'size-6 text-indigo-200')}${escapeHtml(cv.sections.contact)}</h2>
          <div class="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href="mailto:${encodeURIComponent(cv.identity.email)}" class="inline-flex items-center gap-2 text-lg text-indigo-100 underline decoration-indigo-300 underline-offset-4 hover:text-white">${lucideIcon(Mail, 'size-4 text-indigo-200')}${escapeHtml(cv.identity.email)}</a>
            ${socialLinks}
          </div>
        </div>
        <a href="mailto:${encodeURIComponent(cv.identity.email)}" class="inline-flex w-fit items-center gap-2 rounded bg-accent px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden">${lucideIcon(Mail, 'size-4 text-white')}Contacter ${escapeHtml(cv.identity.name)}</a>
        <button id="share-cv" type="button" aria-haspopup="dialog" aria-controls="share-dialog" class="inline-flex w-fit items-center gap-2 rounded border border-indigo-200/50 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white print:hidden">${lucideIcon(QrCode, 'size-4 text-indigo-200')}Partager / QR code</button>
        ${printQr}
      </div>
    </section>
  </main>
  <dialog id="share-dialog" aria-labelledby="share-dialog-title" class="m-auto max-h-[90vh] w-[min(92vw,26rem)] overflow-y-auto rounded-xl border border-slate-200 bg-white p-0 text-primary shadow-xl backdrop:bg-primary/60 dark:border-slate-700 dark:bg-surface print:hidden">
    <div class="p-5 sm:p-6">
      <div class="mb-5 flex items-start justify-between gap-4">
        <div><p class="text-xs font-semibold uppercase tracking-widest text-accent">Partager</p><h2 id="share-dialog-title" class="mt-1 text-xl font-semibold">CV en ligne</h2></div>
        <button id="close-share" type="button" class="inline-flex size-9 items-center justify-center rounded border border-slate-200 text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-accent dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Fermer la fenêtre de partage">${lucideIcon(X, 'size-4')}</button>
      </div>
      ${publicUrl ? `<div class="mx-auto aspect-square w-56 rounded-lg border border-slate-200 bg-white p-3 sm:w-64">${qrSvg}</div><p class="mt-4 text-center text-sm font-semibold text-primary">Version interactive en ligne</p><a href="${escapeHtml(publicUrl)}" class="mt-1 block break-all text-center text-xs text-accent underline underline-offset-2" target="_blank" rel="noopener noreferrer">${escapeHtml(publicUrl)}</a>` : `<p class="rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600 dark:bg-slate-800 dark:text-slate-300">Ajoute l’URL publique HTTPS dans <a href="./admin.html" class="font-semibold text-accent underline underline-offset-2">l’éditeur du CV</a> pour générer un QR code partageable.</p>`}
      <button id="close-share-footer" type="button" class="mt-6 w-full rounded bg-primary px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">Fermer</button>
    </div>
  </dialog>
  <footer class="border-t border-slate-200 bg-background">
    <div class="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
      <span>${escapeHtml(cv.identity.name)} · CV</span>
      <a href="./mentions-legales.html" class="w-fit font-medium text-accent underline underline-offset-4 hover:text-indigo-800 focus-visible:outline-2 focus-visible:outline-accent">Mentions légales</a>
    </div>
  </footer>
`

document.querySelectorAll('[data-aos]').forEach((element) => element.classList.add('print:!transition-none'))
document.querySelector('#print-cv').addEventListener('click', () => window.print())
const themeToggle = document.querySelector('#theme-toggle')
const updateThemeToggle = () => {
  const label = currentTheme === 'dark' ? 'Activer le thème clair' : 'Activer le thème sombre'
  themeToggle.setAttribute('aria-label', label)
  themeToggle.title = label
  themeToggle.innerHTML = `${lucideIcon(currentTheme === 'dark' ? Sun : Moon, 'size-4')}<span class="sr-only">${escapeHtml(label)}</span>`
}
updateThemeToggle()
themeToggle.addEventListener('click', () => {
  currentTheme = currentTheme === 'dark' ? 'light' : 'dark'
  savedTheme = currentTheme
  document.documentElement.classList.toggle('dark', currentTheme === 'dark')
  try {
    localStorage.setItem(themePreferenceKey, currentTheme)
  } catch {}
  updateThemeToggle()
})
systemThemePreference.addEventListener('change', (event) => {
  if (savedTheme) return
  currentTheme = event.matches ? 'dark' : 'light'
  document.documentElement.classList.toggle('dark', event.matches)
  updateThemeToggle()
})

const shareDialog = document.querySelector('#share-dialog')
document.querySelector('#share-cv').addEventListener('click', () => shareDialog.showModal())
document.querySelector('#close-share').addEventListener('click', () => shareDialog.close())
document.querySelector('#close-share-footer').addEventListener('click', () => shareDialog.close())
shareDialog.addEventListener('click', (event) => {
  if (event.target === shareDialog) shareDialog.close()
})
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

const motionMedia = gsap.matchMedia()
motionMedia.add({
  reduceMotion: '(prefers-reduced-motion: reduce)',
  fullMotion: '(prefers-reduced-motion: no-preference)',
}, ({ conditions }) => {
  if (conditions.reduceMotion || !conditions.fullMotion) return

  gsap.fromTo('[data-gsap-intro]',
    { opacity: 0.68, y: 10 },
    { opacity: 1, y: 0, duration: 0.36, stagger: 0.045, ease: 'power2.out', clearProps: 'transform,opacity' },
  )

  const skillFills = gsap.utils.toArray('[data-skill-fill]')
  gsap.set(skillFills, { scaleX: 0 })
  skillFills.forEach((fill) => {
    gsap.to(fill, {
      scaleX: Number(fill.dataset.skillFill),
      duration: 0.72,
      ease: 'power2.out',
      scrollTrigger: { trigger: '#competences', start: 'top 80%', once: true },
    })
  })

  gsap.utils.toArray('[data-gsap-timeline]').forEach((timeline) => {
    const line = timeline.querySelector('[data-timeline-line]')
    const cards = timeline.querySelectorAll('[data-gsap-timeline-item]')

    gsap.set(line, { scaleY: 0 })
    gsap.to(line, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: timeline, start: 'top 78%', end: 'bottom 38%', scrub: 0.25 },
    })
    gsap.set(cards, { opacity: 0.76, y: 10 })
    gsap.to(cards, {
      opacity: 1,
      y: 0,
      duration: 0.4,
      stagger: 0.065,
      ease: 'power2.out',
      scrollTrigger: { trigger: timeline, start: 'top 82%', once: true },
    })
  })
})

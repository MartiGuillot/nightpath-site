const requested = new URLSearchParams(window.location.search).get('lang') ?? navigator.language ?? 'en'
const primary = requested.toLowerCase().split(/[-_]/)[0]
const language = ['en', 'es', 'ca'].includes(primary) ? primary : 'en'
document.documentElement.lang = language
document.querySelector('.languages')?.setAttribute('aria-label', language === 'en' ? 'Language' : 'Idioma')
for (const article of document.querySelectorAll('[data-language]')) {
  article.hidden = article.dataset.language !== language
  if (!article.hidden) document.title = `${article.querySelector('h1').textContent} · NightPath`
}
for (const link of document.querySelectorAll('.languages a')) {
  if (link.lang === language) link.setAttribute('aria-current', 'page')
  else link.removeAttribute('aria-current')
}

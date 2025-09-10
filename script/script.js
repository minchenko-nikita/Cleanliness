// Меню для мобайла
const toggle = document.querySelector('.nav__toggle')
const list = document.getElementById('nav-list')

if (toggle && list) {
	toggle.addEventListener('click', () => {
		const isOpen = list.classList.toggle('nav__list--open')
		toggle.setAttribute('aria-expanded', String(isOpen))
	})
}

// Плавный скролл с учётом высоты хедера
document.querySelectorAll('a[href^="#"]').forEach(link => {
	link.addEventListener('click', function (e) {
		const targetId = this.getAttribute('href').substring(1)
		const targetEl = document.getElementById(targetId)

		if (targetEl) {
			e.preventDefault()

			const header = document.querySelector('.header')
			const headerHeight = header ? header.offsetHeight : 0

			const elementPosition = targetEl.getBoundingClientRect().top + window.scrollY
			const offsetPosition = elementPosition - headerHeight - 10 // небольшой зазор

			window.scrollTo({ top: offsetPosition, behavior: 'smooth' })

			// закрыть меню на мобайле, если оно открыто
			if (list && list.classList.contains('nav__list--open')) {
				list.classList.remove('nav__list--open')
				if (toggle) toggle.setAttribute('aria-expanded', 'false')
			}
		}
	})
})

// ===== Телефон: формат +7 (XXX) XXX-XX-XX, можно стереть всё =====
const phoneInput = document.getElementById('phone')

function formatPhone(digits) {
	// digits: только цифры, максимум 11, всегда начинаем с 7
	if (digits.startsWith('8')) digits = '7' + digits.slice(1)
	if (!digits.startsWith('7')) digits = '7' + digits
	digits = digits.slice(0, 11)

	// Собираем по частям без заполнения подчёркиваниями
	let out = '+7'
	const a = digits.slice(1, 4)   // код
	const b = digits.slice(4, 7)   // первая тройка
	const c = digits.slice(7, 9)   // пара
	const d = digits.slice(9, 11)  // пара

	if (a) out += ` (${a}`
	if (a && a.length === 3) out += `)`
	if (b) out += (a.length === 3 ? ` ${b}` : '')
	if (c) out += `-${c}`
	if (d) out += `-${d}`

	return out
}

if (phoneInput) {
	// Основная обработка ввода
	phoneInput.addEventListener('input', () => {
		// сохраняем позицию курсора грубо: число цифр до курсора
		const selectionStart = phoneInput.selectionStart || 0
		const before = phoneInput.value.slice(0, selectionStart)
		const digitsBefore = (before.match(/\d/g) || []).length

		// приводим к цифрам и форматируем
		let digits = phoneInput.value.replace(/\D/g, '')
		// если пользователь всё стёр — оставить пусто, чтобы вернулся placeholder
		if (digits.length === 0) {
			phoneInput.value = ''
			return
		}

		const formatted = formatPhone(digits)
		phoneInput.value = formatted

		// грубая реставрация позиции курсора: ставим его после нужного количества цифр
		let count = 0
		let pos = 0
		while (pos < phoneInput.value.length && count < digitsBefore) {
			if (/\d/.test(phoneInput.value[pos])) count++
			pos++
		}
		phoneInput.setSelectionRange(pos, pos)
	})

	// Если ввели только "+7" или слишком мало — при blur очищаем, чтобы вернулся placeholder
	phoneInput.addEventListener('blur', () => {
		const digits = phoneInput.value.replace(/\D/g, '')
		// оставлен только "7" или вообще пусто → очищаем
		if (digits.length <= 1) {
			phoneInput.value = ''
		}
	})

	// Поддержка Ctrl/⌘+A → Delete/Backspace и кнопки очистки:
	// (на современных браузерах этого достаточно — input сработает и очистит поле)
	// Дополнительно: если пользователь нажал Escape — очищаем поле.
	phoneInput.addEventListener('keydown', (e) => {
		if (e.key === 'Escape') {
			phoneInput.value = ''
			e.preventDefault()
		}
	})
}

// Плавный скролл к началу страницы при клике на логотип
const logoLink = document.querySelector('.logo')

if (logoLink) {
	logoLink.addEventListener('click', (e) => {
		e.preventDefault()

		// Скроллим к самому верху (header)
		window.scrollTo({
			top: 0,
			behavior: 'smooth'
		})

		// Закрыть мобильное меню, если оно открыто
		const list = document.getElementById('nav-list')
		const toggle = document.querySelector('.nav__toggle')
		if (list && list.classList.contains('nav__list--open')) {
			list.classList.remove('nav__list--open')
			if (toggle) toggle.setAttribute('aria-expanded', 'false')
		}
	})
}


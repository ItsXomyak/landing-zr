document.addEventListener('DOMContentLoaded', () => {
	const switcher = document.getElementById('langSwitcher')
	const currentText = switcher.querySelector('.switcher__text')
	const items = switcher.querySelectorAll('.switcher__item')

	// Toggle dropdown
	switcher.addEventListener('click', e => {
		switcher.classList.toggle('active')
	})

	// Handle selection
	items.forEach(item => {
		item.addEventListener('click', e => {
			// Prevent event bubbling if needed, though here we want the switcher click to handle closing usually,
			// but since we want to set text and close, let's do it explicitly.
			e.stopPropagation() // Stop bubbling to prevent immediate toggle (which might re-open)

			const lang = item.getAttribute('data-lang')
			const text = item.textContent

			currentText.textContent = text
			switcher.classList.remove('active')

			// Here you would typically trigger language change logic
			console.log('Language changed to:', lang)
		})
	})

	// Close when clicking outside
	document.addEventListener('click', e => {
		if (!switcher.contains(e.target)) {
			switcher.classList.remove('active')
		}
	})
})

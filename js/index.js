// ----- Nav Icon -----

const navIconBtn = document.querySelector('.nav-icon-btn');
const navIcon = document.querySelector('.nav-icon');
const nav = document.querySelector('.header__top-row');

navIconBtn.addEventListener('click', () => {

	navIcon.classList.toggle('nav-icon--active');
	nav.classList.toggle('header__top-row--mobile');
	document.body.classList.toggle('no-scroll');
	
});

// ----- Phone Mask -----

mask("[name='tel']")

const inputElems = document.querySelectorAll('[name="tel"]');

inputElems.forEach(input => {

	input.addEventListener('input', () => {
		if (input.value == '+') input.value = '';
	});

	input.addEventListener('blur', () => {
		if (input.value == '+') input.value = '';
	});

});
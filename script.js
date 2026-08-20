const cardListElement = document.querySelector('.faq__list');
const menuWrapperElement = document.querySelector('.nav__menu-wrapper');
const headerActionsElement = document.querySelector('.header__actions')
const menuIconElement = document.querySelector('.nav__menu');
const overlayElement = document.querySelector('.header__mobile-overlay');


cardListElement.addEventListener('click', handleClickCard);
menuIconElement.addEventListener('click',handleOpenkMenuPanel)
menuWrapperElement.addEventListener('click', toggleMobileMenu);

function handleClickCard(event) {
    const cardElement = event.target.closest('.faq__item');
    if (!cardElement) return;

    const answerElement = cardElement.querySelector('.faq__answer');
    const toggleImg = cardElement.querySelector('.faq__toggle');
    const textToInsert = cardElement.dataset.answer;

    if (answerElement.textContent.trim() !== '') {
        answerElement.textContent = '';
        toggleImg.src = './svgs/Open.svg';
    } 
    else {
        answerElement.textContent = textToInsert;
        toggleImg.src = './svgs/Close.svg'; 
    }
}


function handleOpenkMenuPanel() {
    overlayElement.classList.toggle('open');
    const isOpen = overlayElement.classList.contains('open');
    
    menuIconElement.src = isOpen ? './svgs/X-mark.svg' : './svgs/Menu.svg';
    menuWrapperElement.classList.toggle('open', isOpen);
}







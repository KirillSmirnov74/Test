const cardListElement = document.querySelector('.faq__list');
cardListElement.addEventListener('click', handleClickCard);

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


export default function setPopupSizes() {
    const popup = document.querySelector('[data-size-popup]');
    const togglers = document.querySelectorAll('[data-toggle-sizes]');

    if (popup != null && togglers.length > 0) {
        togglers.forEach(button => {
            button.addEventListener('click', () => {
                console.log('click')
                popup.classList.toggle('-active')
            })
        })
    }
}
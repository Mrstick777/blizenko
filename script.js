document.addEventListener('DOMContentLoaded', () => {
    let buttons = document.querySelectorAll('.nav-link');
    let tabs = document.querySelectorAll('.tab-pane');

    buttons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            tabs.forEach(t => t.classList.remove('active'));

            btn.classList.add('active');
            tabs[index].classList.add('active');
        });
    });
});

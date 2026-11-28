const IS_MOBILE = window.matchMedia('(max-width: 640px)').matches;
let tooltip;

// На телефоне хранит элемент, чьё описание показано в подсказке.
let activeItem = null;

function setTooltipContent(item) {
    const name = item.getAttribute('data-name');
    const description = item.getAttribute('data-description');
    const url = item.getAttribute('data-url');
    tooltip.innerHTML = `
        <div class="tooltip-name">${name}</div>
        ${description ? `<div class="tooltip-description">${description}</div>` : ''}
    ${url ? `<div class="tooltip-url">${url}</div>` : ''}
    ${url ? `<div class="tooltip-hint">${IS_MOBILE ? 'Нажмите ещё раз, чтобы открыть сайт' : 'Нажмите, чтобы открыть сайт'}</div>` : ''}
    `;
}

function positionTooltip(item) {
    const rect = item.getBoundingClientRect();
    let top = rect.bottom + 10;
    let left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2;
    if (left < 10) left = 10;
    if (left + tooltip.offsetWidth > window.innerWidth - 10) {
        left = window.innerWidth - tooltip.offsetWidth - 10;
    }
    if (top + tooltip.offsetHeight > window.innerHeight) {
        top = rect.top - tooltip.offsetHeight - 10;
    }
    tooltip.style.top = top + 'px';
    tooltip.style.left = left + 'px';
}

function showResidentTooltip(item) {
    setTooltipContent(item);
    positionTooltip(item);
    tooltip.classList.add('visible');
}

function hideResidentTooltip() {
    tooltip.classList.remove('visible');
    activeItem = null;
}

function openResidentSite(item) {
    const url = item.getAttribute('data-url');
    if (url && url.trim() !== '') {
        window.open(url, '_blank');
    }
}

function residentHasUrl(item) {
    const url = item.getAttribute('data-url');
    return url && url.trim() !== '';
}

function main() {
    tooltip = document.getElementById('tooltip');

    document.addEventListener('scroll', hideResidentTooltip)

    document.querySelectorAll('.resident-item').forEach((item) => {
        const hasUrl = residentHasUrl(item);

        if (IS_MOBILE) {
            // На телефоне: первое нажатие показывает описание,
            // повторное на том же резиденте открывает его сайт (если есть).
            item.addEventListener('click', (e) => {
                e.stopPropagation();
                if (activeItem === item) {
                    hideResidentTooltip();
                    if (hasUrl) openResidentSite(item);
                } else {
                    showResidentTooltip(item);
                    activeItem = item;
                }
            });
        } else {
            // На десктопе: подсказка при наведении, клик открывает сайт.
            item.addEventListener('mouseenter', () => {
                showResidentTooltip(item);
            });
            item.addEventListener('mouseleave', hideResidentTooltip);
            item.addEventListener('click', (e) => {
                if (hasUrl) openResidentSite(item);
            });
        }
    });

    if (IS_MOBILE) {
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.resident-item') && !e.target.closest('.tooltip')) {
                hideResidentTooltip();
            }
        });
    }

    document.querySelectorAll('.stat-row').forEach((row) => {
        row.addEventListener('mouseenter', () => { row.style.transform = 'translateX(4px)'; });
        row.addEventListener('mouseleave', () => { row.style.transform = 'translateX(0)'; });
    });
}

window.onload = main;

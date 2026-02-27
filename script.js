document.addEventListener('DOMContentLoaded', () => {
    const powerBiLink = document.getElementById('power-bi-link');
    const mortalityLink = document.getElementById('mortalidade-link');

    // Corporate interaction feedback
    powerBiLink.addEventListener('click', () => {
        console.info('Redirecting to IBGE Interactive Dashboard...');
    });

    mortalityLink.addEventListener('click', () => {
        console.info('Redirecting to Mortality Tables...');
    });
});

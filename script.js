/**
 * Interactividad estilo StoryMap:
 * - Despliegue en la misma página de la pestaña "Ficha Técnica y Atribución Legal" en cada sección
 * - Resaltado automático de la sección activa en la barra de navegación
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Botones para desplegar / ocultar las pestañas de Ficha Técnica en cada sección
    const toggleButtons = document.querySelectorAll('[data-toggle-doc]');
    const closeButtons = document.querySelectorAll('[data-close-doc]');

    toggleButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-toggle-doc');
            const panel = document.getElementById(targetId);
            if (!panel) return;

            const isHidden = panel.hasAttribute('hidden');
            if (isHidden) {
                panel.removeAttribute('hidden');
                btn.setAttribute('aria-expanded', 'true');
            } else {
                panel.setAttribute('hidden', '');
                btn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    closeButtons.forEach((closeBtn) => {
        closeBtn.addEventListener('click', () => {
            const targetId = closeBtn.getAttribute('data-close-doc');
            const panel = document.getElementById(targetId);
            const toggleBtn = document.querySelector(`[data-toggle-doc="${targetId}"]`);
            if (panel) {
                panel.setAttribute('hidden', '');
            }
            if (toggleBtn) {
                toggleBtn.setAttribute('aria-expanded', 'false');
            }
        });
    });

    // 2. Resaltado de la barra de navegación según la sección visible
    const navLinks = document.querySelectorAll('.story-nav-link');
    const sections = document.querySelectorAll('.story-section, .story-credits');

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('data-target') === id);
                    });
                }
            });
        },
        {
            rootMargin: '-20% 0px -65% 0px',
            threshold: 0
        }
    );

    sections.forEach((section) => observer.observe(section));
});

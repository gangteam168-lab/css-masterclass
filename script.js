document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('flexContainer');
    const flexCode = document.getElementById('flexCode');
    
    // Inputs
    const flexDirection = document.getElementById('flexDirection');
    const justifyContent = document.getElementById('justifyContent');
    const alignItems = document.getElementById('alignItems');
    const flexWrap = document.getElementById('flexWrap');

    function updateFlexCode() {
        if (!flexCode) return;
        flexCode.textContent = `.flex-container {
  display: flex;
  flex-direction: ${flexDirection.value};
  justify-content: ${justifyContent.value};
  align-items: ${alignItems.value};
  flex-wrap: ${flexWrap.value};
}`;
    }

    // Event Listeners
    if(flexDirection) {
        flexDirection.addEventListener('change', (e) => {
            container.style.flexDirection = e.target.value;
            updateFlexCode();
        });

        justifyContent.addEventListener('change', (e) => {
            container.style.justifyContent = e.target.value;
            updateFlexCode();
        });

        alignItems.addEventListener('change', (e) => {
            container.style.alignItems = e.target.value;
            updateFlexCode();
        });

        flexWrap.addEventListener('change', (e) => {
            container.style.flexWrap = e.target.value;
            updateFlexCode();
        });
    }

    // Optional: Add glitch effect on click for fun
    const glitchElement = document.querySelector('.glitch-card');
    if(glitchElement) {
        glitchElement.addEventListener('click', () => {
            const h2 = glitchElement.querySelector('.glitch-text-layer');
            if(h2) {
                h2.style.animation = 'none';
                h2.offsetHeight; /* trigger reflow */
                h2.style.animation = 'glitch-anim 0.2s infinite';
                setTimeout(() => {
                    h2.style.animation = 'glitch-anim 2s infinite';
                }, 500);
            }
        });
    }
});

function toggleCode(btn) {
    const wrapper = btn.closest('.demo-wrapper');
    const panel = wrapper.querySelector('.code-panel');
    
    if (panel.style.display === 'none' || panel.style.display === '') {
        panel.style.display = 'grid';
        btn.textContent = 'Hide Code';
        btn.classList.add('active');
    } else {
        panel.style.display = 'none';
        btn.textContent = 'View Code';
        btn.classList.remove('active');
    }
}

/**
 * Institutional Tech: Living Brand Canvas & Manual Main Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. STATE AND SELECTORS
    const state = {
        theme: 'light', // 'dark' or 'light'
        activeTab: 'canvas-tab',
        chartRange: 'weekly',
        gridOverlay: false
    };

    // Color Swatch hex codes
    const swatches = document.querySelectorAll('.color-swatch-item');
    
    // Tab selectors
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    // Theme toggle selectors
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeStatusText = document.getElementById('theme-status-text');
    
    // Typography testing selectors
    const fontSizeSlider = document.getElementById('font-size-slider');
    const fontSizeVal = document.getElementById('font-size-val');
    const fontFamilySelect = document.getElementById('font-family-select');
    const fontPreviewArea = document.getElementById('font-preview-area');
    
    // Grid overlay selectors
    const toggleGridBtn = document.getElementById('toggle-grid-overlay');
    
    // Live CSS variables
    const variablesContainer = document.getElementById('css-variables-list');
    const copyCSSBtn = document.getElementById('copy-css-variables');

    // Preset translations mapping
    const voicePresets = {
        '1': {
            raw: "We help companies connect their tools easily and grow super fast!",
            translated: "SYSTEM STATE: ACTIVE. INTEGRATING APIS TO ELIMINATE STRUCTURAL GAP COEFFICIENTS. ACCELERATING TRANSACTIONS BY 142% AT SCALE."
        },
        '2': {
            raw: "Our product has an awesome dashboard with great graphs so you see what's happening.",
            translated: "GROWTH INTELLIGENCE INTERFACE PROVIDES COMPREHENSIVE STRATEGIC NARRATIVES VIA DEEP ELECTRIC INDIGO COORDINATE GRAPHICS. ZERO LATENCY SIGNAL REPORTING."
        },
        '3': {
            raw: "Get started for free today and make your business better.",
            translated: "INITIALIZE PROTOCOL. DEPLOY FOUNDATIONAL INFRASTRUCTURE. SCALE OPERATING METRICS. COMPATIBILITY RATING: ABSOLUTE."
        }
    };

    // Translator selectors
    const translatorInput = document.getElementById('input-copy-raw');
    const translatorOutput = document.getElementById('translator-output');
    const presetButtons = document.querySelectorAll('.preset-btn');

    // Chart.js instance variable
    let growthChartInstance = null;

    // 2. INITIALIZE CHART
    const initializeChart = (range) => {
        const ctx = document.getElementById('growthChart').getContext('2d');
        
        // Define colors based on theme state
        const gridColor = state.theme === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(26, 32, 44, 0.04)';
        const textColor = state.theme === 'dark' ? 'rgba(248, 249, 250, 0.5)' : 'rgba(26, 32, 44, 0.6)';
        const accentColor = '#4F46E5';

        // Destroy previous instance if it exists
        if (growthChartInstance) {
            growthChartInstance.destroy();
        }

        // Setup datasets
        const chartData = {
            weekly: {
                labels: ['Mon 01', 'Tue 02', 'Wed 03', 'Thu 04', 'Fri 05', 'Sat 06', 'Sun 07'],
                data: [420, 580, 510, 740, 890, 810, 960],
                label: 'Compute Scale'
            },
            monthly: {
                labels: ['Week 01', 'Week 02', 'Week 03', 'Week 04', 'Week 05', 'Week 06'],
                data: [2200, 3100, 2900, 4800, 6200, 7100],
                label: 'Projected Volume'
            }
        };

        const activeData = chartData[range];

        // Gradient configuration under line
        const gradient = ctx.createLinearGradient(0, 0, 0, 240);
        gradient.addColorStop(0, 'rgba(79, 70, 229, 0.25)');
        gradient.addColorStop(1, 'rgba(79, 70, 229, 0.0)');

        growthChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: activeData.labels,
                datasets: [{
                    label: activeData.label,
                    data: activeData.data,
                    borderColor: accentColor,
                    borderWidth: 2,
                    pointBackgroundColor: accentColor,
                    pointBorderColor: '#FFFFFF',
                    pointBorderWidth: 1,
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    backgroundColor: gradient,
                    tension: 0.15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: state.theme === 'dark' ? '#1A202C' : '#FFFFFF',
                        titleColor: state.theme === 'dark' ? '#FFFFFF' : '#1A202C',
                        bodyColor: state.theme === 'dark' ? '#F8F9FA' : '#1A202C',
                        borderColor: 'rgba(79, 70, 229, 0.3)',
                        borderWidth: 1,
                        titleFont: { family: 'Plus Jakarta Sans', weight: 'bold' },
                        bodyFont: { family: 'JetBrains Mono' },
                        callbacks: {
                            label: function(context) {
                                return ` [VAL]: ${context.parsed.y} Mhz`;
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: gridColor,
                            borderColor: gridColor
                        },
                        ticks: {
                            color: textColor,
                            font: { family: 'JetBrains Mono', size: 9 }
                        }
                    },
                    y: {
                        grid: {
                            color: gridColor,
                            borderColor: gridColor
                        },
                        ticks: {
                            color: textColor,
                            font: { family: 'JetBrains Mono', size: 9 }
                        }
                    }
                }
            }
        });
    };

    // 3. TAB CONTROLLER
    tabButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Toggle active state in buttons
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Toggle active state in panels
            tabPanels.forEach(panel => {
                if (panel.id === targetTab) {
                    panel.classList.add('active');
                } else {
                    panel.classList.remove('active');
                }
            });

            state.activeTab = targetTab;
            
            // Re-render chart if switching back to canvas
            if (targetTab === 'canvas-tab') {
                setTimeout(() => initializeChart(state.chartRange), 50);
            }
        });
    });

    // 4. THEME CONTROLLER
    themeToggleBtn.addEventListener('click', () => {
        const isDark = document.body.classList.contains('dark-theme');
        
        if (isDark) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            state.theme = 'light';
            themeStatusText.textContent = 'Light Mode';
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            state.theme = 'dark';
            themeStatusText.textContent = 'Dark Mode';
        }

        // Update charts and inputs configuration
        initializeChart(state.chartRange);
        loadCSSVariablesIntoEditor();
    });

    // 5. COLOR SCHEME SWATCH COPIER
    swatches.forEach(swatch => {
        swatch.addEventListener('click', () => {
            const hexCode = swatch.getAttribute('data-hex');
            
            navigator.clipboard.writeText(hexCode).then(() => {
                swatch.classList.add('copy-success');
                const btn = swatch.querySelector('.copy-swatch-btn');
                const originalText = btn.textContent;
                btn.textContent = 'Copied!';
                
                setTimeout(() => {
                    swatch.classList.remove('copy-success');
                    btn.textContent = originalText;
                }, 1800);
            }).catch(err => {
                console.error('Copy failure: ', err);
            });
        });
    });

    // 6. CHART RANGE SWITCHING
    const rangeBtns = [document.getElementById('range-weekly'), document.getElementById('range-monthly')];
    rangeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            rangeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const range = btn.id.includes('weekly') ? 'weekly' : 'monthly';
            state.chartRange = range;
            
            // Dynamic stat update
            const depthVal = document.getElementById('comp-depth-val');
            depthVal.textContent = range === 'weekly' ? '1.2B' : '8.4B';

            initializeChart(range);
        });
    });

    // 7. GRID GUIDE OVERLAY TOGGLE
    toggleGridBtn.addEventListener('click', () => {
        state.gridOverlay = !state.gridOverlay;
        if (state.gridOverlay) {
            document.body.classList.add('show-grid-guides');
            toggleGridBtn.textContent = 'Disable Grid Guide Overlay';
            toggleGridBtn.style.backgroundColor = 'var(--color-electric-indigo)';
            toggleGridBtn.style.color = '#FFFFFF';
        } else {
            document.body.classList.remove('show-grid-guides');
            toggleGridBtn.textContent = 'Toggle Grid Guide Overlay';
            toggleGridBtn.style.background = 'none';
            toggleGridBtn.style.color = 'var(--color-electric-indigo)';
        }
    });

    // 8. INTERACTIVE DYNAMIC CSS VARIABLES EDITOR
    const editableVariables = [
        { name: '--color-stark-white', label: 'Stark White', type: 'color' },
        { name: '--color-alabaster', label: 'Alabaster', type: 'color' },
        { name: '--color-charcoal-slate', label: 'Charcoal Slate', type: 'color' },
        { name: '--color-electric-indigo', label: 'Electric Indigo', type: 'color' }
    ];

    const getCSSVariableValue = (varName) => {
        return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
    };

    const setCSSVariableValue = (varName, val) => {
        document.documentElement.style.setProperty(varName, val);
        
        // Also update local components styles dynamically if overriding basic body tags
        if (state.theme === 'light') {
            if (varName === '--color-alabaster') document.documentElement.style.setProperty('--bg-page', val);
            if (varName === '--color-stark-white') document.documentElement.style.setProperty('--bg-card', val);
            if (varName === '--color-charcoal-slate') document.documentElement.style.setProperty('--text-color', val);
        } else {
            if (varName === '--color-charcoal-slate') {
                document.documentElement.style.setProperty('--bg-page', '#0C0F17');
                document.documentElement.style.setProperty('--bg-card', val);
            }
            if (varName === '--color-stark-white') document.documentElement.style.setProperty('--text-color', val);
        }
    };

    const loadCSSVariablesIntoEditor = () => {
        variablesContainer.innerHTML = '';
        editableVariables.forEach(v => {
            const val = getCSSVariableValue(v.name);
            
            const groupEl = document.createElement('div');
            groupEl.className = 'var-input-group';
            
            const labelEl = document.createElement('label');
            labelEl.textContent = v.label;
            
            const wrapperEl = document.createElement('div');
            wrapperEl.className = 'var-input-wrapper';
            
            // Color picker
            const picker = document.createElement('input');
            picker.type = 'color';
            picker.className = 'var-color-picker';
            picker.value = val.startsWith('#') ? val : '#4F46E5'; // Default fallback
            
            // Text representation input
            const textInput = document.createElement('input');
            textInput.type = 'text';
            textInput.className = 'var-text-input';
            textInput.value = val;

            // Sync color picker -> text input -> document CSS
            picker.addEventListener('input', (e) => {
                const newVal = e.target.value;
                textInput.value = newVal.toUpperCase();
                setCSSVariableValue(v.name, newVal);
                // Trigger chart re-render if indigo color changes
                if (v.name === '--color-electric-indigo') {
                    initializeChart(state.chartRange);
                }
            });

            // Sync text input -> color picker -> document CSS
            textInput.addEventListener('input', (e) => {
                const newVal = e.target.value;
                if (/^#[0-9A-F]{6}$/i.test(newVal)) {
                    picker.value = newVal;
                    setCSSVariableValue(v.name, newVal);
                    if (v.name === '--color-electric-indigo') {
                        initializeChart(state.chartRange);
                    }
                }
            });

            wrapperEl.appendChild(picker);
            wrapperEl.appendChild(textInput);
            groupEl.appendChild(labelEl);
            groupEl.appendChild(wrapperEl);
            variablesContainer.appendChild(groupEl);
        });
    };

    // Copying variables CSS to clipboard
    copyCSSBtn.addEventListener('click', () => {
        let cssString = ':root {\n';
        editableVariables.forEach(v => {
            cssString += `  ${v.name}: ${getCSSVariableValue(v.name)};\n`;
        });
        cssString += '}';

        navigator.clipboard.writeText(cssString).then(() => {
            const originalText = copyCSSBtn.textContent;
            copyCSSBtn.textContent = 'Copied Code!';
            setTimeout(() => {
                copyCSSBtn.textContent = originalText;
            }, 1800);
        });
    });

    // 9. TYPOGRAPHY TESTER ACTION
    fontSizeSlider.addEventListener('input', (e) => {
        const scale = e.target.value;
        fontSizeVal.textContent = `${scale}x`;
        
        // Scale elements inside tester preview area
        const head = fontPreviewArea.querySelector('.tester-h');
        const paragraph = fontPreviewArea.querySelector('.tester-p');
        const monospace = fontPreviewArea.querySelector('.tester-mono');
        
        head.style.fontSize = `${2.0 * scale}rem`;
        paragraph.style.fontSize = `${0.95 * scale}rem`;
        monospace.style.fontSize = `${0.7 * scale}rem`;
    });

    fontFamilySelect.addEventListener('change', (e) => {
        const chosenFont = e.target.value;
        const head = fontPreviewArea.querySelector('.tester-h');
        head.style.fontFamily = chosenFont;
    });

    // 10. INTERACTIVE VOICE TRANSLATOR ACTIONS
    translatorInput.addEventListener('input', (e) => {
        const rawText = e.target.value.trim();
        if (rawText === '') {
            translatorOutput.innerHTML = '<span class="placeholder-text">Translation will appear here in absolute facts...</span>';
            return;
        }

        // Apply rules for factual voice transition
        let translated = rawText.toUpperCase()
            .replace(/\bHELP\b/g, 'ENGINEER')
            .replace(/\bEASY\b/g, 'OPTIMIZED')
            .replace(/\bFAST\b/g, 'AT SUB-MILLISECOND FREQUENCY')
            .replace(/\bAWESOME\b/g, 'STRUCTURAL')
            .replace(/\bCOOL\b/g, 'RIGID')
            .replace(/\bBUSINESS\b/g, 'INFRASTRUCTURE');

        // Append fact-based coordinate metrics
        translated = `[FACTUAL_STATE: ACTIVE] — ${translated} // COORDINATION RATIO STABLE.`;
        translatorOutput.textContent = translated;
    });

    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const presetId = btn.getAttribute('data-preset');
            const data = voicePresets[presetId];
            
            if (data) {
                translatorInput.value = data.raw;
                // Trigger input event to update translation
                translatorInput.dispatchEvent(new Event('input'));
            }
        });
    });

    // 11. INITIAL RUNS
    initializeChart(state.chartRange);
    loadCSSVariablesIntoEditor();
});
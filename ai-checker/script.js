document.addEventListener('DOMContentLoaded', () => {
    const urlInput = document.getElementById('urlInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const resultsSection = document.getElementById('resultsSection');
    const loadingSection = document.getElementById('loadingSection');
    const errorMessage = document.getElementById('errorMessage');
    const breakdownGrid = document.getElementById('breakdownGrid');
    
    // Tab Elements
    const tabBtnAI = document.getElementById('tabBtnAI');
    const tabBtnSpeed = document.getElementById('tabBtnSpeed');
    const tabBtnSecurity = document.getElementById('tabBtnSecurity');
    const tabContentAI = document.getElementById('tabContentAI');
    const tabContentSpeed = document.getElementById('tabContentSpeed');
    const tabContentSecurity = document.getElementById('tabContentSecurity');

    // Speed Checker Elements
    const speedUrlInput = document.getElementById('speedUrlInput');
    const speedAnalyzeBtn = document.getElementById('speedAnalyzeBtn');
    const speedResultsSection = document.getElementById('speedResultsSection');
    const speedLoadingSection = document.getElementById('speedLoadingSection');
    const speedErrorMessage = document.getElementById('speedErrorMessage');

    const securityUrlInput = document.getElementById('securityUrlInput');
    const securityAnalyzeBtn = document.getElementById('securityAnalyzeBtn');
    const securityResultsSection = document.getElementById('securityResultsSection');
    const securityLoadingSection = document.getElementById('securityLoadingSection');
    const securityErrorMessage = document.getElementById('securityErrorMessage');
    
    // API Config (Google Cloud Run europe-west3 Frankfurt)
    const API_BASE_URL = 'https://ai-readiness-api-377331886416.europe-west3.run.app'; 
    // const API_BASE_URL = 'http://localhost:8000'; 

    // Detect current page language
    const currentLang = (document.documentElement.lang || 'en').toLowerCase().startsWith('de') ? 'de' : 'en';

    const t = window.CHECKER_I18N[currentLang];

    async function handleAnalyze() {
        let url = urlInput.value.trim();
        if (!url) {
            showError(t.enterValidUrl);
            return;
        }

        // Auto-prepend https:// if missing
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
            urlInput.value = url;
        }

        // Reset UI
        errorMessage.classList.add('hidden');
        resultsSection.classList.add('hidden');
        document.getElementById('inlineCta').classList.add('hidden');
        loadingSection.classList.remove('hidden');
        analyzeBtn.disabled = true;

        try {
            console.log('Starting analysis for:', url);
            // Propagate page language + campaign params so a logged run knows its source
            const query = new URLSearchParams({ url: url, lang: currentLang });
            const pageParams = new URLSearchParams((window.location && window.location.search) || '');
            ['utm_source', 'utm_medium', 'utm_campaign'].forEach(function (key) {
                const value = pageParams.get(key);
                if (value) query.set(key, value);
            });
            const response = await fetch(`${API_BASE_URL}/api/analyze?${query.toString()}`);
            const data = await response.json();

            if (!response.ok) {
                console.error('API Error Response:', data);
                throw new Error(localizeError(data.detail));
            }

            displayResults(data);
        } catch (err) {
            console.error('Fetch Error:', err);
            if (err.message && err.message.includes('Failed to fetch')) {
                showError(t.serviceUnavailable);
            } else {
                showError(err.message || t.genericFailed);
            }
        } finally {
            loadingSection.classList.add('hidden');
            analyzeBtn.disabled = false;
        }
    }

    // Trigger on Button Click
    analyzeBtn.addEventListener('click', handleAnalyze);

    // Tab Switching Logic
    function switchTab(tab) {
        const buttons = { ai: tabBtnAI, speed: tabBtnSpeed, security: tabBtnSecurity };
        const panels = { ai: tabContentAI, speed: tabContentSpeed, security: tabContentSecurity };
        const inputs = [urlInput, speedUrlInput, securityUrlInput];
        Object.keys(buttons).forEach(function (name) {
            if (buttons[name]) {
                buttons[name].classList.toggle('active', name === tab);
                buttons[name].setAttribute('aria-selected', name === tab ? 'true' : 'false');
            }
            if (panels[name]) panels[name].classList.toggle('hidden', name !== tab);
        });
        const target = tab === 'speed' ? speedUrlInput : tab === 'security' ? securityUrlInput : urlInput;
        if (target && !target.value) {
            const donor = inputs.find(function (el) { return el && el !== target && el.value; });
            if (donor) target.value = donor.value;
        }
    }

    if (tabBtnAI) tabBtnAI.addEventListener('click', () => switchTab('ai'));
    if (tabBtnSpeed) tabBtnSpeed.addEventListener('click', () => switchTab('speed'));
    if (tabBtnSecurity) tabBtnSecurity.addEventListener('click', () => switchTab('security'));

    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('tab') === 'security' || window.location.hash === '#security') {
        switchTab('security');
    } else if (urlParams.get('tab') === 'speed' || window.location.hash === '#speed') {
        switchTab('speed');
    }

    // Speed Analysis Handler
    async function handleSpeedAnalyze() {
        if (!speedUrlInput) return;
        let url = speedUrlInput.value.trim();
        if (!url) {
            showSpeedError(t.enterValidUrl);
            return;
        }

        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
            speedUrlInput.value = url;
        }

        if (speedErrorMessage) speedErrorMessage.classList.add('hidden');
        if (speedResultsSection) speedResultsSection.classList.add('hidden');
        if (speedLoadingSection) speedLoadingSection.classList.remove('hidden');
        if (speedAnalyzeBtn) speedAnalyzeBtn.disabled = true;

        try {
            console.log('Starting speed analysis for:', url);
            const query = new URLSearchParams({ url: url, lang: currentLang });
            const response = await fetch(`${API_BASE_URL}/api/pagespeed?${query.toString()}`);
            const data = await response.json();

            if (!response.ok) {
                throw new Error(localizeError(data.detail));
            }

            console.log('Speed analysis result received:', data);
            displaySpeedResults(data);
        } catch (err) {
            console.error('Speed Fetch Error:', err);
            showSpeedError(err.message || t.genericFailed);
        } finally {
            if (speedLoadingSection) speedLoadingSection.classList.add('hidden');
            if (speedAnalyzeBtn) speedAnalyzeBtn.disabled = false;
        }
    }

    function showSpeedError(msg) {
        if (!speedErrorMessage) return;
        speedErrorMessage.textContent = msg;
        speedErrorMessage.classList.remove('hidden');
    }

    function displaySpeedResults(data) {
        document.getElementById('speedTargetUrl').textContent = data.url;
        const scoreVal = document.getElementById('speedScoreValue');
        scoreVal.textContent = data.score;
        scoreVal.className = 'score-num ' + getTotalScoreClass(data.score);

        const badge = document.getElementById('speedVerdictBadge');
        badge.textContent = data.verdict;
        badge.className = 'verdict-badge ' + getScoreClass(data.score);

        const pBar = document.getElementById('speedProgressBar');
        if (pBar) {
            pBar.style.width = data.score + '%';
            pBar.className = 'progress-bar ' + getBgClass(data.score);
        }

        // Metrics
        const m = data.metrics || {};
        function setMetric(id, pillId, obj) {
            const el = document.getElementById(id);
            const pill = document.getElementById(pillId);
            if (!el || !obj) return;
            el.textContent = obj.display || '--';
            if (pill) {
                const status = obj.status || 'good';
                pill.textContent = (t.speed && t.speed.pills && t.speed.pills[status]) || status;
                pill.className = 'speed-status-pill status-' + status;
            }
        }

        setMetric('metricLcp', 'pillLcp', m.lcp);
        setMetric('metricFcp', 'pillFcp', m.fcp);
        setMetric('metricCls', 'pillCls', m.cls);
        setMetric('metricTbt', 'pillTbt', m.tbt);

        // Ad verdict
        const adText = document.getElementById('speedAdVerdictText');
        if (adText) adText.textContent = data.ad_risk_verdict || '';

        // Critical chains
        const chainsTitle = document.getElementById('speedChainsTitle');
        const chainsText = document.getElementById('speedChainsText');
        const chainsIcon = document.getElementById('speedChainsIcon');
        const chainsCard = document.getElementById('speedChainsCard');
        if (data.critical_chains && data.critical_chains.has_chains) {
            if (chainsTitle) chainsTitle.textContent = (t.speed && t.speed.warnChainsTitle) || 'Critical Request Chains Detected';
            if (chainsText) {
                const template = (t.speed && t.speed.warnChainsText) || 'Warning: {count} chains delay mobile initial paint by {ms}ms.';
                chainsText.textContent = template.replace('{count}', data.critical_chains.count).replace('{ms}', data.critical_chains.max_delay_ms);
            }
            if (chainsIcon) chainsIcon.textContent = '⛓️';
            if (chainsCard) chainsCard.style.background = '#ffebeb';
        } else {
            if (chainsTitle) chainsTitle.textContent = (t.speed && t.speed.cleanChainsTitle) || 'Clean Network Tree';
            if (chainsText) chainsText.textContent = (t.speed && t.speed.cleanChainsText) || 'Zero render-blocking request chains detected.';
            if (chainsIcon) chainsIcon.textContent = '🟢';
            if (chainsCard) chainsCard.style.background = '#eefbf0';
        }

        // Opportunities
        const oppsList = document.getElementById('speedOppsList');
        if (oppsList) {
            oppsList.innerHTML = '';
            if (data.opportunities && data.opportunities.length > 0) {
                data.opportunities.forEach(opp => {
                    const row = document.createElement('div');
                    row.className = 'speed-opp-item';
                    row.innerHTML = `<span class="speed-opp-title">${escapeHtml(opp.title)}</span><span class="speed-opp-savings">${escapeHtml(opp.savings)}</span>`;
                    oppsList.appendChild(row);
                });
            } else {
                oppsList.innerHTML = `<div style="font-size:0.85rem; opacity:0.8;">${(t.speed && t.speed.noOpps) || 'No major render-blocking bottlenecks detected.'}</div>`;
            }
        }

        if (speedResultsSection) speedResultsSection.classList.remove('hidden');
    }

    const SECURITY_GRADE_WIDTH = {
        'A+': 100, 'A': 96, 'A-': 90,
        'B+': 84, 'B': 78, 'B-': 70,
        'C+': 64, 'C': 55, 'C-': 48,
        'D+': 42, 'D': 35, 'D-': 28,
        'F': 12
    };

    function mozillaReportUrl(data) {
        const fallback = 'https://developer.mozilla.org/en-US/observatory/analyze?host=' + encodeURIComponent(data.host || '');
        try {
            const parsed = new URL(data.details_url || '');
            const host = parsed.hostname;
            if (parsed.protocol === 'https:' && (host === 'developer.mozilla.org' || host.endsWith('.mozilla.org') || host.endsWith('.mozilla.net'))) {
                return data.details_url;
            }
        } catch (e) { /* keep the fallback */ }
        return fallback;
    }

    function handleSecurityAnalyze() {
        if (!securityUrlInput) return;
        let url = securityUrlInput.value.trim();
        if (!url) {
            showSecurityError(t.enterValidUrl);
            return;
        }
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
            securityUrlInput.value = url;
        }
        if (securityErrorMessage) securityErrorMessage.classList.add('hidden');
        if (securityResultsSection) securityResultsSection.classList.add('hidden');
        if (securityLoadingSection) securityLoadingSection.classList.remove('hidden');
        if (securityAnalyzeBtn) securityAnalyzeBtn.disabled = true;
        const query = new URLSearchParams({ url: url, lang: currentLang });
        fetch(`${API_BASE_URL}/api/security?${query.toString()}`)
            .then(function (response) { return response.json().then(function (data) { return { ok: response.ok, data: data }; }); })
            .then(function (result) {
                if (!result.ok) throw new Error(localizeError(result.data && result.data.detail));
                displaySecurityResults(result.data);
            })
            .catch(function (err) {
                showSecurityError(err.message || t.genericFailed);
            })
            .finally(function () {
                if (securityLoadingSection) securityLoadingSection.classList.add('hidden');
                if (securityAnalyzeBtn) securityAnalyzeBtn.disabled = false;
            });
    }

    function showSecurityError(msg) {
        if (!securityErrorMessage) return;
        securityErrorMessage.textContent = msg;
        securityErrorMessage.classList.remove('hidden');
    }

    function displaySecurityResults(data) {
        const copy = t.security || {};
        const grade = data.grade || '–';
        const width = SECURITY_GRADE_WIDTH[data.grade] || 0;
        const gradeEl = document.getElementById('securityGradeValue');
        if (gradeEl) {
            gradeEl.textContent = grade;
            gradeEl.className = 'score-num ' + (data.grade ? getTotalScoreClass(width) : '');
        }
        const verdictLabels = {
            'Optimal': t.verdicts.optimal,
            'Needs Improvement': t.verdicts.needsImprovement,
            'Critical': t.verdicts.critical
        };
        const badge = document.getElementById('securityVerdictBadge');
        if (badge) {
            badge.textContent = verdictLabels[data.verdict] || data.verdict || '';
            badge.className = 'verdict-badge ' + (data.grade ? getBgClass(width) : 'bg-mid');
        }
        const bar = document.getElementById('securityProgressBar');
        if (bar) {
            bar.style.width = width + '%';
            bar.className = 'progress-bar ' + (data.grade ? getBgClass(width) : 'bg-mid');
        }
        const target = document.getElementById('securityTargetUrl');
        if (target) target.textContent = data.url || '';

        const note = document.getElementById('securityGradeNote');
        if (note) {
            if (!data.grade) note.textContent = copy.gradeUnavailable || '';
            else if (data.verdict && data.verdict !== 'Optimal' && !(data.gaps || []).length) note.textContent = copy.mozillaBelow || '';
            else note.textContent = '';
        }

        const title = document.getElementById('securityGapsTitle');
        const list = document.getElementById('securityGapsList');
        const gaps = data.gaps || [];
        if (title) title.textContent = gaps.length ? (copy.gapsTitle || '') : (copy.allGoodTitle || '');
        if (list) {
            list.innerHTML = '';
            if (!gaps.length) {
                const row = document.createElement('div');
                row.className = 'security-gap-detail';
                row.textContent = copy.allGood || '';
                list.appendChild(row);
            } else {
                gaps.forEach(function (gap) {
                    const text = ((copy.checks || {})[gap.id] || {})[gap.status] || {};
                    const row = document.createElement('div');
                    row.className = 'security-gap';
                    const name = document.createElement('div');
                    name.className = 'security-gap-title';
                    name.textContent = text.title || gap.id;
                    const detail = document.createElement('div');
                    detail.className = 'security-gap-detail';
                    detail.textContent = text.detail || '';
                    row.appendChild(name);
                    row.appendChild(detail);
                    list.appendChild(row);
                });
            }
        }

        const report = document.getElementById('securityDetailsLink');
        if (report) {
            report.href = mozillaReportUrl(data);
            report.textContent = copy.reportLink || report.textContent;
        }

        const cta = document.getElementById('securityCtaBlock');
        if (cta) cta.classList.toggle('hidden', data.verdict === 'Optimal');

        if (securityResultsSection) {
            securityResultsSection.classList.remove('hidden');
            securityResultsSection.scrollIntoView({ behavior: 'smooth' });
        }
    }

    if (securityAnalyzeBtn) securityAnalyzeBtn.addEventListener('click', handleSecurityAnalyze);
    if (securityUrlInput) {
        securityUrlInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSecurityAnalyze();
            }
        });
    }

    if (speedAnalyzeBtn) speedAnalyzeBtn.addEventListener('click', handleSpeedAnalyze);
    if (speedUrlInput) {
        speedUrlInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                handleSpeedAnalyze();
            }
        });
    }

    // 🐛 Fix: Trigger on Enter keypress
    urlInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAnalyze();
        }
    });

    // Close any open check popovers on click outside
    document.addEventListener('click', () => {
        document.querySelectorAll('.check-explain-wrap.is-active').forEach((w) => {
            w.classList.remove('is-active');
            const btn = w.querySelector('.check-explain-toggle');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        });
    });

    function displayResults(data) {
        // Top section
        document.getElementById('targetUrl').textContent = data.url;
        const scoreVal = document.getElementById('scoreValue');
        // Below 100 when a check could not be verified: show "80/80", never a scaled-up 100
        const maxScore = data.max_score || 100;
        const share = Math.floor(data.score * 100 / maxScore);
        scoreVal.textContent = maxScore === 100 ? data.score : `${data.score}/${maxScore}`;

        // Color coding score
        scoreVal.className = 'score-num ' + getTotalScoreClass(share);
        
        const verdictBadge = document.getElementById('verdictBadge');
        // Backend owns the thresholds (>=90 Optimal, >=70 Needs Improvement):
        // localize its verdict instead of re-deriving it from the score here.
        const verdictLabels = {
            'Optimal': t.verdicts.optimal,
            'Needs Improvement': t.verdicts.needsImprovement,
            'Critical': t.verdicts.critical,
            'Incomplete': t.verdicts.incomplete
        };
        const verdictText = verdictLabels[data.verdict] || data.verdict;

        verdictBadge.textContent = verdictText;
        verdictBadge.className = 'verdict-badge ' + (data.verdict === 'Incomplete' ? 'bg-mid' : getBgClass(share));

        // Progress bar
        const progressBar = document.getElementById('progressBar');
        progressBar.style.width = data.score + '%';
        progressBar.className = 'progress-bar ' + getBgClass(share);

        // Warnings above the cards: score cap first, then JavaScript rendering
        resultsSection.querySelectorAll('.csr-warning').forEach(function (el) { el.remove(); });
        [t.capped[data.cap_reason], data.is_csr ? t.csrWarning : null].filter(Boolean).forEach(function (text) {
            const warning = document.createElement('div');
            warning.className = 'csr-warning';
            warning.textContent = text;
            resultsSection.insertBefore(warning, breakdownGrid);
        });

        // CSR explainer block
        const csrExplainer = document.getElementById('csrExplainer');
        if (data.is_csr) {
            csrExplainer.classList.remove('hidden');
        } else {
            csrExplainer.classList.add('hidden');
        }

        // Grid
        breakdownGrid.innerHTML = '';
        const keys = Object.keys(data.breakdown);
        keys.forEach(key => {
            const check = data.breakdown[key];
            const card = createCheckCard(key, check);
            breakdownGrid.appendChild(card);
        });

        renderInfo(data.info || []);

        const localeString = currentLang === 'de' ? 'de-DE' : 'en-US';
        document.getElementById('checkedAt').textContent = new Date(data.checked_at).toLocaleString(localeString);

        // Show inline CTA always after analysis
        document.getElementById('inlineCta').classList.remove('hidden');

        // Show bottom CTA block whenever any check is not full.
        // Score alone can no longer hide gaps (score is a plain sum of all checks),
        // but a 100/-near-100 site with one gap still deserves the fix-it CTA.
        const ctaBlock = document.getElementById('ctaBlock');
        if (ctaBlock) {
            const hasGaps = Object.values(data.breakdown).some(function (check) {
                return check.points < check.max;
            });
            if (hasGaps) {
                ctaBlock.classList.remove('hidden');
            } else {
                ctaBlock.classList.add('hidden');
            }
        }

        resultsSection.classList.remove('hidden');
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Escape API/i18n-provided text before injecting it into innerHTML
    // (explanation strings legitimately contain <main>, <article>, "quotes").
    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, function (ch) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
        });
    }

    function fill(template, params) {
        return template.replace(/\{(\w+)\}/g, function (match, key) {
            return params && params[key] !== undefined ? String(params[key]) : match;
        });
    }

    // The API answers in English; known errors get a localized text.
    function localizeError(detail) {
        if (typeof detail !== 'string') return t.genericFailed;
        if (detail.includes('blocked our automated check')) return t.errors.blocked;
        if (detail.includes('Could not reach website')) return t.errors.unreachable;
        if (detail.includes('Only public')) return t.errors.notPublic;
        if (detail.includes('Too many checks')) return t.errors.tooMany;
        if (detail.includes('PageSpeed')) return t.errors.speedFailed;
        return t.genericFailed;
    }

    // Notes that never change the score
    function renderInfo(notes) {
        const old = document.getElementById('infoNotes');
        if (old) old.remove();
        const known = notes.filter(function (note) { return (t.info[note.id] || {})[note.code]; });
        if (!known.length) return;
        const box = document.createElement('div');
        box.id = 'infoNotes';
        box.className = 'info-notes';
        const title = document.createElement('div');
        title.className = 'info-notes-title';
        title.textContent = t.infoTitle;
        const list = document.createElement('ul');
        known.forEach(function (note) {
            const item = document.createElement('li');
            item.textContent = fill(t.info[note.id][note.code], note.params);
            list.appendChild(item);
        });
        box.append(title, list);
        breakdownGrid.after(box);
    }

    function createCheckCard(id, check) {
        const card = document.createElement('div');
        card.className = 'check-card';
        
        const scorePercentage = (check.points / check.max) * 100;
        const scoreClass = getScoreClass(scorePercentage);

        // Unknown ids or codes fall back to the English text of the API
        const texts = t.checks[id] || {};
        const [detail, tip] = (texts.codes || {})[check.code] || [check.detail, check.recommendation];
        const params = Object.assign({}, check.params);
        if (params.missing) {
            params.missing = params.missing.split(', ').map(name => t.structureParts[name] || name).join(', ');
        }
        const localizedTitle = escapeHtml(texts.title || formatTitle(id));
        const localizedDetail = escapeHtml(fill(detail || '', params));
        const localizedRec = tip ? escapeHtml(fill(tip, params)) : null;

        // Short "what it means / how to fix" tooltip popover.
        // Floats above the button on hover/tap without changing card height or stretching grid.
        const explanation = texts.what ? texts : null;
        const explainHtml = explanation ? `
                <div class="check-explain-wrap">
                    <button type="button" class="check-explain-toggle" aria-expanded="false" aria-label="${t.explainToggle}">
                        ${t.explainToggle} <span class="explain-icon">ⓘ</span>
                    </button>
                    <div class="check-explain-popover" role="tooltip">
                        <div class="check-explain-row">
                            <span class="check-explain-label">${t.explainWhat}</span>
                            <div class="check-explain-text">${escapeHtml(explanation.what)}</div>
                        </div>
                        <div class="check-explain-row">
                            <span class="check-explain-label">${t.explainFix}</span>
                            <div class="check-explain-text">${escapeHtml(explanation.fix)}</div>
                        </div>
                    </div>
                </div>` : '';

        card.innerHTML = `
            <div class="check-info">
                <div class="check-title">${localizedTitle}</div>
                <div class="check-detail">${localizedDetail}</div>
                ${localizedRec ? `<div class="check-recommendation">💡 ${localizedRec}</div>` : ''}
                ${explainHtml}
            </div>
            <div class="check-points ${scoreClass}">
                ${check.points === check.max ? '✅' : `${Math.round(check.points)}/${check.max}`}
            </div>
        `;

        const explainWrap = card.querySelector('.check-explain-wrap');
        if (explainWrap) {
            const toggleBtn = explainWrap.querySelector('.check-explain-toggle');
            let fired = false;

            function trackOpen() {
                if (!fired && typeof gtag === 'function') {
                    fired = true;
                    gtag('event', 'check_explain_open', {
                        check: id,
                        page_language: document.documentElement.lang || 'en'
                    });
                }
            }

            // Desktop hover tracking
            explainWrap.addEventListener('mouseenter', trackOpen);

            // Mobile/click toggle
            toggleBtn.addEventListener('click', function (e) {
                e.stopPropagation();
                // Close other open popovers
                document.querySelectorAll('.check-explain-wrap.is-active').forEach(function (w) {
                    if (w !== explainWrap) {
                        w.classList.remove('is-active');
                        const b = w.querySelector('.check-explain-toggle');
                        if (b) b.setAttribute('aria-expanded', 'false');
                    }
                });
                const isOpen = explainWrap.classList.toggle('is-active');
                toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
                if (isOpen) trackOpen();
            });
        }

        return card;
    }

    function formatTitle(str) {
        return str.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    }

    function getScoreClass(score) {
        if (score >= 80) return 'score-high';
        if (score >= 50) return 'score-mid';
        return 'score-low';
    }

    // Total-score bands mirror the backend verdict thresholds (>=90 / >=70).
    function getTotalScoreClass(score) {
        if (score >= 90) return 'score-high';
        if (score >= 70) return 'score-mid';
        return 'score-low';
    }

    function getBgClass(score) {
        if (score >= 90) return 'bg-high';
        if (score >= 70) return 'bg-mid';
        return 'bg-low';
    }

    function showError(msg) {
        errorMessage.textContent = msg;
        errorMessage.classList.remove('hidden');
    }

    document.querySelectorAll('.faq-q').forEach(function(q) {
        q.addEventListener('click', function() {
            var item = q.closest('.faq-item');
            var isOpen = item.classList.toggle('open');
            if (isOpen && typeof gtag === 'function') {
                gtag('event', 'faq_open', {
                    question: q.textContent.trim().substring(0, 60),
                    page_language: document.documentElement.lang || 'en'
                });
            }
        });
    });
});

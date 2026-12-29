/* Texts of the checker page, EN + DE. Logic lives in script.js.
   checks.<id>.codes.<code> = [detail, tip]; {placeholders} are filled from check.params. */
window.CHECKER_I18N = {
    en: {
        enterValidUrl: 'Please enter a valid URL',
        serviceUnavailable: 'Analysis service is temporarily unavailable. Please try again in a moment.',
        genericFailed: 'Analysis failed. Make sure the URL is accessible.',
        errors: {
            blocked: 'This website blocks automated checks, so we cannot score it. Try another page of the site.',
            unreachable: 'Could not reach this website. Please check the address.',
            notPublic: 'Only public websites can be checked.',
            tooMany: 'Too many checks from your network. Please try again in a few minutes.',
            speedFailed: 'Google PageSpeed could not test this page. Please check the address and try again.'
        },
        csrWarning: '⚠ The main content is built by JavaScript. Google can render it, but many other AI crawlers read only the HTML they receive.',
        capped: {
            noindex: '⚠ This page is blocked from search with noindex. The score cannot exceed 40 until that is fixed.',
            googlebot_blocked: '⚠ robots.txt blocks Googlebot for this page. The score cannot exceed 40 until that is fixed.'
        },
        verdicts: { optimal: 'Optimal', needsImprovement: 'Needs Improvement', critical: 'Critical', incomplete: 'Not fully checked' },
        structureParts: { title: 'title', description: 'description', h1: 'main heading (H1)', h2: 'subheadings (H2)', lang: 'language (lang)' },
        explainToggle: 'What is this? How to fix it',
        explainWhat: 'What it means',
        explainFix: 'How to fix',
        checks: {
            indexability: {
                title: 'Open for Search',
                what: 'Whether Google may index the page and use its text. AI Overviews and AI Mode only use pages that are indexed and allowed to show a snippet.',
                fix: 'Remove noindex and nosnippet from the robots meta tag or the X-Robots-Tag header, if the page should be found.',
                codes: {
                    ok: ['The page may be indexed and quoted'],
                    noindex: ['The page is blocked from search (noindex)', 'Remove noindex if this page should be found'],
                    nosnippet: ['Google may not use the text of this page (nosnippet)', 'Remove nosnippet to be eligible for AI answers']
                }
            },
            search_bots: {
                title: 'AI Search Crawlers',
                what: 'Whether robots.txt lets in the crawlers behind Google, Bing, ChatGPT search, Claude and Perplexity.',
                fix: 'Remove the Disallow rules for the listed crawlers. You can keep blocking training crawlers such as GPTBot, that costs no points here.',
                codes: {
                    ok: ['Google, Bing, ChatGPT search, Claude and Perplexity are allowed'],
                    blocked: ['Blocked: {bots}', 'Allow these crawlers in robots.txt']
                }
            },
            text_in_html: {
                title: 'Text Readable Without JavaScript',
                what: 'Whether the main text is already in the HTML. Google can run JavaScript, many other AI crawlers read only the HTML.',
                fix: 'Deliver the main text from the server (SSR, static pages or prerendering). There is no ideal word count, we only check that real text exists.',
                codes: {
                    ok: ['{words} words found in the HTML'],
                    thin: ['Only {words} words found in the HTML', 'Put the key facts about your offer into the page text'],
                    js_rendered: ['Only {words} words in the HTML, the rest is built by JavaScript', 'Deliver the main text directly in the HTML'],
                    empty: ['Only {words} words found in the HTML', 'Put the key facts about your offer into the page text']
                }
            },
            images: {
                title: 'Images',
                what: 'AI answers and Google Lens can show your images. Crawlers need a normal image address and use the alt text to understand the picture.',
                fix: 'Use <img src="..."> with a short description in alt, and set og:image as the main photo. Purely decorative images may keep an empty alt.',
                codes: {
                    ok: ['{crawlable} images findable, main photo set'],
                    none: ['No images found in the HTML', 'Add relevant photos as normal <img> elements'],
                    hidden: ['{hidden} of {total} images have no normal address', 'Give lazy-loaded images a real src address too'],
                    alt: ['{without_alt} of {crawlable} images have no alt text', 'Please check: product and content photos need a description'],
                    preferred: ['{crawlable} images findable, no main photo set', 'Set the main photo of the page with og:image']
                }
            },
            structure: {
                title: 'Page Structure',
                what: 'Title, description, headings and language tell people and machines what the page is about.',
                fix: 'Add a clear title, a meta description, one main heading (H1), subheadings (H2) and the lang attribute.',
                codes: {
                    ok: ['Title, description, headings and language are set'],
                    missing: ['Missing: {missing}', 'Add these basics to the page']
                }
            },
            schema_org: {
                title: 'Structured Data (Schema.org)',
                what: 'Machine-readable facts about your company, products or articles. Not required for AI answers, but it helps with rich results in Google.',
                fix: 'Add JSON-LD that matches the visible content. Local companies: LocalBusiness with address and opening hours.',
                codes: {
                    ok: ['Found: {types}'],
                    microdata: ['Found as Microdata'],
                    missing: ['No structured data found', 'Describe your company or product with JSON-LD']
                }
            },
            sitemap: {
                title: 'XML Sitemap',
                what: 'A sitemap helps crawlers discover all pages of your website.',
                fix: 'Publish /sitemap.xml and add a "Sitemap:" line to robots.txt.',
                codes: {
                    ok: ['Sitemap found'],
                    missing: ['No sitemap found', 'Publish a sitemap.xml and link it in robots.txt']
                }
            },
            performance: {
                title: 'Server Response',
                what: 'How fast your server answers one request, measured once from Frankfurt. Good is up to 800 ms.',
                fix: 'Use page caching or a CDN. The "Mobile UX & Speed" tab shows the full loading time.',
                codes: {
                    ok: ['Answered in {ms} ms'],
                    slow: ['Answered in {ms} ms, good is up to 800 ms', 'Speed up the server response, for example with caching']
                }
            }
        },
        infoTitle: 'Good to know (no effect on the score)',
        info: {
            training_bots: {
                allowed: 'AI training crawlers (GPTBot, ClaudeBot and others) are allowed. That is your choice.',
                blocked: 'AI training crawlers are blocked: {bots}. That is your choice and does not affect search.'
            },
            google_extended: { blocked: 'Google-Extended is blocked. This affects training and answers in the Gemini app, not Google Search.' },
            content_signals: { found: 'Content signals in robots.txt: {signals}.' },
            llms_txt: {
                found: 'llms.txt found. Google Search does not use it, other services may.',
                missing: 'No llms.txt. That is fine: Google Search does not use it.'
            },
            markdown: {
                found: 'A Markdown version is available. Google Search does not need it.',
                missing: 'No Markdown version. That is fine: Google Search does not need it.'
            },
            agent_controls: {
                ok: 'Buttons and links have names that AI agents and screen readers can read.',
                unnamed: '{count} buttons or links have no readable name. AI agents and screen readers cannot tell what they do.'
            },
            robots_unavailable: { unverified: 'robots.txt did not answer, so crawler access could not be checked and is not in the score.' },
            consent_wall: { unverified: 'A cookie banner hides the content, so the text could not be checked and is not in the score.' }
        },
        speed: {
            cleanChainsTitle: 'Clean Network Tree',
            cleanChainsText: 'Zero render-blocking request chains detected. Initial paint is not delayed by chained external fonts or CSS.',
            warnChainsTitle: 'Critical Request Chains Detected',
            warnChainsText: 'Warning: Render-blocking chains found, delaying initial render by {ms}ms. Unoptimized web fonts or cascading stylesheets block mobile users.',
            noOpps: 'Great job! No major render-blocking bottlenecks detected by Lighthouse.',
            pills: { good: 'Good', needs_improvement: 'Needs Work', poor: 'Poor' }
        },
        security: {
            gapsTitle: 'What can happen',
            allGoodTitle: 'Nothing in this list is open',
            allGood: 'The lock stays on, outside code is limited, and the page cannot be wrapped in a fake page. Files, the leaving address, the camera and the location are closed too.',
            gradeUnavailable: 'No letter this time. The list below still comes from the site itself.',
            mozillaBelow: 'The letter is below A. The list is what to fix.',
            checks: {
                hsts: {
                    missing: { title: 'The lock is not remembered', detail: 'The site can open with a lock today. The browser is not told to keep it. On cafe wifi, the first visit from an old link can go out in the open, and a name or phone number in that visit can be read.' },
                    weak: { title: 'The lock is only remembered for a short time', detail: 'After a few months the browser forgets. An old link can open the unprotected visit again.' }
                },
                csp: {
                    missing: { title: 'Code from other companies can run on your page', detail: 'There is no list of what is allowed. A chat box or an ad can read the form before the message reaches you.' },
                    weak: { title: 'Outside code is still allowed through', detail: 'A rule exists, but it still lets in code you did not name. That code can read the form.' }
                },
                framing: {
                    missing: { title: 'Your buttons can sit inside a fake page', detail: 'Someone can show your real page inside theirs and catch the click. The customer thinks they pressed your button. They pressed the other page.' }
                },
                nosniff: {
                    missing: { title: 'A file can open as live code', detail: 'The browser is allowed to guess. A picture or a download can then run on the page and see the form the customer is filling in.' }
                },
                referrer: {
                    missing: { title: 'The page they were on can follow them out', detail: 'When a customer clicks away, the address can go with them. An offer, a name or a code in that address reaches the next site.' },
                    weak: { title: 'The full page address is handed to the next site', detail: 'The current rule sends the complete address, offer and all, to every site the customer opens next.' }
                },
                permissions: {
                    missing: { title: 'The page can ask for the camera, the microphone and the location', detail: 'Nothing turns those questions off. A box from another company on your page can ask the customer where they are, or for the camera.' }
                }
            }
        }
    },
    de: {
        enterValidUrl: 'Bitte geben Sie eine gültige URL ein',
        serviceUnavailable: 'Der Analysedienst ist vorübergehend nicht erreichbar. Bitte versuchen Sie es gleich erneut.',
        genericFailed: 'Analyse fehlgeschlagen. Bitte prüfen Sie, ob die URL öffentlich erreichbar ist.',
        errors: {
            blocked: 'Diese Website blockiert automatische Prüfungen, deshalb gibt es keine Bewertung. Versuchen Sie eine andere Seite der Website.',
            unreachable: 'Diese Website ist nicht erreichbar. Bitte prüfen Sie die Adresse.',
            notPublic: 'Nur öffentliche Websites können geprüft werden.',
            tooMany: 'Zu viele Prüfungen aus Ihrem Netzwerk. Bitte versuchen Sie es in ein paar Minuten erneut.',
            speedFailed: 'Google PageSpeed konnte diese Seite nicht testen. Bitte prüfen Sie die Adresse und versuchen Sie es erneut.'
        },
        csrWarning: '⚠ Der Hauptinhalt wird erst durch JavaScript erzeugt. Google kann das verarbeiten, viele andere KI-Crawler lesen nur das ausgelieferte HTML.',
        capped: {
            noindex: '⚠ Diese Seite ist mit noindex für die Suche gesperrt. Bis das behoben ist, sind höchstens 40 Punkte möglich.',
            googlebot_blocked: '⚠ Die robots.txt sperrt den Googlebot für diese Seite. Bis das behoben ist, sind höchstens 40 Punkte möglich.'
        },
        verdicts: { optimal: 'Optimal', needsImprovement: 'Verbesserungswürdig', critical: 'Kritisch', incomplete: 'Nicht vollständig geprüft' },
        structureParts: { title: 'Titel', description: 'Beschreibung', h1: 'Hauptüberschrift (H1)', h2: 'Zwischenüberschriften (H2)', lang: 'Sprache (lang)' },
        explainToggle: 'Was ist das? So beheben',
        explainWhat: 'Was es bedeutet',
        explainFix: 'So beheben',
        checks: {
            indexability: {
                title: 'Für die Suche freigegeben',
                what: 'Ob Google die Seite indexieren und ihren Text verwenden darf. AI Overviews und AI Mode nutzen nur Seiten, die indexiert sind und ein Snippet zeigen dürfen.',
                fix: 'Entfernen Sie noindex und nosnippet aus dem Robots-Meta-Tag oder dem X-Robots-Tag-Header, wenn die Seite gefunden werden soll.',
                codes: {
                    ok: ['Die Seite darf indexiert und zitiert werden'],
                    noindex: ['Die Seite ist für die Suche gesperrt (noindex)', 'Entfernen Sie noindex, wenn die Seite gefunden werden soll'],
                    nosnippet: ['Google darf den Text dieser Seite nicht verwenden (nosnippet)', 'Entfernen Sie nosnippet, um in KI-Antworten erscheinen zu können']
                }
            },
            search_bots: {
                title: 'Crawler der KI-Suche',
                what: 'Ob die robots.txt die Crawler von Google, Bing, ChatGPT-Suche, Claude und Perplexity zulässt.',
                fix: 'Entfernen Sie die Disallow-Regeln für die genannten Crawler. Trainings-Crawler wie GPTBot dürfen gesperrt bleiben, das kostet hier keine Punkte.',
                codes: {
                    ok: ['Google, Bing, ChatGPT-Suche, Claude und Perplexity sind zugelassen'],
                    blocked: ['Gesperrt: {bots}', 'Lassen Sie diese Crawler in der robots.txt zu']
                }
            },
            text_in_html: {
                title: 'Text ohne JavaScript lesbar',
                what: 'Ob der Haupttext bereits im HTML steht. Google kann JavaScript ausführen, viele andere KI-Crawler lesen nur das HTML.',
                fix: 'Liefern Sie den Haupttext direkt vom Server aus (SSR, statische Seiten oder Prerendering). Eine ideale Wortzahl gibt es nicht, wir prüfen nur, ob echter Text vorhanden ist.',
                codes: {
                    ok: ['{words} Wörter im HTML gefunden'],
                    thin: ['Nur {words} Wörter im HTML gefunden', 'Nennen Sie die wichtigsten Fakten zu Ihrem Angebot im Seitentext'],
                    js_rendered: ['Nur {words} Wörter im HTML, der Rest entsteht durch JavaScript', 'Liefern Sie den Haupttext direkt im HTML aus'],
                    empty: ['Nur {words} Wörter im HTML gefunden', 'Nennen Sie die wichtigsten Fakten zu Ihrem Angebot im Seitentext']
                }
            },
            images: {
                title: 'Bilder',
                what: 'KI-Antworten und Google Lens können Ihre Bilder zeigen. Crawler brauchen eine normale Bildadresse und nutzen den Alt-Text, um das Motiv zu verstehen.',
                fix: 'Verwenden Sie <img src="..."> mit einer kurzen Beschreibung im Alt-Text und setzen Sie og:image als Hauptbild. Rein dekorative Bilder dürfen einen leeren Alt-Text haben.',
                codes: {
                    ok: ['{crawlable} Bilder auffindbar, Hauptbild gesetzt'],
                    none: ['Keine Bilder im HTML gefunden', 'Binden Sie passende Fotos als normale <img>-Elemente ein'],
                    hidden: ['{hidden} von {total} Bildern haben keine normale Adresse', 'Geben Sie auch nachgeladenen Bildern eine echte src-Adresse'],
                    alt: ['{without_alt} von {crawlable} Bildern haben keinen Alt-Text', 'Bitte prüfen: Produkt- und Inhaltsfotos brauchen eine Beschreibung'],
                    preferred: ['{crawlable} Bilder auffindbar, kein Hauptbild gesetzt', 'Legen Sie das Hauptbild der Seite mit og:image fest']
                }
            },
            structure: {
                title: 'Seitenstruktur',
                what: 'Titel, Beschreibung, Überschriften und Sprache zeigen Menschen und Maschinen, worum es auf der Seite geht.',
                fix: 'Ergänzen Sie einen klaren Titel, eine Meta-Beschreibung, eine Hauptüberschrift (H1), Zwischenüberschriften (H2) und das lang-Attribut.',
                codes: {
                    ok: ['Titel, Beschreibung, Überschriften und Sprache sind gesetzt'],
                    missing: ['Es fehlt: {missing}', 'Ergänzen Sie diese Grundlagen auf der Seite']
                }
            },
            schema_org: {
                title: 'Strukturierte Daten (Schema.org)',
                what: 'Maschinenlesbare Fakten zu Unternehmen, Produkten oder Artikeln. Für KI-Antworten nicht erforderlich, aber hilfreich für Rich Results bei Google.',
                fix: 'Ergänzen Sie JSON-LD passend zum sichtbaren Inhalt. Lokale Unternehmen: LocalBusiness mit Adresse und Öffnungszeiten.',
                codes: {
                    ok: ['Gefunden: {types}'],
                    microdata: ['Als Microdata gefunden'],
                    missing: ['Keine strukturierten Daten gefunden', 'Beschreiben Sie Ihr Unternehmen oder Produkt mit JSON-LD']
                }
            },
            sitemap: {
                title: 'XML-Sitemap',
                what: 'Eine Sitemap hilft Crawlern, alle Seiten Ihrer Website zu entdecken.',
                fix: 'Veröffentlichen Sie /sitemap.xml und ergänzen Sie in der robots.txt eine Zeile "Sitemap:".',
                codes: {
                    ok: ['Sitemap gefunden'],
                    missing: ['Keine Sitemap gefunden', 'Veröffentlichen Sie eine sitemap.xml und verlinken Sie sie in der robots.txt']
                }
            },
            performance: {
                title: 'Serverantwort',
                what: 'Wie schnell Ihr Server eine Anfrage beantwortet, einmal gemessen aus Frankfurt. Gut sind bis zu 800 ms.',
                fix: 'Nutzen Sie Seiten-Caching oder ein CDN. Die gesamte Ladezeit zeigt der Reiter "Mobile UX & Ladezeit".',
                codes: {
                    ok: ['Antwort nach {ms} ms'],
                    slow: ['Antwort nach {ms} ms, gut sind bis zu 800 ms', 'Beschleunigen Sie die Serverantwort, zum Beispiel mit Caching']
                }
            }
        },
        infoTitle: 'Gut zu wissen (ohne Einfluss auf den Score)',
        info: {
            training_bots: {
                allowed: 'KI-Trainings-Crawler (GPTBot, ClaudeBot und andere) sind zugelassen. Das ist Ihre Entscheidung.',
                blocked: 'KI-Trainings-Crawler sind gesperrt: {bots}. Das ist Ihre Entscheidung und wirkt sich nicht auf die Suche aus.'
            },
            google_extended: { blocked: 'Google-Extended ist gesperrt. Das betrifft Training und Antworten in der Gemini-App, nicht die Google-Suche.' },
            content_signals: { found: 'Content Signals in der robots.txt: {signals}.' },
            llms_txt: {
                found: 'llms.txt gefunden. Die Google-Suche nutzt sie nicht, andere Dienste möglicherweise schon.',
                missing: 'Keine llms.txt. Das ist in Ordnung: Die Google-Suche nutzt sie nicht.'
            },
            markdown: {
                found: 'Eine Markdown-Version ist vorhanden. Die Google-Suche braucht sie nicht.',
                missing: 'Keine Markdown-Version. Das ist in Ordnung: Die Google-Suche braucht sie nicht.'
            },
            agent_controls: {
                ok: 'Buttons und Links haben Namen, die KI-Agenten und Screenreader lesen können.',
                unnamed: '{count} Buttons oder Links haben keinen lesbaren Namen. KI-Agenten und Screenreader erkennen ihre Funktion nicht.'
            },
            robots_unavailable: { unverified: 'Die robots.txt hat nicht geantwortet. Der Crawler-Zugang konnte nicht geprüft werden und fließt nicht in den Score ein.' },
            consent_wall: { unverified: 'Ein Cookie-Banner verdeckt den Inhalt. Der Text konnte nicht geprüft werden und fließt nicht in den Score ein.' }
        },
        speed: {
            cleanChainsTitle: 'Sauberer Netzwerk-Baum',
            cleanChainsText: 'Keine render-blockierenden Anfrageketten erkannt. Die initiale Anzeige wird nicht durch verkettete externe Schriften oder CSS verzögert.',
            warnChainsTitle: 'Kritische Anfrageketten erkannt',
            warnChainsText: 'Warnung: Blockierende Anfrageketten verzögern die Anzeige um {ms}ms. Externe Google Fonts oder kaskadierende Stylesheets blockieren mobile Nutzer.',
            noOpps: 'Hervorragend! Keine größeren Render-Engpässe von Lighthouse festgestellt.',
            pills: { good: 'Gut', needs_improvement: 'Verbessern', poor: 'Kritisch' }
        },
        security: {
            gapsTitle: 'Was passieren kann',
            allGoodTitle: 'Hier ist nichts offen',
            allGood: 'Das Schloss bleibt an, fremder Code ist begrenzt, und die Seite lässt sich nicht in eine falsche Seite packen. Dateien, die Adresse beim Verlassen, Kamera und Standort sind ebenfalls zu.',
            gradeUnavailable: 'Diesmal keine Note. Die Liste unten stammt trotzdem von der Website selbst.',
            mozillaBelow: 'Die Note liegt unter A. Die Liste ist das, was zu richten ist.',
            checks: {
                hsts: {
                    missing: { title: 'Das Schloss wird nicht gemerkt', detail: 'Die Seite kann heute mit Schloss öffnen. Der Browser bekommt nicht gesagt, dass er es behalten soll. Im Café-WLAN kann der erste Klick über einen alten Link offen rausgehen, und ein Name oder eine Telefonnummer in diesem Besuch kann mitgelesen werden.' },
                    weak: { title: 'Das Schloss wird nur kurz gemerkt', detail: 'Nach ein paar Monaten vergisst der Browser es. Ein alter Link kann den ungeschützten Besuch wieder öffnen.' }
                },
                csp: {
                    missing: { title: 'Code von anderen Firmen darf auf Ihrer Seite laufen', detail: 'Es gibt keine Liste, was erlaubt ist. Ein Chat-Fenster oder eine Anzeige kann das Formular lesen, bevor die Nachricht bei Ihnen ankommt.' },
                    weak: { title: 'Fremder Code kommt trotzdem durch', detail: 'Eine Regel steht da, lässt aber Code durch, den Sie nicht genannt haben. Dieser Code kann das Formular lesen.' }
                },
                framing: {
                    missing: { title: 'Ihre Buttons können in einer falschen Seite stecken', detail: 'Jemand kann Ihre echte Seite in seiner eigenen zeigen und den Klick abfangen. Der Kunde meint, er hat Ihren Button gedrückt. Gedrückt hat er die andere Seite.' }
                },
                nosniff: {
                    missing: { title: 'Eine Datei kann als laufender Code aufgehen', detail: 'Der Browser darf raten. Ein Bild oder ein Download kann dann auf der Seite laufen und dasselbe Formular sehen, das der Kunde gerade ausfüllt.' }
                },
                referrer: {
                    missing: { title: 'Die gesehene Seite kann mit nach draußen gehen', detail: 'Klickt ein Kunde weiter, kann die Adresse mitgehen. Ein Angebot, ein Name oder ein Code in dieser Adresse kommt bei der nächsten Seite an.' },
                    weak: { title: 'Die ganze Seitenadresse geht an die nächste Seite', detail: 'Die jetzige Regel schickt die komplette Adresse, inklusive Angebot, an jede Seite, die der Kunde danach öffnet.' }
                },
                permissions: {
                    missing: { title: 'Die Seite darf nach Kamera, Mikrofon und Standort fragen', detail: 'Nichts schaltet diese Fragen ab. Ein Fenster einer anderen Firma auf Ihrer Seite kann den Kunden nach dem Standort oder nach der Kamera fragen.' }
                }
            }
        }
    }
};

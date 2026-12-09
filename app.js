(() => {
    'use strict';

    const WASTE_TYPES_BY_COLOR = {
        'rgb(0, 159, 227)': [
            { name: 'Papier', pdf: { text: 'Papier', bold: true } }
        ],
        'rgb(255, 226, 0)': [
            { name: 'Plastik', pdf: 'Plastik' },
            { name: 'Metal', pdf: 'Metal' }
        ],
        'rgb(0, 150, 65)': [
            { name: 'Szkło', pdf: { text: 'Szkło', bold: true } }
        ],
        'rgb(180, 126, 62)': [
            { name: 'Bio', pdf: 'Bio' }
        ],
        'rgb(0, 0, 0)': [
            { name: 'Zmieszane', pdf: 'Zmieszane' }
        ],
        'rgb(97, 48, 0)': [
            { name: 'Zielone', pdf: 'Zielone' }
        ],
        'rgb(135, 135, 135)': [
            { name: 'Popiół', pdf: 'Popiół' }
        ]
    };

    const MONTHS = [
        ['styczen', 'stycznia'],
        ['luty', 'lutego'],
        ['marzec', 'marca'],
        ['kwiecien', 'kwietnia'],
        ['maj', 'maja'],
        ['czerwiec', 'czerwca'],
        ['lipiec', 'lipca'],
        ['sierpien', 'sierpnia'],
        ['wrzesien', 'wrzesnia'],
        ['pazdziernik', 'pazdziernika'],
        ['listopad', 'listopada'],
        ['grudzien', 'grudnia']
    ];

    const DAY_NAMES = [
        'Niedziela', 'Poniedziałek', 'Wtorek', 'Środa',
        'Czwartek', 'Piątek', 'Sobota'
    ];

    const DAY_NAMES_SHORT = [
        'niedz.', 'pon.', 'wt.', 'śr.',
        'czw.', 'pt.', 'sob.'
    ];

    const PANEL_ID = 'waste-schedule-export-panel';

    function normalizeText(value) {
        return value
            .toLocaleLowerCase('pl-PL')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    function getMonthIndex(monthTitle) {
        const normalized = normalizeText(monthTitle);
        return MONTHS.findIndex(names => names.some(name => normalized.startsWith(name)));
    }

    function getSelectedYear(){
        const yearElement = document.querySelector(
            '.calendar-header .year-title:not(.year-neighbor):not(.year-neighbor2)'
        );

        const match = yearElement?.textContent.match(/\b(20\d{2})\b/);
        return match ? Number(match[1]) : null;
    }

    function getYear(monthTitle) {
        const titleMatch = monthTitle.match(/\b(20\d{2})\b/);
        if (titleMatch) return Number(titleMatch[1]);

        const selectedYear = getSelectedYear();
        if ( selectedYear ) return selectedYear;

        const heading = document.querySelector('h1, .page-title');
        const headingMatch = heading?.textContent.match(/\b(20\d{2})\b/);
        return headingMatch ? Number(headingMatch[1]) : new Date().getFullYear();
    }

    function getRgbColors(value) {
        if (!value) return [];

        // Computed transparent background is often returned as
        // rgba(0, 0, 0, 0). Its RGB channels are black, but it is NOT
        // a waste-type color and must not be interpreted as "Zmieszane".
        const colorPattern = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/g;
        const colors = [];
        let match;

        while ((match = colorPattern.exec(value)) !== null) {
            const alpha = match[4] === undefined ? 1 : Number(match[4]);
            if (alpha <= 0) continue;

            colors.push(`rgb(${Number(match[1])}, ${Number(match[2])}, ${Number(match[3])})`);
        }

        return colors;
    }

    function getWasteTypes(dayElement) {
        // Najpierw czytamy wyłącznie style zapisane bezpośrednio w HTML-u.
        // Dzięki temu nie traktujemy domyślnego rgba(0, 0, 0, 0) z CSS
        // przeglądarki jako koloru frakcji "Zmieszane".
        const content = dayElement.querySelector('.day-content');
        const elements = content ? [dayElement, content] : [dayElement];

        const getInlineColors = element => {
            const style = element.style;
            return [
                ...getRgbColors(style.background),
                ...getRgbColors(style.backgroundColor),
                ...getRgbColors(style.backgroundImage)
            ];
        };

        const getTypesFromColors = colors => {
            const result = [];
            const seen = new Set();

            colors.forEach(color => {
                (WASTE_TYPES_BY_COLOR[color] || []).forEach(type => {
                    if (!seen.has(type.name)) {
                        seen.add(type.name);
                        result.push(type);
                    }
                });
            });

            return result;
        };

        const inlineColors = elements.flatMap(getInlineColors);
        const inlineTypes = getTypesFromColors(inlineColors);

        // Fallback dla ewentualnych wersji strony, w których oznaczenia
        // są nadawane przez klasy CSS, a nie przez atrybut style.
        if (inlineTypes.length > 0) return inlineTypes;

        const computedColors = elements.flatMap(element => {
            const styles = window.getComputedStyle(element);
            return [
                ...getRgbColors(styles.backgroundColor),
                ...getRgbColors(styles.backgroundImage)
            ];
        });

        return getTypesFromColors(computedColors);
    }

    /**
     * Odczytuje aktualnie wyświetlony harmonogram.
     * Funkcja jest wywoływana dopiero po kliknięciu przycisku eksportu.
     */
    function readSchedule() {
        const calendar = document.querySelector('.months-container');
        if (!calendar) {
            throw new Error('Nie znaleziono kontenera harmonogramu (.months-container).');
        }

        const months = [];
        const eventsByDate = new Map();

        calendar.querySelectorAll('.month-container').forEach(monthContainer => {
            const titleElement = monthContainer.querySelector('.month-title');
            if (!titleElement) return;

            const monthTitle = titleElement.textContent.trim();
            const monthIndex = getMonthIndex(monthTitle);
            if (monthIndex < 0) {
                console.warn(`Nie rozpoznano miesiąca w tytule: "${monthTitle}".`);
                return;
            }

            const year = getYear(monthTitle);
            const monthData = {
                title: monthTitle,
                monthIndex,
                year,
                days: []
            };

            monthContainer.querySelectorAll('.day').forEach(dayElement => {
                const dayContent = dayElement.querySelector('.day-content');
                if (!dayContent) return;

                const dayNumberMatch = dayContent.textContent.trim().match(/\d{1,2}/);
                if (!dayNumberMatch) return;

                const dayNumber = Number(dayNumberMatch[0]);
                const date = new Date(year, monthIndex, dayNumber);

                // Odrzucamy puste pola kalendarza i nieprawidłowe daty.
                if (
                    date.getFullYear() !== year ||
                    date.getMonth() !== monthIndex ||
                    date.getDate() !== dayNumber
                ) return;

                const wasteTypes = getWasteTypes(dayElement);
                if (wasteTypes.length === 0) return;

                const dateKey = [
                    year,
                    String(monthIndex + 1).padStart(2, '0'),
                    String(dayNumber).padStart(2, '0')
                ].join('-');

                const dayRecord = {
                    date,
                    dateKey,
                    dayNumber,
                    weekday: DAY_NAMES[date.getDay()],
                    wasteTypes
                };

                monthData.days.push(dayRecord);

                if (!eventsByDate.has(dateKey)) {
                    eventsByDate.set(dateKey, { ...dayRecord, wasteTypes: [...wasteTypes] });
                } else {
                    const existing = eventsByDate.get(dateKey);
                    const existingNames = new Set(existing.wasteTypes.map(type => type.name));
                    wasteTypes.forEach(type => {
                        if (!existingNames.has(type.name)) existing.wasteTypes.push(type);
                    });
                }
            });

            if (monthData.days.length > 0) {
                monthData.days.sort((a, b) => a.dayNumber - b.dayNumber);
                months.push(monthData);
            }
        });

        const events = [...eventsByDate.values()].sort((a, b) => a.date - b.date);
        if (events.length === 0) {
            throw new Error('Nie znaleziono terminów odbioru odpadów. Sprawdź, czy harmonogram jest załadowany.');
        }

        const scheduleYear = getSelectedYear()?? months[0]?.year ?? events[0].date.getFullYear();

        return { months, events, year: scheduleYear };
    }

    function generatePdf(schedule) {
        if (typeof pdfMake === 'undefined') {
            throw new Error('Biblioteka pdfMake nie została załadowana.');
        }

        const pdfData = {
            content: [
                {
                    text: `Harmonogram wywozu odpadów ${schedule.year}`,
                    style: 'header'
                }
            ],
            styles: {
                header: {
                    alignment: 'center',
                    fontSize: 18,
                    bold: true,
                    margin: [0, 0, 0, 10]
                },
                subheader: {
                    fontSize: 15,
                    bold: true
                },
                table: {
                    margin: [0, 5, 0, 25],
                    fontSize: 10
                }
            }
        };

        schedule.months.forEach(month => {
            const numberOfDays = month.days.length;
            if (numberOfDays === 0) return;

            const widths = Array(numberOfDays).fill(`${100 / numberOfDays}%`);
            const monthTable = {
                style: 'table',
                pageBreak: normalizeText(month.title).startsWith('czerwiec') ? 'after' : undefined,
                table: {
                    dontBreakRows: true,
                    widths,
                    headerRows: 1,
                    body: [
                        [{
                            text: month.title,
                            style: 'subheader',
                            colSpan: numberOfDays,
                            alignment: 'center',
                            fillColor: '#eeeeee'
                        }],
                        [],
                        []
                    ]
                }
            };

            // Komórki wymagane przez pdfMake przy użyciu colSpan.
            for (let i = 1; i < numberOfDays; i++) {
                monthTable.table.body[0].push({});
            }

            month.days.forEach(day => {
                monthTable.table.body[1].push({
                    text: `${day.dayNumber}\n${DAY_NAMES_SHORT[day.date.getDay()]}`,
                    alignment: 'center',
                    bold: true
                });

                monthTable.table.body[2].push({
                    text: day.wasteTypes.map(type => ({
                        text: `${type.name}\n`,
                        bold: Boolean(type.pdf && typeof type.pdf === 'object' && type.pdf.bold)
                    })),
                    alignment: 'center'
                });
            });

            pdfData.content.push(monthTable);
        });

        pdfMake.createPdf(pdfData).download(`Harmonogram wywozu odpadow ${schedule.year}.pdf`);
    }

    function escapeIcsText(value) {
        return String(value)
            .replace(/\\/g, '\\\\')
            .replace(/\r?\n/g, '\\n')
            .replace(/,/g, '\\,')
            .replace(/;/g, '\\;');
    }

    // RFC 5545: linie nie powinny przekraczać 75 oktetów UTF-8.
    function foldIcsLine(line) {
        const encoder = new TextEncoder();
        const output = [];
        let current = '';
        let byteLength = 0;

        for (const character of line) {
            const characterLength = encoder.encode(character).length;
            if (byteLength + characterLength > 75) {
                output.push(current);
                current = ` ${character}`;
                byteLength = 1 + characterLength;
            } else {
                current += character;
                byteLength += characterLength;
            }
        }

        output.push(current);
        return output.join('\r\n');
    }

    function formatIcsDate(date) {
        return [
            date.getFullYear(),
            String(date.getMonth() + 1).padStart(2, '0'),
            String(date.getDate()).padStart(2, '0')
        ].join('');
    }

    function generateIcs(schedule, reminderHour = 21) {
        if (!Number.isInteger(reminderHour) || reminderHour < 16 || reminderHour > 23) {
            throw new Error(`Nieprawidłowa godzina przypomnienia ${reminderHour}.`);
        }
        const hoursBeforeEvent = 24 - reminderHour;

        const now = new Date();
        const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
        const lines = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Druk Harmonogramu//Gmina Jasienica//PL',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            `X-WR-CALNAME:Harmonogram wywozu odpadów ${schedule.year} - Jasienica`,
            'X-WR-TIMEZONE:Europe/Warsaw'
        ];

        schedule.events.forEach(event => {
            const date = formatIcsDate(event.date);
            const nextDay = new Date(event.date);
            nextDay.setDate(nextDay.getDate() + 1);
            const endDate = formatIcsDate(nextDay);
            const wasteNames = event.wasteTypes.map(type => type.name);
            const summary = `Wywóz odpadów – ${wasteNames.join(', ')}`;
            const description = `Rodzaje odpadów: ${wasteNames.join(', ')}.`;

            lines.push(
                'BEGIN:VEVENT',
                `UID:${date}@harmonogram-odpadow.jasienica`,
                `DTSTAMP:${stamp}`,
                `DTSTART;VALUE=DATE:${date}`,
                `DTEND;VALUE=DATE:${endDate}`,
                `SUMMARY:${escapeIcsText(summary)}`,
                `DESCRIPTION:${escapeIcsText(description)}`,
                'BEGIN:VALARM',
                'ACTION:DISPLAY',
                'DESCRIPTION:Jutro odbiór odpadów!',
                `TRIGGER:-PT${hoursBeforeEvent}H`,
                'END:VALARM',
                'END:VEVENT'
            );
        });

        lines.push('END:VCALENDAR');
        const calendar = lines.map(foldIcsLine).join('\r\n') + '\r\n';
        downloadBlob(calendar, 'text/calendar;charset=utf-8', `Harmonogram wywozu odpadow ${schedule.year}.ics`);
    }

    function downloadBlob(content, mimeType, fileName) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const anchor = document.createElement('a');
        anchor.href = url;
        anchor.download = fileName;
        anchor.style.display = 'none';
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    function handleExport(exportType, button) {
        const originalText = button.textContent;
        button.disabled = true;
        button.textContent = 'Przygotowywanie...';

        try {
            const schedule = readSchedule();
            if (exportType === 'pdf') {
                generatePdf(schedule);
            } else {
                const reminderHour = Number(document.getElementById('waste-reminder-hour').value);
                generateIcs(schedule, reminderHour);
            }
        } catch (error) {
            console.error('[Druk Harmonogramu]', error);
            window.alert(error.message || 'Nie udało się wygenerować pliku.');
        } finally {
            button.disabled = false;
            button.textContent = originalText;
        }
    }

    function createExportPanel() {
        if (document.getElementById(PANEL_ID)) return;

        const calendar = document.querySelector('#calendar');
        const firstMonth = calendar?.querySelector('.months-container');
        if (!calendar || !firstMonth) return;

        const panel = document.createElement('section');
        panel.id = PANEL_ID;
        panel.className = 'waste-export-panel';
        panel.innerHTML = `
            <div class="waste-export-panel__heading">
                <strong>Eksport harmonogramu</strong>
                <span>Gmina Jasienica</span>
            </div>
            <div class="waste-export-panel__reminder">
                <label for="waste-reminder-hour">
                    Godzina przypomnienia w przeddzień odbioru:
                </label>
                <select id="waste-reminder-hour">
                    <option value="16">16:00</option>
                    <option value="17">17:00</option>
                    <option value="18">18:00</option>
                    <option value="19">19:00</option>
                    <option value="20">20:00</option>
                    <option value="21" selected>21:00</option>
                    <option value="22">22:00</option>
                    <option value="23">23:00</option>
                </select>
            </div>
            <div class="waste-export-panel__actions">
                <button type="button" class="waste-export-button waste-export-button--pdf" data-export="pdf">
                    Generuj harmonogram PDF
                </button>
                <button type="button" class="waste-export-button waste-export-button--ics" data-export="ics">
                    Eksportuj do swojego kalendarza (.ics)
                </button>
            </div>
            <p class="waste-export-panel__note">
                Kalendarz zawiera całodniowe wydarzenia i przypomnienia o wybranej godzinie w przeddzień odbioru.
            </p>
        `;

        panel.addEventListener('click', event => {
            const button = event.target.closest('button[data-export]');
            if (!button) return;
            handleExport(button.dataset.export, button);
        });

        calendar.insertBefore(panel, firstMonth);
    }

    function initialize() {
        createExportPanel();

        // Harmonogram może być doładowywany po początkowym renderowaniu strony.
        // Obserwator służy wyłącznie do umieszczenia panelu; dane odczytujemy przy eksporcie.
        const observer = new MutationObserver(() => {
            if (!document.getElementById(PANEL_ID)) createExportPanel();
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initialize, { once: true });
    } else {
        initialize();
    }
})();

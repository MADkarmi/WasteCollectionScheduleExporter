# Druk Harmonogramu

Rozszerzenie Chrome umożliwiające eksport widocznego harmonogramu odbioru odpadów dla Gminy Jasienica do plików PDF oraz iCalendar (`.ics`).

## Funkcje

- odczyt terminów i rodzajów odpadów z harmonogramu wyświetlonego na stronie Gminy Jasienica;
- generowanie miesięcznego zestawienia PDF;
- eksport terminów do kalendarza w formacie `.ics`;
- całodniowe wydarzenia z nazwami frakcji odbieranych danego dnia;
- przypomnienie w przeddzień odbioru, z możliwością wyboru godziny 16:00–23:00 (domyślnie 21:00).

## Instalacja lokalna

1. Pobierz lub sklonuj repozytorium.
2. Otwórz `chrome://extensions`.
3. Włącz „Tryb dewelopera”.
4. Wybierz „Wczytaj rozpakowane” i wskaż katalog zawierający `manifest.json`.

## Zakres działania i prywatność

Rozszerzenie działa wyłącznie na stronie harmonogramu Gminy Jasienica wskazanej w manifeście. Odczyt harmonogramu i generowanie plików odbywają się lokalnie w przeglądarce po wybraniu eksportu przez użytkownika. Rozszerzenie nie zawiera funkcji analitycznych, reklamowych, kont użytkowników ani własnego mechanizmu wysyłania danych na serwer.

Szczegóły opisuje plik `PRIVACY_POLICY.md`. Przed publikacją należy udostępnić politykę pod publicznym adresem HTTPS i wkleić ten adres w odpowiednim polu panelu Chrome Web Store.

## Zależności

- [pdfmake 0.2.12](https://github.com/bpampuch/pdfmake) — biblioteka do generowania PDF; licencja MIT.
- Czcionki Roboto dołączone w `libs/vfs_fonts.js` — informacje licencyjne znajdują się w `THIRD_PARTY_NOTICES.md`.

## Zastrzeżenie

To niezależne narzędzie, niepowiązane z Gminą Jasienica i przez nią niezatwierdzone. Harmonogram źródłowy jest udostępniany przez stronę Gminy Jasienica. Użytkownik powinien zweryfikować terminy z oficjalnym komunikatem gminy.


## Licencja

Kod źródłowy projektu jest udostępniany na licencji MIT. Pełny tekst znajduje się w pliku `LICENSE`.
Licencje bibliotek i innych komponentów zewnętrznych mogą być odmienne — szczegóły znajdują się w `THIRD_PARTY_NOTICES.md`.

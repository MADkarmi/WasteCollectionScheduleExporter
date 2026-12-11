
https://github.com/user-attachments/assets/703aa1b1-6abb-4fde-8d1f-ede2548da46a

## Krok 1 - Instalacja.

Aby korzystać z rozszerzenia Druk Harmonogramu Wywozu Odpadów dla Gminy Jasienica, należy najpierw zainstalować je w przeglądarce Google Chrome.

### Instalacja z poziomu google store

[Dodaj do przeglądarki z poziomu Chrome Web Store](https://chromewebstore.google.com/detail/druk-harmonogramu-wywozu/bgfhmcinchgconcnhgonbkbedidlhlkl)

### Instalacja manualna
1. Pobierz kod repozytorium w wersji ZIP i rozpakuj ją w wybranym miejscu
    ![](./ScreenShots/GithubDownload.jpg)
2. Otwórz stronę rozszerzeń Chrome

    W pasku adresu wpisz: ```chrome://extensions``` i naciśnij Enter.

    Otworzy się strona zarządzania rozszerzeniami przeglądarki.

3. Włącz tryb programisty

    W prawym górnym rogu strony znajdź przełącznik Tryb programisty i włącz go.

    Po jego aktywowaniu pojawią się dodatkowe przyciski umożliwiające instalowanie rozszerzeń z folderu na komputerze.

    ![](./ScreenShots/ChromeDevMode.jpg)

4. Załaduj rozszerzenie

    1. Kliknij przycisk Załaduj rozpakowane.
    2. Wskaż folder, do którego wcześniej rozpakowano pobraną paczkę rozszerzenia.
    3. Zatwierdź wybór folderu.

    ![](./ScreenShots/ChromeAddExtension.jpg)

    Chrome automatycznie doda rozszerzenie do przeglądarki.

## Krok 2.

Przejdź na oficjalną stronę internetową Gminy Jasienica, na której udostępniony jest harmonogram wywozu odpadów: [Harmonogram](https://jasienica.pl/pl/page/eko/gospodarka-odpadami/harmonogram)

Otwórz harmonogram i wybierz odpowiedni rejon, jeżeli nie został jeszcze wybrany.

![](./ScreenShots/Site.jpg)

## Krok 3.

Po otwarciu harmonogramu rozszerzenie automatycznie się załaduje udostępniajac pole wyboru godziny powiadomienia oraz przyciski ```Generuj harmonogram PDF``` i ```Eksportuj do swojego kalendarza (.ics)```

![Widok harmonogramu wraz z kontrolkami dodanymi przez rozszerzenie](./ScreenShots/Schedule.jpg)


## Krok 4 - Pobierz harmonogram PDF.

Kliknij przycisk ```Generuj harmonogram PDF```. Rozszerzenie przygotuje dokument zawierający terminy odbioru odpadów. Dokument będzie uporządkowany chronologicznie i uwzględni wszystkie rodzaje odpadów przypadające na poszczególne dni.

Po wygenerowaniu plik PDF zostanie pobrany na komputer.
![Przykładowy harmonogram](./ScreenShots/Generated%20PDF.jpg)

### Co dalej?
1. Otwórz pobrany plik PDF.
2. Wybierz opcję drukowania.
3. Wskaż drukarkę i zatwierdź wydruk.
Możesz również zachować dokument na komputerze lub przesłać go innym domownikom.

## Krok 5 - Pobierz terminy do kalendarza.
(Jeżeli chcesz otrzymywać przypomnienia o zbliżającym się odbiorze odpadów)

Przed pobraniem możesz dostosować godzinę przypomnienia. Domyślnie ustawiona jest godzina 21:00.
Dostępne godziny przypomnienia obejmują przedział od 16:00 do 23:00.

Po wybraniu godziny kliknij przycisk ```Eksportuj do swojego kalendarza (.ics)```.

Pobrany plik ICS zawiera przygotowane wydarzenia, które można zaimportować do wybranej aplikacji kalendarza.

Przykładowo:
- Google Calendar – otwórz ustawienia kalendarza, przejdź do sekcji importowania i eksportowania, a następnie wybierz import pliku ICS.
- Microsoft Outlook – otwórz pobrany plik ICS i postępuj zgodnie z instrukcjami aplikacji.
- Kalendarz w telefonie – otwórz aplikację kalendarza i wybierz możliwość dodania wydarzeń do kalendarza, jeśli aplikacja je obsługuje.

![Przykładowy harmonogram zaimportowany do kalendarza](./ScreenShots/Callendar.jpg)

## Krok 6 - Korzystaj z automatycznych przypomnień.
Po prawidłowym zaimportowaniu wydarzeń do kalendarza każdy dzień odbioru odpadów będzie zapisany jako osobne wydarzenie.

Jeżeli w danym dniu odbieranych jest kilka rodzajów odpadów, wszystkie zostaną uwzględnione w jednym wydarzeniu.

Przypomnienie zostanie ustawione na dzień poprzedzający odbiór, o wybranej wcześniej godzinie.

Dzięki temu nie musisz samodzielnie sprawdzać harmonogramu ani pamiętać o nadchodzących terminach.


# Ważne informacje
- Rozszerzenie korzysta z harmonogramu aktualnie wyświetlanego na stronie internetowej gminy.
- Przed pobraniem dokumentu upewnij się, że wybrany jest właściwy rejon.
- W przypadku zmiany miejscorejonu wości wystarczy ponownie skorzystać z rozszerzenia – nie trzeba odświeżać całej strony.
- Plik PDF służy do zapisania lub wydrukowania harmonogramu.
- Plik ICS służy do dodania terminów do zewnętrznej aplikacji kalendarzowej.
- Przypomnienia działają zgodnie z ustawieniami aplikacji kalendarzowej, do której zaimportowano wydarzenia.

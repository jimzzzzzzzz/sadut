# Valmiit sadut

Nämä sadut voi lisätä kirjastoon sovelluksessa: Aikuisille, Valmiit sadut. Tekstit ovat tiedostossa `index.html` listassa `READY`, ja kuvat ovat tässä kansiossa.

| Satu | Laji | Kansio | Alkuperäinen kirja | Tekijät |
|---|---|---|---|---|
| Hiiren uusi koti | unisatu | `hiiren-uusi-koti` | [A House for Mouse](https://bookdash.org/books/a-house-for-mouse/) | teksti Michele Fry, kuvat Amy Uzzell, ulkoasu Jennifer Jacobs |
| Unelias laiskiainen | unisatu | `unelias-laiskiainen` | [Sleepy Mr Sloth](https://bookdash.org/books/sleepy-mr-sloth/) | teksti Paul Kennedy, kuvat Graham Paterson, ulkoasu Nick Mulgrew, toimitus Arthur Attwell |
| Kylpysafari | unisatu | `kylpysafari` | [Bathtub Safari](https://bookdash.org/books/bathtub-safari/) | teksti Tracy Lynn Chemaly, kuvat Robert McEwan, ulkoasu Sarah-Jane Williams |
| Kilpikonna etsii kotiaan | päiväsatu | `kilpikonna-etsii-kotiaan` | [Tortoise Finds His Home](https://bookdash.org/books/tortoise-finds-his-home/) | teksti Maya Fowler, kuvat Katrin Coetzer, ulkoasu Damian Gibbs |
| Tule takaisin, kissa! | päiväsatu | `tule-takaisin-kissa` | [Come Back, Cat!](https://bookdash.org/books/come-back-cat/) | teksti Nicola Rijsdijk, kuvat Karen Lilje, ulkoasu Sam Scarborough |
| Kana, joka halusi lentää | päiväsatu | `kana-joka-halusi-lentaa` | [Amazing Daisy!](https://bookdash.org/books/amazing-daisy/) | teksti Nozizwe Herero, kuvat Siya Masuku, ulkoasu Leona Ingram, toimitus Ester Levinrad |

Kirjat on julkaissut [Book Dash](https://bookdash.org/), ja niiden lisenssi on [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.fi). Kuvat on haettu Book Dashin [avoimesta kirjastosta](https://github.com/bookdash/bookdash-books). Lisenssi sallii myös maksullisen käytön.

## Mitä lisenssi vaatii

Jokaisen sadun yhteydessä näkyvät tekijät, Book Dashin logo ja osoite www.bookdash.org, lisenssi sekä tieto siitä, että satu on suomennettu ja muokattu. Sovellus näyttää ne sadun lopussa ja sadun omalla sivulla. Älä poista niitä.

## Mitä on muutettu

- Tekstit on suomennettu ja niitä on pidennetty vähän.
- Kylpysafari: Jack on Jaakko, äiti pysyy aivan oven takana ja leijonan karjaisu on haukotus.
- Kana, joka halusi lentää: Daisy on Päivikki, ja hän oppii liitämään katsomalla pääskysiä.
- Kilpikonna etsii kotiaan: etana nauraa lopussa omalle kuorelleen.
- Kuvista on rajattu pois tekstille jätettyjä tyhjiä kohtia, kahden kohtauksen kuvia on jaettu kahdeksi ja pieniä kuvia on suurennettu.

## Uuden Book Dash -sadun lisääminen

1. Laita kuvat kansioon `valmiit/<kansio>/` nimillä `01.jpg`, `02.jpg` ja niin edelleen. Listaa varten tarvitaan myös `pieni.jpg`, joka on 288 kuvapistettä leveä neliö.
2. Lisää satu listaan `READY`. Tunnus alkaa aina `valmis-`, `type` on `night` tai `day`, ja `source` on kirjan osoitteen loppu Book Dashin sivuilla.
3. Kuvan paikka tekstissä on `[[01]]` omalla rivillään, tyhjä rivi molemmin puolin. Ensimmäinen kuva on kansikuva.

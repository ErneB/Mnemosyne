
/* =========================================
   MNEMOSYNE — BIBLE MODE
========================================= */


/* =========================================
   1. APPLICATION STATE
========================================= */

let passages = [];

let currentPassage = null;

let currentSentenceIndex = 0;

let showingTranslation = false;


/* =========================================
   2. LOAD PASSAGES
========================================= */

async function loadPassages() {

    try {

        // Keep previously published chapters separate from newly added chapter data.
        const chapterSources = [
            "bible.json?v=john3",
            ...Array.from({length: 7}, (_, index) => `bible-john-${index + 4}.json?v=john10`),
            ...Array.from({length: 11}, (_, index) => `bible-john-${index + 11}.json?v=john21`)
        ];
        const groups = await Promise.all(chapterSources.map(async source => {
            const response = await fetch(source);
            if (!response.ok) throw new Error("Could not load " + source);
            const group = await response.json();
            if (!Array.isArray(group.passages) || !group.passages.length) {
                throw new Error("No Bible chapters in " + source);
            }
            return group.passages;
        }));
        const data = { passages: groups.flat() };

        if (
            !Array.isArray(data.passages) ||
            data.passages.length === 0
        ) {
            throw new Error(
                "No passages found in JSON."
            );
        }

        passages = data.passages;

        populateChapterSelect();

        const firstChapter =
            document.getElementById(
                "chapterSelect"
            ).value;

        populateSectionSelect(firstChapter);

        const chapterPicker = document.getElementById("sectionSelect");
        const requested = new URLSearchParams(window.location.search).get("chapter");
        if (requested && [...chapterPicker.options].some(option => option.value === requested)) {
            chapterPicker.value = requested;
        }
        const firstSection = chapterPicker.value;

        selectPassage(
            firstChapter,
            firstSection
        );

    } catch (error) {

        console.error(error);

        currentPassage = null;

        document.getElementById(
            "flashcardText"
        ).textContent =
            "Error loading Bible text.";

        document.getElementById(
            "sentenceCounter"
        ).textContent =
            "Unable to load Bible text";

        document.getElementById(
            "languageLabel"
        ).textContent = "";

        document.getElementById(
            "fullPassage"
        ).textContent = "";

        updateNavigationButtons();

    }

}


/* =========================================
   3. POPULATE CHAPTER SELECTOR
========================================= */

function populateChapterSelect() {

    const chapterSelect =
        document.getElementById(
            "chapterSelect"
        );

    chapterSelect.innerHTML = "";

    const chapters = [
        ...new Set(
            passages.map(
                passage => String(passage.book)
            )
        )
    ];

    chapters.forEach(chapter => {

        const option =
            document.createElement("option");

        option.value = chapter;

        option.textContent =
            chapter;

        chapterSelect.appendChild(option);

    });

}


/* =========================================
   4. POPULATE SECTION SELECTOR
========================================= */

function populateSectionSelect(chapter) {

    const sectionSelect =
        document.getElementById(
            "sectionSelect"
        );

    sectionSelect.innerHTML = "";

    const sections = passages
        .filter(
            passage =>
                String(passage.book) ===
                String(chapter)
        )
        .map(
            passage => String(passage.chapter)
        );

    [...new Set(sections)].forEach(section => {

        const option =
            document.createElement("option");

        option.value = section;

        option.textContent =
            `Chapter ${section}`;

        sectionSelect.appendChild(option);

    });

}


/* =========================================
   5. CHANGE CHAPTER
========================================= */

function changeChapter() {

    const chapter =
        document.getElementById(
            "chapterSelect"
        ).value;

    populateSectionSelect(chapter);

    const section =
        document.getElementById(
            "sectionSelect"
        ).value;

    selectPassage(chapter, section);

}


/* =========================================
   6. CHANGE SECTION
========================================= */

function changeSection() {

    const chapter =
        document.getElementById(
            "chapterSelect"
        ).value;

    const section =
        document.getElementById(
            "sectionSelect"
        ).value;

    selectPassage(chapter, section);

}


/* =========================================
   7. SELECT PASSAGE
========================================= */

function selectPassage(chapter, section) {

    currentPassage = passages.find(
        passage =>
            String(passage.book) ===
            String(chapter) &&
            String(passage.chapter) ===
            String(section)
    );

    if (
        !currentPassage ||
        !Array.isArray(currentPassage.sentences) ||
        currentPassage.sentences.length === 0
    ) {

        currentPassage = null;

        document.getElementById(
            "flashcardText"
        ).textContent =
            "No verses available.";

        document.getElementById(
            "sentenceCounter"
        ).textContent = "No verses";

        document.getElementById(
            "languageLabel"
        ).textContent = "";

        document.getElementById(
            "fullPassage"
        ).textContent = "";

        updateNavigationButtons();

        return;

    }

    currentSentenceIndex = 0;
    showingTranslation = false;

    displayFullPassage();
    displaySentence();

}


/* =========================================
   8. DISPLAY CURRENT SENTENCE
========================================= */

function displaySentence() {

    if (!currentPassage) return;

    const sentence =
        currentPassage.sentences[
            currentSentenceIndex
        ];

    const flashcardText =
        document.getElementById(
            "flashcardText"
        );

    flashcardText.lang = showingTranslation ? "en" : "grc";
    if (showingTranslation) {
        flashcardText.textContent = sentence.english;
    } else {
        renderGreekWords(flashcardText, sentence.greek);
    }

    document.getElementById(
        "sentenceCounter"
    ).textContent =
        `${currentPassage.book} ${currentPassage.chapter}:${sentence.verse} · Verse ${currentSentenceIndex + 1} of ${currentPassage.sentences.length}`;

    document.getElementById(
        "languageLabel"
    ).textContent =
        showingTranslation
            ? "ENGLISH"
            : "GREEK";

    const studyNote = document.getElementById("bibleStudyNote");
    const source = sentence.englishSource || "Original study translation";
    studyNote.textContent = [showingTranslation ? "English: " + source : "", sentence.note || ""].filter(Boolean).join(" · ");
    studyNote.hidden = !studyNote.textContent;

    highlightSentence();
    updateNavigationButtons();

}


/* =========================================
   9. TRANSLATE SENTENCE
========================================= */

function translateSentence() {

    if (!currentPassage) return;

    showingTranslation = !showingTranslation;

    displaySentence();

}


/* =========================================
   10. NEXT SENTENCE
========================================= */

function nextSentence() {

    if (!currentPassage) return;

    if (
        currentSentenceIndex <
        currentPassage.sentences.length - 1
    ) {

        currentSentenceIndex++;
        showingTranslation = false;

        displaySentence();

    }

}


/* =========================================
   11. PREVIOUS SENTENCE
========================================= */

function previousSentence() {

    if (!currentPassage) return;

    if (currentSentenceIndex > 0) {

        currentSentenceIndex--;
        showingTranslation = false;

        displaySentence();

    }

}


/* =========================================
   12. UPDATE EDGE NAVIGATION
========================================= */

function updateNavigationButtons() {

    const previousButton =
        document.getElementById(
            "previousSentenceButton"
        );

    const nextButton =
        document.getElementById(
            "nextSentenceButton"
        );

    if (!currentPassage) {

        previousButton.disabled = true;
        nextButton.disabled = true;

        return;

    }

    previousButton.disabled =
        currentSentenceIndex === 0;

    nextButton.disabled =
        currentSentenceIndex ===
        currentPassage.sentences.length - 1;

}


/* =========================================
   14. BUILD FULL PASSAGE
========================================= */

function displayFullPassage() {

    if (!currentPassage) return;

    const passageContainer =
        document.getElementById(
            "fullPassage"
        );

    passageContainer.innerHTML = "";

    currentPassage.sentences.forEach(
        (sentence, index) => {

            const span =
                document.createElement("span");

            span.className =
                "passageSentence";

            span.id =
                `sentence-${index}`;

            span.textContent = `${sentence.verse}. ${sentence.greek}`;
            span.setAttribute("role", "button");
            span.setAttribute("aria-controls", "flashcardText");
            span.tabIndex = 0;
            span.onclick = () => {
                currentSentenceIndex = index;
                showingTranslation = false;
                displaySentence();

                const card = document.getElementById("flashcardBox");
                const bounds = card.getBoundingClientRect();
                if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
                    card.scrollIntoView({ block: "center" });
                }
            };
            span.onkeydown = event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    if (!event.repeat) span.click();
                }
            };

            passageContainer.appendChild(span);

            passageContainer.appendChild(
                document.createTextNode(" ")
            );

        }
    );

    highlightSentence();

}


/* =========================================
   15. HIGHLIGHT CURRENT SENTENCE
========================================= */

function highlightSentence() {

    const allSentences =
        document.querySelectorAll(
            ".passageSentence"
        );

    allSentences.forEach(
        (sentence, index) => {

            sentence.setAttribute("aria-current", String(index === currentSentenceIndex));
            sentence.classList.toggle(
                "activeSentence",
                index === currentSentenceIndex
            );

        }
    );

}


/* =========================================
   16. START APPLICATION
========================================= */

document.addEventListener("DOMContentLoaded", loadPassages);

// Keep the surface form visible. Match grave/acute variants without losing breathings.
(() => {
    const byId = id => document.getElementById(id);
    const dialog = byId("breakdown");
    const strip = byId("wordStrip");
    const cases = [
        ["Nominative", "Usually the subject, or a description of the subject after ‘to be’."],
        ["Genitive", "Often indicates possession, origin or a relationship, like ‘of’."],
        ["Dative", "Often marks a recipient, a means, or a location after ἐν."],
        ["Accusative", "Often the direct object, or a destination after εἰς."],
        ["Vocative", "Used to address someone directly, often after ὦ."]
    ];
    const key = word => word.toLowerCase().normalize("NFD")
        .replace(/[\u0300\u0301\u0342]/g, "").normalize("NFC");
    const forms = new Map();
    function paradigm(meaning, number, line) {
        const words = line.split(" ");
        const entry = {meaning, number, words};
        for (const word of words) {
            if (word === "–") continue;
            const k = key(word);
            if (!forms.has(k)) forms.set(k, []);
            if (!forms.get(k).includes(entry)) forms.get(k).push(entry);
        }
    }
    function noun(gloss, singular, plural) {
        paradigm(gloss, "singular", singular);
        if (plural) paradigm(gloss, "plural", plural);
    }
    noun("Dikaiopolis", "Δικαιόπολις Δικαιοπόλιδος Δικαιοπόλιδι Δικαιόπολιν Δικαιόπολι");
    noun("master", "δεσπότης δεσπότου δεσπότῃ δεσπότην δέσποτα", "δεσπόται δεσποτῶν δεσπόταις δεσπότας δεσπόται");
    noun("ox", "βοῦς βοός βοΐ βοῦν βοῦ", "βόες βοῶν βουσί βοῦς βόες");
    noun("water jar", "ὑδρία ὑδρίας ὑδρίᾳ ὑδρίαν ὑδρία", "ὑδρίαι ὑδριῶν ὑδρίαις ὑδρίας ὑδρίαι");
    noun("child", "παῖς παιδός παιδί παῖδα παῖ", "παῖδες παίδων παισί παῖδας παῖδες");
    noun("father", "πατήρ πατρός πατρί πατέρα πάτερ", "πατέρες πατέρων πατράσι πατέρας πατέρες");
    noun("mother", "μήτηρ μητρός μητρί μητέρα μῆτερ", "μητέρες μητέρων μητράσι μητέρας μητέρες");
    noun("woman, wife", "γυνή γυναικός γυναικί γυναῖκα γύναι", "γυναῖκες γυναικῶν γυναιξί γυναῖκας γυναῖκες");
    noun("man, husband", "ἀνήρ ἀνδρός ἀνδρί ἄνδρα ἄνερ", "ἄνδρες ἀνδρῶν ἀνδράσι ἄνδρας ἄνδρες");
    noun("Xanthias", "Ξανθίας Ξανθίου Ξανθίᾳ Ξανθίαν Ξανθία");
    paradigm("Athens", "plural", "Ἀθῆναι Ἀθηνῶν Ἀθήναις Ἀθήνας Ἀθῆναι");
    // The displayed forms retain their lexical accents.
    for (const [meaning, singular, plural] of [
        ["field", "ἀγρός ἀγροῦ ἀγρῷ ἀγρόν ἀγρέ", "ἀγροί ἀγρῶν ἀγροῖς ἀγρούς ἀγροί"],
        ["house", "οἶκος οἴκου οἴκῳ οἶκον οἶκε", "οἶκοι οἴκων οἴκοις οἴκους οἶκοι"],
        ["person", "ἄνθρωπος ἀνθρώπου ἀνθρώπῳ ἄνθρωπον ἄνθρωπε", "ἄνθρωποι ἀνθρώπων ἀνθρώποις ἀνθρώπους ἄνθρωποι"],
        ["slave", "δοῦλος δούλου δούλῳ δοῦλον δοῦλε", "δοῦλοι δούλων δούλοις δούλους δοῦλοι"],
        ["stone", "λίθος λίθου λίθῳ λίθον λίθε", "λίθοι λίθων λίθοις λίθους λίθοι"],
        ["plot of land", "κλῆρος κλήρου κλήρῳ κλῆρον κλῆρε", "κλῆροι κλήρων κλήροις κλήρους κλῆροι"],
        ["life", "βίος βίου βίῳ βίον βίε", "βίοι βίων βίοις βίους βίοι"],
        ["labor", "πόνος πόνου πόνῳ πόνον πόνε", "πόνοι πόνων πόνοις πόνους πόνοι"],
        ["Philip", "Φίλιππος Φιλίππου Φιλίππῳ Φίλιππον Φίλιππε"],
        ["Athenian · masculine", "Ἀθηναῖος Ἀθηναίου Ἀθηναίῳ Ἀθηναῖον Ἀθηναῖε", "Ἀθηναῖοι Ἀθηναίων Ἀθηναίοις Ἀθηναίους Ἀθηναῖοι"],
        ["the · masculine", "ὁ τοῦ τῷ τόν –", "οἱ τῶν τοῖς τούς –"],
        ["the · feminine", "ἡ τῆς τῇ τήν –", "αἱ τῶν ταῖς τάς –"],
        ["the · neuter", "τό τοῦ τῷ τό –", "τά τῶν τοῖς τά –"]
    ]) noun(meaning, singular, plural);

    const other = new Map();
    for (const [description, list] of [
        ["is · verb", "ἐστιν ἐστι"],
        ["lives · verb", "οἰκεῖ"],
        ["works · verb", "πονεῖ"],
        ["farms · verb", "γεωργεῖ"],
        ["says · verb", "λέγει φησίν"],
        ["in · preposition with dative", "ἐν"],
        ["into · preposition with accusative", "εἰς"],
        ["out of · preposition with genitive", "ἐκ ἐξ"],
        ["and, also · conjunction", "καί"],
        ["but, and · particle", "δέ"],
        ["for · conjunction", "γάρ"],
        ["therefore · particle", "οὖν"],
        ["not · negative", "οὐ οὐκ οὐχ"],
        ["but · conjunction", "ἀλλά"],
        ["direct address · particle", "ὦ"]
    ]) for (const word of list.split(" ")) other.set(key(word), description);

    // Singular and plural forms in nominative, genitive, dative, accusative, vocative order.
    for (const line of [
        "word|λόγος λόγου λόγῳ λόγον λόγε|λόγοι λόγων λόγοις λόγους λόγοι",
        "god|θεός θεοῦ θεῷ θεόν θεέ|θεοί θεῶν θεοῖς θεούς θεοί",
        "life|ζωή ζωῆς ζωῇ ζωήν ζωή|ζωαί ζωῶν ζωαῖς ζωάς ζωαί",
        "death|θάνατος θανάτου θανάτῳ θάνατον θάνατε|θάνατοι θανάτων θανάτοις θανάτους θάνατοι",
        "soul|ψυχή ψυχῆς ψυχῇ ψυχήν ψυχή|ψυχαί ψυχῶν ψυχαῖς ψυχάς ψυχαί",
        "body|σῶμα σώματος σώματι σῶμα σῶμα|σώματα σωμάτων σώμασι σώματα σώματα",
        "mind|νοῦς νοῦ νῷ νοῦν νοῦ|νοῖ νῶν νοῖς νοῦς νοῖ",
        "heart|καρδία καρδίας καρδίᾳ καρδίαν καρδία|καρδίαι καρδιῶν καρδίαις καρδίας καρδίαι",
        "head|κεφαλή κεφαλῆς κεφαλῇ κεφαλήν κεφαλή|κεφαλαί κεφαλῶν κεφαλαῖς κεφαλάς κεφαλαί",
        "hand|χείρ χειρός χειρί χεῖρα χείρ|χεῖρες χειρῶν χερσί χεῖρας χεῖρες",
        "foot|πούς ποδός ποδί πόδα πούς|πόδες ποδῶν ποσί πόδας πόδες",
        "eye|ὀφθαλμός ὀφθαλμοῦ ὀφθαλμῷ ὀφθαλμόν ὀφθαλμέ|ὀφθαλμοί ὀφθαλμῶν ὀφθαλμοῖς ὀφθαλμούς ὀφθαλμοί",
        "name|ὄνομα ὀνόματος ὀνόματι ὄνομα ὄνομα|ὀνόματα ὀνομάτων ὀνόμασι ὀνόματα ὀνόματα",
        "son|υἱός υἱοῦ υἱῷ υἱόν υἱέ|υἱοί υἱῶν υἱοῖς υἱούς υἱοί",
        "daughter|θυγάτηρ θυγατρός θυγατρί θυγατέρα θύγατερ|θυγατέρες θυγατέρων θυγατράσι θυγατέρας θυγατέρες",
        "friend|φίλος φίλου φίλῳ φίλον φίλε|φίλοι φίλων φίλοις φίλους φίλοι",
        "brother|ἀδελφός ἀδελφοῦ ἀδελφῷ ἀδελφόν ἀδελφέ|ἀδελφοί ἀδελφῶν ἀδελφοῖς ἀδελφούς ἀδελφοί",
        "sister|ἀδελφή ἀδελφῆς ἀδελφῇ ἀδελφήν ἀδελφή|ἀδελφαί ἀδελφῶν ἀδελφαῖς ἀδελφάς ἀδελφαί",
        "city|πόλις πόλεως πόλει πόλιν πόλι|πόλεις πόλεων πόλεσι πόλεις πόλεις",
        "plow|ἄροτρον ἀρότρου ἀρότρῳ ἄροτρον ἄροτρον|ἄροτρα ἀρότρων ἀρότροις ἄροτρα ἄροτρα",
        "tree|δένδρον δένδρου δένδρῳ δένδρον δένδρον|δένδρα δένδρων δένδροις δένδρα δένδρα",
        "mountain|ὄρος ὄρους ὄρει ὄρος ὄρος|ὄρη ὀρῶν ὄρεσι ὄρη ὄρη"
    ]) noun(...line.split("|"));

    const verbs = new Set("βούλομαι εἰμί ἔχω λέγω γράφω ἀκούω βλέπω γινώσκω μανθάνω διδάσκω ποιέω λαμβάνω δίδωμι ἔρχομαι πορεύομαι τρέχω φέρω ἐσθίω πίνω καθεύδω ζητέω".split(" ").map(key));
    // Exact forms keep accent distinctions. Normalize grave to acute for running text.
    const exact = s => s.normalize("NFC").toLowerCase().normalize("NFD")
        .replace(/\u0300/g, "\u0301").normalize("NFC");
    const lookup = new Map();
    const picker = document.createElement("select");
    picker.setAttribute("aria-label", "Declension table");
    const credit = document.createElement("p");
    credit.innerHTML = 'Case forms adapted from <a href="https://kaikki.org/dictionary/Ancient%20Greek/index.html" target="_blank" rel="noopener">Kaikki</a> · <a target="_blank" rel="noopener"></a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>';
    byId("caseList").before(picker);
    byId("caseList").after(credit);
    let selected;
    fetch("cases.json?v=1").then(response => {
        if (!response.ok) throw new Error("Case data unavailable");
        return response.json();
    }).then(data => {
        for (const [lemma, {gloss, tables}] of Object.entries(data.entries)) {
            const group = Object.entries(tables).map(([number, words]) =>
                ({lemma, meaning:gloss, number, words}));
            for (const entry of group) {
                entry.group = group;
                for (const form of new Set(entry.words.map(exact))) {
                    if (!lookup.has(form)) lookup.set(form, []);
                    lookup.get(form).push(entry);
                }
            }
        }
        if (dialog.open && selected) select(selected);
    }).catch(error => console.warn("Using built-in case data", error));

    function select(button) {
        for (const item of strip.querySelectorAll("button")) {
            item.setAttribute("aria-pressed", String(item === button));
        }
        const word = button.textContent;
        const k = /^(ἥ|ὅ|οἵ|αἵ|ὧ|ὅς|ἣ|ὃ)$/u.test(word) ? word : key(word);
        selected = button;
        const entries = lookup.get(exact(word)) || forms.get(k) || [];
        picker.hidden = credit.hidden = true;
        picker.replaceChildren();
        const list = byId("caseList");
        list.replaceChildren();
        byId("activeWord").textContent = word;
        byId("wordMeaning").textContent = entries.length
            ? [...new Set(entries.map(e => e.meaning))].join(" / ")
            : other.get(k) || "No analysis available for this form yet.";
        const vocab = dialog.dataset.mode === "vocabulary";
        if (vocab && !entries.length) {
            const verb = verbs.has(k);
            byId("wordMeaning").textContent = verb ? "Verb" : other.get(k) || "Analysis unavailable";
            byId("wordParse").textContent = verb || other.has(k)
                ? "This form does not take a case."
                : "This form hasn’t been added to the grammar dictionary yet.";
            return;
        }
        const choices = [...new Set(entries.flatMap(e => e.group || [e]))];
        const matches = new Set();
        const matchesWord = (entry, form) => entry.group
            ? exact(form) === exact(word) : key(form) === k;
        for (const e of entries) {
            e.words.forEach((form, i) => {
                if (matchesWord(e, form)) matches.add(cases[i][0] + " " + e.number);
            });
        }
        byId("wordParse").textContent = matches.size
            ? "Form matches " + [...matches].join(" or ")
            : other.has(k) ? "This word does not take a case." : "Case reference";
        if (!entries.length) return;
        for (const [i,e] of choices.entries()) {
            const name = e.lemma || e.meaning;
            picker.add(new Option(name + " · " + e.number, i));
        }
        picker.hidden = choices.length < 2;
        picker.selectedIndex = choices.indexOf(entries[0]);
        function render() {
            const entry = choices[picker.selectedIndex];
            list.replaceChildren();
            credit.hidden = !entry.lemma;
            if (entry.lemma) {
                const link = credit.querySelectorAll("a")[1];
                link.href = "https://en.wiktionary.org/wiki/" + encodeURIComponent(entry.lemma) + "#Ancient_Greek";
                link.textContent = "Wiktionary contributors";
            }
            cases.forEach(([name,hint], i) => {
                const row = document.createElement("details");
                const summary = document.createElement("summary");
                const label = document.createElement("span");
                const explanation = document.createElement("p");
                summary.textContent = name;
                label.lang = "grc";
                label.textContent = entry.words[i];
                summary.append(label);
                if (matchesWord(entry, entry.words[i])) row.className = "match";
                explanation.textContent = hint;
                row.append(summary, explanation);
                list.append(row);
            });
        }
        picker.onchange = render;
        render();
    }

    function showBreakdown(index, card) {
        const sentence = card || currentPassage?.sentences[currentSentenceIndex];
        if (!sentence) return;
        dialog.dataset.mode = card ? "vocabulary" : "passage";
        strip.replaceChildren();
        const tokens = sentence.greek.match(/[\p{L}\p{M}]+|[^\p{L}\p{M}\s]+/gu) || [];
        for (const token of tokens) {
            if (!/\p{L}/u.test(token)) {
                strip.append(document.createTextNode(token));
                continue;
            }
            const button = document.createElement("button");
            button.textContent = token;
            button.onclick = () => select(button);
            strip.append(button);
        }
        byId("sentenceMeaning").textContent = sentence.english;
        const buttons = [...strip.querySelectorAll("button")];
        strip.style.display = card && buttons.length === 1 ? "none" : "";
        const first = buttons[index];
        if (!first) return;
        select(first);
        dialog.showModal();
        dialog.scrollTop = 0;
    };
    // Use the same word boundaries as the dialog, even for repeated words.
    window.renderGreekWords = (target, greek, card) => {
        target.replaceChildren();
        let index = 0;
        for (const token of greek.match(/[\p{L}\p{M}]+|[^\p{L}\p{M}]+/gu) || []) {
            if (!/\p{L}/u.test(token)) {
                target.append(token);
                continue;
            }
            const position = index++;
            const word = document.createElement("button");
            word.type = "button";
            word.className = "passageWord";
            word.setAttribute("aria-haspopup", "dialog");
            word.textContent = token;
            word.onclick = () => showBreakdown(position, card);
            target.append(word);
        }
    };
})();

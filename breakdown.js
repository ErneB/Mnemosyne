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

    // Exact forms keep accent distinctions. Normalize grave to acute for running text.
    const exact = s => s.normalize("NFC").toLowerCase().normalize("NFD")
        .replace(/\u0300/g, "\u0301").normalize("NFC");
    // Present indicative, singular then plural. Slash separates variants.
    const verbForms = new Map();
    const verbTables = new Map();
    function registerVerbTable(lemma, gloss, line, tense = "Present indicative",
                               voice = lemma.endsWith("μαι") ? "middle/passive forms" : "active",
                               translations = null, infinitive = null, infinitiveGloss = null) {
        const forms = line.split(" ");
        const table = {lemma, gloss, forms, tense, voice, translations, infinitive, infinitiveGloss};
        if (!verbTables.has(lemma)) verbTables.set(lemma, []);
        const tables = verbTables.get(lemma);
        const prior = tables.findIndex(t => t.tense === tense && t.voice === voice);
        if (prior === -1) tables.push(table);
        else tables[prior] = table;
        const register = (word, index) => verbForms.set(exact(word), {...table, index});
        if (tense === "Present indicative" && (!verbForms.has(exact(lemma)) || voice === "active")) register(lemma, 0);
        forms.forEach((form, i) => {
            for (const variant of form.split("/")) {
                register(variant.replace("(ν)", ""), i);
                if (variant.endsWith("(ν)")) register(variant.replace("(ν)", "ν"), i);
            }
        });
        if (infinitive) register(infinitive, null);
    }
    for (const [lemma, gloss, line] of [
        ["ἐκβαίνω","I step out","ἐκβαίνω ἐκβαίνεις ἐκβαίνει ἐκβαίνομεν ἐκβαίνετε ἐκβαίνουσι(ν)"],
        ["ἐλαύνω","I drive","ἐλαύνω ἐλαύνεις ἐλαύνει ἐλαύνομεν ἐλαύνετε ἐλαύνουσι(ν)"],
        ["σπεύδω","I hurry","σπεύδω σπεύδεις σπεύδει σπεύδομεν σπεύδετε σπεύδουσι(ν)"],
        ["πάρειμι","I am present","πάρειμι πάρει πάρεστι(ν) πάρεσμεν πάρεστε πάρεισι(ν)"],
        ["φημί","I say","φημί φῄς φησί(ν) φαμέν φατέ φασί(ν)"],
        ["δοκέω","I seem / think","δοκῶ δοκεῖς δοκεῖ δοκοῦμεν δοκεῖτε δοκοῦσι(ν)"],
        ["βούλομαι","I want / I wish","βούλομαι βούλει/βούλῃ βούλεται βουλόμεθα βούλεσθε βούλονται"],
        ["εἰμί","I am","εἰμί εἶ ἐστί(ν) ἐσμέν ἐστέ εἰσί(ν)"],
        ["ἔχω","I have","ἔχω ἔχεις ἔχει ἔχομεν ἔχετε ἔχουσι(ν)"],
        ["λέγω","I say / Speak","λέγω λέγεις λέγει λέγομεν λέγετε λέγουσι(ν)"],
        ["γράφω","I write","γράφω γράφεις γράφει γράφομεν γράφετε γράφουσι(ν)"],
        ["ἀκούω","I hear / Listen","ἀκούω ἀκούεις ἀκούει ἀκούομεν ἀκούετε ἀκούουσι(ν)"],
        ["βλέπω","I see / Look","βλέπω βλέπεις βλέπει βλέπομεν βλέπετε βλέπουσι(ν)"],
        ["γινώσκω","I know / Recognize","γινώσκω γινώσκεις γινώσκει γινώσκομεν γινώσκετε γινώσκουσι(ν)"],
        ["μανθάνω","I learn","μανθάνω μανθάνεις μανθάνει μανθάνομεν μανθάνετε μανθάνουσι(ν)"],
        ["διδάσκω","I teach","διδάσκω διδάσκεις διδάσκει διδάσκομεν διδάσκετε διδάσκουσι(ν)"],
        ["ποιέω","I do / Make","ποιῶ ποιεῖς ποιεῖ ποιοῦμεν ποιεῖτε ποιοῦσι(ν)"],
        ["λαμβάνω","I take / Receive","λαμβάνω λαμβάνεις λαμβάνει λαμβάνομεν λαμβάνετε λαμβάνουσι(ν)"],
        ["δίδωμι","I give","δίδωμι δίδως δίδωσι(ν) δίδομεν δίδοτε διδόασι(ν)"],
        ["ἔρχομαι","I come / Go","ἔρχομαι ἔρχῃ ἔρχεται ἐρχόμεθα ἔρχεσθε ἔρχονται"],
        ["πορεύομαι","I travel / Proceed","πορεύομαι πορεύῃ πορεύεται πορευόμεθα πορεύεσθε πορεύονται"],
        ["τρέχω","I run","τρέχω τρέχεις τρέχει τρέχομεν τρέχετε τρέχουσι(ν)"],
        ["φέρω","I carry / Bring","φέρω φέρεις φέρει φέρομεν φέρετε φέρουσι(ν)"],
        ["ἐσθίω","I eat","ἐσθίω ἐσθίεις ἐσθίει ἐσθίομεν ἐσθίετε ἐσθίουσι(ν)"],
        ["πίνω","I drink","πίνω πίνεις πίνει πίνομεν πίνετε πίνουσι(ν)"],
        ["καθεύδω","I sleep","καθεύδω καθεύδεις καθεύδει καθεύδομεν καθεύδετε καθεύδουσι(ν)"],
        ["ζητέω","I seek / Search","ζητῶ ζητεῖς ζητεῖ ζητοῦμεν ζητεῖτε ζητοῦσι(ν)"],
        ["σῴζω","I save; rescue; deliver","σῴζω σῴζεις σῴζει σῴζομεν σῴζετε σῴζουσι(ν)"],
        ["ὁράω","I see; perceive","ὁρῶ ὁρᾷς ὁρᾷ ὁρῶμεν ὁρᾶτε ὁρῶσι(ν)"],
        ["φοβέομαι","I fear; revere","φοβοῦμαι φοβῇ φοβεῖται φοβούμεθα φοβεῖσθε φοβοῦνται"],
        ["πιστεύω","I believe; trust","πιστεύω πιστεύεις πιστεύει πιστεύομεν πιστεύετε πιστεύουσι(ν)"],
        ["γίνομαι","I become; happen; come into being","γίνομαι γίνῃ γίνεται γινόμεθα γίνεσθε γίνονται"],
        ["ἀποστέλλω","I send away; dispatch","ἀποστέλλω ἀποστέλλεις ἀποστέλλει ἀποστέλλομεν ἀποστέλλετε ἀποστέλλουσι(ν)"],
        ["καλέω","I call; summon; name","καλῶ καλεῖς καλεῖ καλοῦμεν καλεῖτε καλοῦσι(ν)"],
        ["εὑρίσκω","I find; discover","εὑρίσκω εὑρίσκεις εὑρίσκει εὑρίσκομεν εὑρίσκετε εὑρίσκουσι(ν)"],
        ["ἐρωτάω","I ask; question; request","ἐρωτῶ ἐρωτᾷς ἐρωτᾷ ἐρωτῶμεν ἐρωτᾶτε ἐρωτῶσι(ν)"],
        ["ἀποκρίνομαι","I answer; reply","ἀποκρίνομαι ἀποκρίνῃ ἀποκρίνεται ἀποκρινόμεθα ἀποκρίνεσθε ἀποκρίνονται"],
        ["ἐγείρω","I raise; awaken","ἐγείρω ἐγείρεις ἐγείρει ἐγείρομεν ἐγείρετε ἐγείρουσι(ν)"],
        ["ἀνίστημι","I raise up; stand up","ἀνίστημι ἀνίστης ἀνίστησι(ν) ἀνίσταμεν ἀνίστατε ἀνιστᾶσι(ν)"],
        ["κάθημαι","I sit; am seated","κάθημαι κάθησαι κάθηται καθήμεθα κάθησθε κάθηνται"],
        ["ἵστημι","I stand; set; establish","ἵστημι ἵστης ἵστησι(ν) ἵσταμεν ἵστατε ἱστᾶσι(ν)"],
        ["μένω","I remain; stay; endure","μένω μένεις μένει μένομεν μένετε μένουσι(ν)"],
        ["φεύγω","I flee; escape","φεύγω φεύγεις φεύγει φεύγομεν φεύγετε φεύγουσι(ν)"],
        ["διώκω","I pursue; chase; persecute","διώκω διώκεις διώκει διώκομεν διώκετε διώκουσι(ν)"],
        ["ἀγαπάω","I love; cherish","ἀγαπῶ ἀγαπᾷς ἀγαπᾷ ἀγαπῶμεν ἀγαπᾶτε ἀγαπῶσι(ν)"],
        ["μισέω","I hate; detest","μισῶ μισεῖς μισεῖ μισοῦμεν μισεῖτε μισοῦσι(ν)"],
        ["τηρέω","I keep; guard; observe","τηρῶ τηρεῖς τηρεῖ τηροῦμεν τηρεῖτε τηροῦσι(ν)"],
        ["φυλάσσω","I guard; protect; keep","φυλάσσω φυλάσσεις φυλάσσει φυλάσσομεν φυλάσσετε φυλάσσουσι(ν)"],
        ["κρίνω","I judge; decide","κρίνω κρίνεις κρίνει κρίνομεν κρίνετε κρίνουσι(ν)"],
        ["ἀποθνῄσκω","I die","ἀποθνῄσκω ἀποθνῄσκεις ἀποθνῄσκει ἀποθνῄσκομεν ἀποθνῄσκετε ἀποθνῄσκουσι(ν)"],
        ["ζάω","I live","ζῶ ζῇς ζῇ ζῶμεν ζῆτε ζῶσι(ν)"],
        ["γεννάω","I beget; give birth to","γεννῶ γεννᾷς γεννᾷ γεννῶμεν γεννᾶτε γεννῶσι(ν)"],
        ["οἰκοδομέω","I build; construct","οἰκοδομῶ οἰκοδομεῖς οἰκοδομεῖ οἰκοδομοῦμεν οἰκοδομεῖτε οἰκοδομοῦσι(ν)"],
        ["καταστρέφω","I overturn; destroy","καταστρέφω καταστρέφεις καταστρέφει καταστρέφομεν καταστρέφετε καταστρέφουσι(ν)"],
        ["ἀνοίγω","I open","ἀνοίγω ἀνοίγεις ἀνοίγει ἀνοίγομεν ἀνοίγετε ἀνοίγουσι(ν)"],
        ["κλείω","I close; shut","κλείω κλείεις κλείει κλείομεν κλείετε κλείουσι(ν)"],
        ["βαίνω","I walk; step; go","βαίνω βαίνεις βαίνει βαίνομεν βαίνετε βαίνουσι(ν)"],
        ["πίπτω","I fall","πίπτω πίπτεις πίπτει πίπτομεν πίπτετε πίπτουσι(ν)"],
        ["βάλλω","I throw; cast; put","βάλλω βάλλεις βάλλει βάλλομεν βάλλετε βάλλουσι(ν)"],
        ["αἴρω","I lift; take up; carry away","αἴρω αἴρεις αἴρει αἴρομεν αἴρετε αἴρουσι(ν)"],
        ["ἄγω","I lead; bring","ἄγω ἄγεις ἄγει ἄγομεν ἄγετε ἄγουσι(ν)"],
        ["ἐξάγω","I lead out; bring forth","ἐξάγω ἐξάγεις ἐξάγει ἐξάγομεν ἐξάγετε ἐξάγουσι(ν)"],
        ["ὑπάρχω","I exist; belong; am","ὑπάρχω ὑπάρχεις ὑπάρχει ὑπάρχομεν ὑπάρχετε ὑπάρχουσι(ν)"],
        ["δύναμαι","I am able; can","δύναμαι δύνασαι δύναται δυνάμεθα δύνασθε δύνανται"],
        ["θέλω","I want; wish","θέλω θέλεις θέλει θέλομεν θέλετε θέλουσι(ν)"],
        ["ὀφείλω","I owe; ought","ὀφείλω ὀφείλεις ὀφείλει ὀφείλομεν ὀφείλετε ὀφείλουσι(ν)"],
        ["ἐπιθυμέω","I desire; long for","ἐπιθυμῶ ἐπιθυμεῖς ἐπιθυμεῖ ἐπιθυμοῦμεν ἐπιθυμεῖτε ἐπιθυμοῦσι(ν)"],
        ["παρακαλέω","I call upon; encourage; comfort","παρακαλῶ παρακαλεῖς παρακαλεῖ παρακαλοῦμεν παρακαλεῖτε παρακαλοῦσι(ν)"],
        ["εὐλογέω","I bless; praise","εὐλογῶ εὐλογεῖς εὐλογεῖ εὐλογοῦμεν εὐλογεῖτε εὐλογοῦσι(ν)"],
        ["δοξάζω","I glorify; honor","δοξάζω δοξάζεις δοξάζει δοξάζομεν δοξάζετε δοξάζουσι(ν)"],
        ["αἰνέω","I praise","αἰνῶ αἰνεῖς αἰνεῖ αἰνοῦμεν αἰνεῖτε αἰνοῦσι(ν)"],
        ["προσκυνέω","I bow down; worship","προσκυνῶ προσκυνεῖς προσκυνεῖ προσκυνοῦμεν προσκυνεῖτε προσκυνοῦσι(ν)"],
        ["προσεύχομαι","I pray","προσεύχομαι προσεύχῃ προσεύχεται προσευχόμεθα προσεύχεσθε προσεύχονται"],
        ["ἐπικαλέω","I call upon; name","ἐπικαλῶ ἐπικαλεῖς ἐπικαλεῖ ἐπικαλοῦμεν ἐπικαλεῖτε ἐπικαλοῦσι(ν)"],
        ["ἀναγινώσκω","I read","ἀναγινώσκω ἀναγινώσκεις ἀναγινώσκει ἀναγινώσκομεν ἀναγινώσκετε ἀναγινώσκουσι(ν)"],
        ["συνίημι","I understand","συνίημι συνίης συνίησι(ν) συνίεμεν συνίετε συνιᾶσι(ν)"],
        ["μελετάω","I meditate; practice","μελετῶ μελετᾷς μελετᾷ μελετῶμεν μελετᾶτε μελετῶσι(ν)"],
        ["ἐλπίζω","I hope; trust","ἐλπίζω ἐλπίζεις ἐλπίζει ἐλπίζομεν ἐλπίζετε ἐλπίζουσι(ν)"],
        ["ὑπομένω","I endure; remain","ὑπομένω ὑπομένεις ὑπομένει ὑπομένομεν ὑπομένετε ὑπομένουσι(ν)"],
        ["ὑπακούω","I obey; listen to","ὑπακούω ὑπακούεις ὑπακούει ὑπακούομεν ὑπακούετε ὑπακούουσι(ν)"],
        ["παρακούω","I disregard; refuse to listen","παρακούω παρακούεις παρακούει παρακούομεν παρακούετε παρακούουσι(ν)"],
        ["ἁμαρτάνω","I sin; miss the mark","ἁμαρτάνω ἁμαρτάνεις ἁμαρτάνει ἁμαρτάνομεν ἁμαρτάνετε ἁμαρτάνουσι(ν)"],
        ["ἐξομολογέομαι","I confess; acknowledge; give thanks","ἐξομολογοῦμαι ἐξομολογῇ ἐξομολογεῖται ἐξομολογούμεθα ἐξομολογεῖσθε ἐξομολογοῦνται"],
        ["μετανοέω","I repent; change my mind","μετανοῶ μετανοεῖς μετανοεῖ μετανοοῦμεν μετανοεῖτε μετανοοῦσι(ν)"],
        ["ἐλεέω","I have mercy on","ἐλεῶ ἐλεεῖς ἐλεεῖ ἐλεοῦμεν ἐλεεῖτε ἐλεοῦσι(ν)"],
        ["οἰκτίρω","I have compassion on","οἰκτίρω οἰκτίρεις οἰκτίρει οἰκτίρομεν οἰκτίρετε οἰκτίρουσι(ν)"],
        ["καθαρίζω","I cleanse; purify","καθαρίζω καθαρίζεις καθαρίζει καθαρίζομεν καθαρίζετε καθαρίζουσι(ν)"],
        ["ἁγιάζω","I make holy; sanctify","ἁγιάζω ἁγιάζεις ἁγιάζει ἁγιάζομεν ἁγιάζετε ἁγιάζουσι(ν)"],
        ["ἀδικέω","I do wrong; act unjustly","ἀδικῶ ἀδικεῖς ἀδικεῖ ἀδικοῦμεν ἀδικεῖτε ἀδικοῦσι(ν)"],
        ["δικαιόω","I justify; vindicate","δικαιῶ δικαιοῖς δικαιοῖ δικαιοῦμεν δικαιοῦτε δικαιοῦσι(ν)"],
        ["λυτρόω","I redeem; ransom","λυτρῶ λυτροῖς λυτροῖ λυτροῦμεν λυτροῦτε λυτροῦσι(ν)"],
        ["ῥύομαι","I rescue; deliver","ῥύομαι ῥύῃ ῥύεται ῥυόμεθα ῥύεσθε ῥύονται"],
        ["ἐλευθερόω","I set free","ἐλευθερῶ ἐλευθεροῖς ἐλευθεροῖ ἐλευθεροῦμεν ἐλευθεροῦτε ἐλευθεροῦσι(ν)"],
        ["δουλεύω","I serve as a slave","δουλεύω δουλεύεις δουλεύει δουλεύομεν δουλεύετε δουλεύουσι(ν)"],
        ["λατρεύω","I serve; worship","λατρεύω λατρεύεις λατρεύει λατρεύομεν λατρεύετε λατρεύουσι(ν)"],
        ["ἐργάζομαι","I work; labor","ἐργάζομαι ἐργάζῃ ἐργάζεται ἐργαζόμεθα ἐργάζεσθε ἐργάζονται"],
        ["κοπιάω","I toil; grow weary","κοπιῶ κοπιᾷς κοπιᾷ κοπιῶμεν κοπιᾶτε κοπιῶσι(ν)"],
        ["ἐπιστρέφω","I turn back; return","ἐπιστρέφω ἐπιστρέφεις ἐπιστρέφει ἐπιστρέφομεν ἐπιστρέφετε ἐπιστρέφουσι(ν)"],
        ["ἀναβαίνω","I go up; ascend","ἀναβαίνω ἀναβαίνεις ἀναβαίνει ἀναβαίνομεν ἀναβαίνετε ἀναβαίνουσι(ν)"],
        ["καταβαίνω","I go down; descend","καταβαίνω καταβαίνεις καταβαίνει καταβαίνομεν καταβαίνετε καταβαίνουσι(ν)"],
        ["εἰσέρχομαι","I enter; go in","εἰσέρχομαι εἰσέρχῃ εἰσέρχεται εἰσερχόμεθα εἰσέρχεσθε εἰσέρχονται"],
        ["ἐξέρχομαι","I go out; depart","ἐξέρχομαι ἐξέρχῃ ἐξέρχεται ἐξερχόμεθα ἐξέρχεσθε ἐξέρχονται"],
        ["προσέρχομαι","I approach; come near","προσέρχομαι προσέρχῃ προσέρχεται προσερχόμεθα προσέρχεσθε προσέρχονται"],
        ["παρέρχομαι","I pass by; pass away","παρέρχομαι παρέρχῃ παρέρχεται παρερχόμεθα παρέρχεσθε παρέρχονται"],
        ["ἀκολουθέω","I follow","ἀκολουθῶ ἀκολουθεῖς ἀκολουθεῖ ἀκολουθοῦμεν ἀκολουθεῖτε ἀκολουθοῦσι(ν)"],
        ["κατοικέω","I dwell; inhabit","κατοικῶ κατοικεῖς κατοικεῖ κατοικοῦμεν κατοικεῖτε κατοικοῦσι(ν)"],
        ["οἰκέω","I live / Dwell","οἰκῶ οἰκεῖς οἰκεῖ οἰκοῦμεν οἰκεῖτε οἰκοῦσι(ν)"],
        ["πονέω","I work / Toil","πονῶ πονεῖς πονεῖ πονοῦμεν πονεῖτε πονοῦσι(ν)"],
        ["φιλέω","I love / Like","φιλῶ φιλεῖς φιλεῖ φιλοῦμεν φιλεῖτε φιλοῦσι(ν)"],
        ["χαίρω","I rejoice / Am glad","χαίρω χαίρεις χαίρει χαίρομεν χαίρετε χαίρουσι(ν)"],
        ["γεωργέω","I farm / Cultivate","γεωργῶ γεωργεῖς γεωργεῖ γεωργοῦμεν γεωργεῖτε γεωργοῦσι(ν)"],
        ["στενάζω","I groan / Sigh","στενάζω στενάζεις στενάζει στενάζομεν στενάζετε στενάζουσι(ν)"],
        ["παρέχω","I provide / Supply","παρέχω παρέχεις παρέχει παρέχομεν παρέχετε παρέχουσι(ν)"],
        ["βαδίζω","I walk / Go","βαδίζω βαδίζεις βαδίζει βαδίζομεν βαδίζετε βαδίζουσι(ν)"],
        ["καθίζω","I sit / Sit down","καθίζω καθίζεις καθίζει καθίζομεν καθίζετε καθίζουσι(ν)"],
        ["σκάπτω","I dig","σκάπτω σκάπτεις σκάπτει σκάπτομεν σκάπτετε σκάπτουσι(ν)"],
        ["κάμνω","I grow tired / Am weary","κάμνω κάμνεις κάμνει κάμνομεν κάμνετε κάμνουσι(ν)"],
        ["φλέγω","I burn / Blaze","φλέγω φλέγεις φλέγει φλέγομεν φλέγετε φλέγουσι(ν)"],
        ["κατατρίβω","I wear out / Exhaust","κατατρίβω κατατρίβεις κατατρίβει κατατρίβομεν κατατρίβετε κατατρίβουσι(ν)"],
        ["ἡσυχάζω","I rest / Remain quiet","ἡσυχάζω ἡσυχάζεις ἡσυχάζει ἡσυχάζομεν ἡσυχάζετε ἡσυχάζουσι(ν)"],
        ["ἐπαίρω","I lift up / Raise","ἐπαίρω ἐπαίρεις ἐπαίρει ἐπαίρομεν ἐπαίρετε ἐπαίρουσι(ν)"],
        ["καταδύω","I set / Sink down","καταδύω καταδύεις καταδύει καταδύομεν καταδύετε καταδύουσι(ν)"],
        ["ὀκνέω","I shrink from / Hesitate","ὀκνῶ ὀκνεῖς ὀκνεῖ ὀκνοῦμεν ὀκνεῖτε ὀκνοῦσι(ν)"],
        ["εἰσάγω","I lead in; I take in","εἰσάγω εἰσάγεις εἰσάγει εἰσάγομεν εἰσάγετε εἰσάγουσι(ν)"],
        ["συλλαμβάνω","I help","συλλαμβάνω συλλαμβάνεις συλλαμβάνει συλλαμβάνομεν συλλαμβάνετε συλλαμβάνουσι(ν)"],
        ["προσχωρέω","I approach / Go toward","προσχωρῶ προσχωρεῖς προσχωρεῖ προσχωροῦμεν προσχωρεῖτε προσχωροῦσι(ν)"],
        ["φημί","I say","φημω φημεις φημει φημομεν φημετε φημουσι(ν)"],
        ["λείπω","I leave","λείπω λείπεις λείπει λείπομεν λείπετε λείπουσι(ν)"],
        ["λύω","I loosen / Release","λύω λύεις λύει λύομεν λύετε λύουσι(ν)"],
        ["ἐθέλω","I am willing / Wish","ἐθέλω ἐθέλεις ἐθέλει ἐθέλομεν ἐθέλετε ἐθέλουσι(ν)"],
        ["θεωρέω","I watch / See","θεωρῶ θεωρεῖς θεωρεῖ θεωροῦμεν θεωρεῖτε θεωροῦσι(ν)"],
        ["πείθω","I persuade","πείθω πείθεις πείθει πείθομεν πείθετε πείθουσι(ν)"],
        ["ἄπειμι","I am away / Absent","ἄπειμι ἄπει ἄπεστι(ν) ἄπεσμεν ἄπεστε ἄπεισι(ν)"],
        ["βοάω","I shout / Cry out","βοῶ βοᾷς βοᾷ βοῶμεν βοᾶτε βοῶσι(ν)"],
        ["τιμάω","I honor","τιμῶ τιμᾷς τιμᾷ τιμῶμεν τιμᾶτε τιμῶσι(ν)"],
        ["φυλάττω","I guard","φυλάττω φυλάττεις φυλάττει φυλάττομεν φυλάττετε φυλάττουσι(ν)"],
        ["ἀποφεύγω","I flee away / Escape","ἀποφεύγω ἀποφεύγεις ἀποφεύγει ἀποφεύγομεν ἀποφεύγετε ἀποφεύγουσι(ν)"],
        ["γιγνώσκω","I get to know / Learn / Recognize","γιγνώσκω γιγνώσκεις γιγνώσκει γιγνώσκομεν γιγνώσκετε γιγνώσκουσι(ν)"],
        ["ἥκω","I have come / Have arrived","ἥκω ἥκεις ἥκει ἥκομεν ἥκετε ἥκουσι(ν)"],
        ["θαυμάζω","I am amazed / Wonder at / Admire","θαυμάζω θαυμάζεις θαυμάζει θαυμάζομεν θαυμάζετε θαυμάζουσι(ν)"],
        ["πάσχω","I suffer / Experience","πάσχω πάσχεις πάσχει πάσχομεν πάσχετε πάσχουσι(ν)"],
        ["τύπτω","I strike / Hit","τύπτω τύπτεις τύπτει τύπτομεν τύπτετε τύπτουσι(ν)"],
        ["ἀποκτείνω","I kill","ἀποκτείνω ἀποκτείνεις ἀποκτείνει ἀποκτείνομεν ἀποκτείνετε ἀποκτείνουσι(ν)"],
        ["ἀφικνέομαι","I arrive / Arrive at (+ εἰς and accusative)","ἀφικνοῦμαι ἀφικνῇ ἀφικνεῖται ἀφικνούμεθα ἀφικνεῖσθε ἀφικνοῦνται"],
        ["βασιλεύω","I rule / Reign","βασιλεύω βασιλεύεις βασιλεύει βασιλεύομεν βασιλεύετε βασιλεύουσι(ν)"],
        ["βοηθέω","I come to the rescue / Aid (+ dative)","βοηθῶ βοηθεῖς βοηθεῖ βοηθοῦμεν βοηθεῖτε βοηθοῦσι(ν)"],
        ["γίγνομαι","I become / Happen","γίγνομαι γίγνῃ γίγνεται γιγνόμεθα γίγνεσθε γίγνονται"],
        ["δέχομαι","I receive","δέχομαι δέχῃ δέχεται δεχόμεθα δέχεσθε δέχονται"],
        ["ἐκφεύγω","I flee out / Escape","ἐκφεύγω ἐκφεύγεις ἐκφεύγει ἐκφεύγομεν ἐκφεύγετε ἐκφεύγουσι(ν)"],
        ["ἀπέρχομαι","I go away / Depart","ἀπέρχομαι ἀπέρχῃ ἀπέρχεται ἀπερχόμεθα ἀπέρχεσθε ἀπέρχονται"],
        ["πείθομαι","I obey (+ dative)","πείθομαι πείθῃ πείθεται πειθόμεθα πείθεσθε πείθονται"],
        ["πέμπω","I send","πέμπω πέμπεις πέμπει πέμπομεν πέμπετε πέμπουσι(ν)"],
        ["πλέω","I sail","πλέω πλεῖς πλεῖ πλέομεν πλεῖτε πλέουσι(ν)"],
        ["ἡγέομαι","I lead (+ dative)","ἡγοῦμαι ἡγῇ ἡγεῖται ἡγούμεθα ἡγεῖσθε ἡγοῦνται"],
        ["μάχομαι","I fight","μάχομαι μάχῃ μάχεται μαχόμεθα μάχεσθε μάχονται"],
        ["προχωρέω","I go forward / Advance","προχωρῶ προχωρεῖς προχωρεῖ προχωροῦμεν προχωρεῖτε προχωροῦσι(ν)"],
        ["μέλλω","I am about to / Intend / Am destined to (+ infinitive)","μέλλω μέλλεις μέλλει μέλλομεν μέλλετε μέλλουσι(ν)"],
        ["ὁρμάω","I set in motion / Rush / Hasten / Start","ὁρμῶ ὁρμᾷς ὁρμᾷ ὁρμῶμεν ὁρμᾶτε ὁρμῶσι(ν)"],
        ["παύω","I stop / Cause to cease; middle: I stop doing something","παύω παύεις παύει παύομεν παύετε παύουσι(ν)"],
        ["αἱρέω","I take / Capture","αἱρῶ αἱρεῖς αἱρεῖ αἱροῦμεν αἱρεῖτε αἱροῦσι(ν)"],
        ["ἐξαίρω","I lift / Raise","ἐξαίρω ἐξαίρεις ἐξαίρει ἐξαίρομεν ἐξαίρετε ἐξαίρουσι(ν)"],
        ["κελεύω","I order / Command / Tell someone to do something","κελεύω κελεύεις κελεύει κελεύομεν κελεύετε κελεύουσι(ν)"],
        ["περαίνω","I finish / Complete","περαίνω περαίνεις περαίνει περαίνομεν περαίνετε περαίνουσι(ν)"],
        ["δακρύω","I cry / Weep","δακρύω δακρύεις δακρύει δακρύομεν δακρύετε δακρύουσι(ν)"],
        ["ὑπέχω","I undergo / Endure","ὑπέχω ὑπέχεις ὑπέχει ὑπέχομεν ὑπέχετε ὑπέχουσι(ν)"],
        ["ἐμπίπτω","I fall into","ἐμπίπτω ἐμπίπτεις ἐμπίπτει ἐμπίπτομεν ἐμπίπτετε ἐμπίπτουσι(ν)"],
        ["ἕπομαι","I follow","ἕπομαι ἕπῃ ἕπεται ἑπόμεθα ἕπεσθε ἕπονται"],
        ["διαλέγομαι","I talk to / Converse with (+ dative)","διαλέγομαι διαλέγῃ διαλέγεται διαλεγόμεθα διαλέγεσθε διαλέγονται"],
        ["θεάομαι","I see / Watch / Look at","θεῶμαι θεᾷ θεᾶται θεώμεθα θεᾶσθε θεῶνται"],
        ["εὔχομαι","I pray / Pray to (+ dative)","εὔχομαι εὔχῃ εὔχεται εὐχόμεθα εὔχεσθε εὔχονται"],
        ["ἐπανέρχομαι","I come back / Return","ἐπανέρχομαι ἐπανέρχῃ ἐπανέρχεται ἐπανερχόμεθα ἐπανέρχεσθε ἐπανέρχονται"],
        ["αὐξάνω","I increase / Grow","αὐξάνω αὐξάνεις αὐξάνει αὐξάνομεν αὐξάνετε αὐξάνουσι(ν)"],
        ["καίω","I kindle / Burn (transitive)","καίω καίεις καίει καίομεν καίετε καίουσι(ν)"],
        ["κάομαι","I burn / Am on fire","κάομαι κάῃ κάεται καόμεθα κάεσθε κάονται"],
        ["σιγάω","I am silent / Keep quiet","σιγῶ σιγᾷς σιγᾷ σιγῶμεν σιγᾶτε σιγῶσι(ν)"],
        ["τέρπομαι","I enjoy myself / Enjoy (+ dative or participle)","τέρπομαι τέρπῃ τέρπεται τερπόμεθα τέρπεσθε τέρπονται"],
        ["νικάω","I defeat / Win","νικῶ νικᾷς νικᾷ νικῶμεν νικᾶτε νικῶσι(ν)"],
        ["καταλείπω","I leave behind / Desert","καταλείπω καταλείπεις καταλείπει καταλείπομεν καταλείπετε καταλείπουσι(ν)"],
        ["τρέπω","I turn something; middle: I turn myself / Turn","τρέπω τρέπεις τρέπει τρέπομεν τρέπετε τρέπουσι(ν)"],
        ["αἰτέω","I ask / Ask for","αἰτῶ αἰτεῖς αἰτεῖ αἰτοῦμεν αἰτεῖτε αἰτοῦσι(ν)"],
        ["κομίζω","I bring / Take","κομίζω κομίζεις κομίζει κομίζομεν κομίζετε κομίζουσι(ν)"],
        ["κόπτω","I strike / Knock (on a door)","κόπτω κόπτεις κόπτει κόπτομεν κόπτετε κόπτουσι(ν)"],
        ["σκοπέω","I look at / Examine / Consider","σκοπῶ σκοπεῖς σκοπεῖ σκοποῦμεν σκοπεῖτε σκοποῦσι(ν)"],
        ["νοσέω","I am sick / Ill","νοσῶ νοσεῖς νοσεῖ νοσοῦμεν νοσεῖτε νοσοῦσι(ν)"],
        ["ὠφελέω","I help / Benefit","ὠφελῶ ὠφελεῖς ὠφελεῖ ὠφελοῦμεν ὠφελεῖτε ὠφελοῦσι(ν)"],
        ["ἀπορέω","I am at a loss / Am puzzled","ἀπορῶ ἀπορεῖς ἀπορεῖ ἀποροῦμεν ἀπορεῖτε ἀποροῦσι(ν)"],
        ["φροντίζω","I worry / Care","φροντίζω φροντίζεις φροντίζει φροντίζομεν φροντίζετε φροντίζουσι(ν)"],
        ["ἐξηγέομαι","I relate / Explain / Describe","ἐξηγοῦμαι ἐξηγῇ ἐξηγεῖται ἐξηγούμεθα ἐξηγεῖσθε ἐξηγοῦνται"],
        ["φαίνομαι","I appear / Seem","φαίνομαι φαίνῃ φαίνεται φαινόμεθα φαίνεσθε φαίνονται"],
        ["ἐρέσσω","I row","ἐρέσσω ἐρέσσεις ἐρέσσει ἐρέσσομεν ἐρέσσετε ἐρέσσουσι(ν)"],
        ["ἀμύνω","I ward off / Defend; middle: defend myself against","ἀμύνω ἀμύνεις ἀμύνει ἀμύνομεν ἀμύνετε ἀμύνουσι(ν)"],
        ["ὀργίζομαι","I become angry / Am angry","ὀργίζομαι ὀργίζῃ ὀργίζεται ὀργιζόμεθα ὀργίζεσθε ὀργίζονται"],
        ["ἐκπέμπω","I send out / Send against","ἐκπέμπω ἐκπέμπεις ἐκπέμπει ἐκπέμπομεν ἐκπέμπετε ἐκπέμπουσι(ν)"],
        ["πράττω","I fare / Do / Accomplish","πράττω πράττεις πράττει πράττομεν πράττετε πράττουσι(ν)"],
        ["προσβάλλω","I attack (+ dative)","προσβάλλω προσβάλλεις προσβάλλει προσβάλλομεν προσβάλλετε προσβάλλουσι(ν)"],
        ["συμβάλλω","I join battle; middle: I join battle with (+ dative)","συμβάλλω συμβάλλεις συμβάλλει συμβάλλομεν συμβάλλετε συμβάλλουσι(ν)"],
        ["συνέρχομαι","I come together / Assemble","συνέρχομαι συνέρχῃ συνέρχεται συνερχόμεθα συνέρχεσθε συνέρχονται"],
        ["χράομαι","I use / Enjoy (+ dative)","χρῶμαι χρῇ χρῆται χρώμεθα χρῆσθε χρῶνται"],
        ["ἀγγέλλω","I announce / Tell","ἀγγέλλω ἀγγέλλεις ἀγγέλλει ἀγγέλλομεν ἀγγέλλετε ἀγγέλλουσι(ν)"],
        ["ἀναχωρέω","I retreat / Withdraw","ἀναχωρῶ ἀναχωρεῖς ἀναχωρεῖ ἀναχωροῦμεν ἀναχωρεῖτε ἀναχωροῦσι(ν)"],
        ["ἀντέχω","I resist (+ dative)","ἀντέχω ἀντέχεις ἀντέχει ἀντέχομεν ἀντέχετε ἀντέχουσι(ν)"],
        ["διέρχομαι","I go through / Pass through","διέρχομαι διέρχῃ διέρχεται διερχόμεθα διέρχεσθε διέρχονται"],
        ["παραγίγνομαι","I arrive","παραγίγνομαι παραγίγνῃ παραγίγνεται παραγιγνόμεθα παραγίγνεσθε παραγίγνονται"],
        ["φράζω","I show / Tell / Explain","φράζω φράζεις φράζει φράζομεν φράζετε φράζουσι(ν)"],
        ["ἀναγκάζω","I compel / Force","ἀναγκάζω ἀναγκάζεις ἀναγκάζει ἀναγκάζομεν ἀναγκάζετε ἀναγκάζουσι(ν)"],
        ["διαφθείρω","I destroy","διαφθείρω διαφθείρεις διαφθείρει διαφθείρομεν διαφθείρετε διαφθείρουσι(ν)"],
        ["εἴκω","I yield / Give way (+ dative)","εἴκω εἴκεις εἴκει εἴκομεν εἴκετε εἴκουσι(ν)"],
        ["βλάπτω","I harm / Hurt","βλάπτω βλάπτεις βλάπτει βλάπτομεν βλάπτετε βλάπτουσι(ν)"],
        ["δηλόω","I show / Make clear","δηλῶ δηλοῖς δηλοῖ δηλοῦμεν δηλοῦτε δηλοῦσι(ν)"],
        ["ἐπιπλέω","I sail against (+ dative or εἰς and accusative)","ἐπιπλέω ἐπιπλεῖς ἐπιπλεῖ ἐπιπλέομεν ἐπιπλεῖτε ἐπιπλέουσι(ν)"],
        ["ναυμαχέω","I fight by sea / Fight a naval battle","ναυμαχῶ ναυμαχεῖς ναυμαχεῖ ναυμαχοῦμεν ναυμαχεῖτε ναυμαχοῦσι(ν)"],
        ["πειράω","I try / Attempt","πειρῶ πειρᾷς πειρᾷ πειρῶμεν πειρᾶτε πειρῶσι(ν)"],
        ["συμπίπτω","I clash with (+ dative)","συμπίπτω συμπίπτεις συμπίπτει συμπίπτομεν συμπίπτετε συμπίπτουσι(ν)"],
        ["ἐπίσταμαι","I understand / Know","ἐπίσταμαι ἐπίστασαι ἐπίσταται ἐπιστάμεθα ἐπίστασθε ἐπίστανται"],
        ["καταλαμβάνω","I overtake / Catch","καταλαμβάνω καταλαμβάνεις καταλαμβάνει καταλαμβάνομεν καταλαμβάνετε καταλαμβάνουσι(ν)"],
        ["κεῖμαι","I lie / Am situated","κεῖμαι κεῖσαι κεῖται κείμεθα κεῖσθε κεῖνται"],
        ["κατάκειμαι","I lie down","κατάκειμαι κατάκεισαι κατάκειται κατακείμεθα κατάκεισθε κατάκεινται"],
        ["στρατεύω","I wage war / Campaign","στρατεύω στρατεύεις στρατεύει στρατεύομεν στρατεύετε στρατεύουσι(ν)"],
        ["συναγείρω","I gather / Assemble","συναγείρω συναγείρεις συναγείρει συναγείρομεν συναγείρετε συναγείρουσι(ν)"],
        ["τελευτάω","I end / Die","τελευτῶ τελευτᾷς τελευτᾷ τελευτῶμεν τελευτᾶτε τελευτῶσι(ν)"],
        ["λυπέω","I grieve / Vex / Cause pain; passive: I am grieved or distressed","λυπῶ λυπεῖς λυπεῖ λυποῦμεν λυπεῖτε λυποῦσι(ν)"],
        ["πολιορκέω","I besiege","πολιορκῶ πολιορκεῖς πολιορκεῖ πολιορκοῦμεν πολιορκεῖτε πολιορκοῦσι(ν)"]
    ]) registerVerbTable(lemma, gloss, line);
    // κελεύω: aorist active indicative, including movable nu in the third singular.
    // Attested forms checked against Perseus/Scaife ATLAS, lemma 2349.
    registerVerbTable("κελεύω", "I order / Command / Tell someone to do something",
        "ἐκέλευσα ἐκέλευσας ἐκέλευσε(ν) ἐκελεύσαμεν ἐκελεύσατε ἐκέλευσαν",
        "Aorist indicative", "active",
        ["I ordered", "You ordered (singular)", "He, she or it ordered",
         "We ordered", "You ordered (plural)", "They ordered"]);
    // παρασκευάζω: active and middle/passive present paradigms, plus non-finite aliases.
    // Scaife ATLAS lemma 31 and the regular thematic present endings.
    registerVerbTable("παρασκευάζω", "I prepare / Get ready",
        "παρασκευάζω παρασκευάζεις παρασκευάζει παρασκευάζομεν παρασκευάζετε παρασκευάζουσι(ν)",
        "Present indicative", "active",
        ["I prepare", "You prepare (singular)", "He, she or it prepares", "We prepare", "You prepare (plural)", "They prepare"],
        "παρασκευάζειν", "to prepare");
    registerVerbTable("παρασκευάζω", "I get ready / I am prepared",
        "παρασκευάζομαι παρασκευάζῃ παρασκευάζεται παρασκευαζόμεθα παρασκευάζεσθε παρασκευάζονται",
        "Present indicative", "middle/passive",
        ["I get ready", "You get ready (singular)", "He, she or it gets ready", "We get ready", "You get ready (plural)", "They get ready"],
        "παρασκευάζεσθαι", "to get ready / to be prepared");
    for (const form of ["ἐστι", "ἐστιν", "ἔστι", "ἔστιν"]) {
        verbForms.set(form, verbForms.get("ἐστί"));
    }

    // Preview a form without changing the source card or passage token.
    // Keep the selected form's translation separate from the dictionary entry.
    function translateWord(form) {
        const line = byId("wordTranslation");
        if (!line || dialog.dataset.mode !== "passage") return;
        const gloss = window.passageGlosses?.get(exact(form));
        line.textContent = gloss || "";
        line.hidden = !gloss;
    }

    let previewing = false;
    function preview(row, form, meaning, parse) {
        previewing = true;
        for (const item of byId("caseList").children) {
            item.className = item === row ? "match" : "";
        }
        byId("activeWord").textContent = form;
        translateWord(form);
        byId("wordMeaning").textContent = meaning;
        byId("wordParse").textContent = parse;
    }

    function renderVerb(verb, list) {
        const {lemma, index} = verb;
        const persons = ["1st singular", "2nd singular", "3rd singular",
                         "1st plural", "2nd plural", "3rd plural"];
        const subjects = ["I", "You (one person)", "He, she or it", "We", "You (several people)", "They"];
        const choices = verbTables.get(lemma) || [verb];
        let currentIndex = index;
        const parse = (table, i) => i === null
            ? table.tense.replace(" indicative", "") + " " + table.voice + " infinitive"
            : table.tense + " · " + table.voice + " · " + persons[i];
        function draw(table, switching = false) {
            list.replaceChildren();
            if (currentIndex === null && !table.infinitive) currentIndex = 0;
            byId("wordMeaning").textContent = (dialog.dataset.mode === "passage" ? "Dictionary entry · " : "") + lemma + " · " + table.gloss;
            byId("wordParse").textContent = parse(table, currentIndex);
            const appendForm = (form, i) => {
                const row = document.createElement("details");
                const summary = document.createElement("summary");
                const label = document.createElement("span");
                const hint = document.createElement("p");
                summary.textContent = i === null ? "Infinitive" : persons[i];
                label.lang = "grc";
                label.textContent = form.replace("/", " / ");
                summary.append(label);
                if (i === currentIndex) row.className = "match";
                hint.textContent = i === null ? table.infinitiveGloss : table.translations?.[i] || (lemma === "βούλομαι"
                    ? ["I want", "You want (singular)", "He, she or it wants", "We want", "You want (plural)", "They want"][i]
                    : "Subject · " + subjects[i]);
                const meaning = lemma + " · " + (table.translations || lemma === "βούλομαι" ? hint.textContent : table.gloss);
                summary.onclick = () => {
                    currentIndex = i;
                    preview(row, label.textContent, meaning, parse(table, i));
                };
                row.append(summary, hint);
                list.append(row);
                if (switching && i === currentIndex) {
                    preview(row, label.textContent, meaning, parse(table, i));
                }
            };
            if (table.infinitive) appendForm(table.infinitive, null);
            table.forms.forEach(appendForm);
        }
        picker.setAttribute("aria-label", "Conjugation table");
        if (choices.length > 1) {
            for (const [i, table] of choices.entries()) picker.add(new Option(table.tense + " · " + table.voice, i));
            picker.hidden = false;
            picker.selectedIndex = choices.findIndex(table => table.tense === verb.tense && table.voice === verb.voice);
            picker.onchange = () => draw(choices[picker.selectedIndex], true);
        }
        draw(verb);
    }

    // Passage forms outside the six finite present indicative forms.
    const notes = new Map([
        ["βοηθεῖν", ["βοηθέω · to help", "Present active infinitive · no case. The person helped is in the dative, as in βοηθεῖν ἡμῖν (“to help us”)."]],
        ["εὔχου", ["εὔχομαι · pray!", "Present middle imperative · 2nd singular"]],
        ["ποιεῖν", ["ποιέω · to do / make", "Present active infinitive · no case"]],
        ["φέρειν", ["φέρω · to carry / bring", "Present active infinitive · no case"]],
        ["σπεύδειν", ["σπεύδω · to hurry", "Present active infinitive · no case"]],
        ["αἰτεῖν", ["αἰτέω · to ask / request", "Present active infinitive · no case"]],
        ["δέχεσθαι", ["δέχομαι · to receive / accept", "Present middle infinitive · no case"]]
    ]);
    // Explicit forms from the reading deck. Endings alone can be ambiguous.
    const passageInfinitives = new Set((
        "αἴρειν φέρειν ἐκφέρειν βαδίζειν ἐπαίρειν καθεύδειν πονεῖν σπεύδειν θεωρεῖν ἰέναι πείθειν ἐπανιέναι καταβάλλειν ὁρᾶν γιγνώσκειν λέγειν " +
        "ἀκούειν πέμπειν ἐσθίειν βοηθεῖν σῴζειν μένειν ἀποφεύγειν πλεῖν παρασκευάζειν εἰσβαίνειν εἰσιέναι ἕπεσθαι ποιεῖν θερμαίνειν ἅψεσθαι " +
        "τιμᾶν ζητεῖν ἄγειν ἐργάζεσθαι θεᾶσθαι πορεύεσθαι εἶναι παύεσθαι καθίζεσθαι προχωρεῖν ὠνεῖσθαι ἀναβαίνειν καταβαίνειν παρέχειν " +
        "κωμάζειν αἰτεῖν δέχεσθαι ὠφελεῖν κομίζειν εὔχεσθαι ἰᾶσθαι μάχεσθαι παρασχεῖν παρασκευάζεσθαι καταλιπεῖν χαίρειν ἀφικέσθαι " +
        "ἀπορεῖν πλεύσεσθαι ῥίπτειν μαθεῖν καταστρέψασθαι πράττειν ἀμύνειν ἀποφεύξεσθαι προσβαλεῖν νικήσειν χρῆσθαι λαβεῖν φυλάττειν " +
        "ἰδεῖν ἀγγέλλειν ἀντέχειν εἴκειν ἀποφυγεῖν συμβαλεῖν ἀποπλεῖν κλύειν ἐκφυγεῖν θνῄσκειν εἰσβιάζεσθαι καθαιρεῖν γίγνεσθαι ἐρέσσειν " +
        "πήγνυσθαι ἀροῦν παρεῖναι ποιῆσαι λῦσαι πρᾶξαι ἀποπέμψαι νικῆσαι ἀναγκάσαι διαφθεῖραι ἐξεῖναι περιθεῖναι"
    ).split(" "));

    function caseNote(text = "", title = "No case") {
        const line = byId("caseNote");
        if (!line || dialog.dataset.mode !== "passage") return;
        line.textContent = text ? title + " · " + text : "";
        line.hidden = !text;
    }

    const lookup = new Map();
    // Present middle participle of ἡγέομαι, in the same case order as nouns.
    const leading = [
        ["masculine singular", "ἡγούμενος ἡγουμένου ἡγουμένῳ ἡγούμενον ἡγούμενε"],
        ["masculine plural", "ἡγούμενοι ἡγουμένων ἡγουμένοις ἡγουμένους ἡγούμενοι"],
        ["feminine singular", "ἡγουμένη ἡγουμένης ἡγουμένῃ ἡγουμένην ἡγουμένη"],
        ["feminine plural", "ἡγούμεναι ἡγουμένων ἡγουμέναις ἡγουμένας ἡγούμεναι"],
        ["neuter singular", "ἡγούμενον ἡγουμένου ἡγουμένῳ ἡγούμενον ἡγούμενον"],
        ["neuter plural", "ἡγούμενα ἡγουμένων ἡγουμένοις ἡγούμενα ἡγούμενα"]
    ].map(([number, line]) => ({
        lemma: "ἡγέομαι", manual: true, meaning: "ἡγέομαι · present middle participle · leading",
        number, words: line.split(" ")
    }));
    for (const entry of leading) {
        entry.group = leading;
        for (const form of new Set(entry.words)) {
            if (!lookup.has(form)) lookup.set(form, []);
            lookup.get(form).push(entry);
        }
    }
    const picker = document.createElement("select");
    picker.setAttribute("aria-label", "Declension table");
    const credit = document.createElement("p");
    credit.innerHTML = 'Case forms adapted from <a href="https://kaikki.org/dictionary/Ancient%20Greek/index.html" target="_blank" rel="noopener">Kaikki</a> · <a target="_blank" rel="noopener"></a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>';
    byId("caseList").before(picker);
    byId("caseList").after(credit);
    let selected;
    fetch("cases.json?v=deck2").then(response => {
        if (!response.ok) throw new Error("Case data unavailable");
        return response.json();
    }).then(data => {
        for (const [word, note] of Object.entries(data.notes || {})) notes.set(exact(word), note);
        for (const [lemma, {gloss, tables, manual}] of Object.entries(data.entries)) {
            const group = Object.entries(tables).map(([number, words]) =>
                ({lemma, manual, meaning:gloss, number, words}));
            for (const entry of group) {
                entry.group = group;
                for (const form of new Set(entry.words.map(exact))) {
                    if (form === "–") continue;
                    if (!lookup.has(form)) lookup.set(form, []);
                    lookup.get(form).push(entry);
                }
            }
        }
        if (dialog.open && selected && !previewing) select(selected);
    }).catch(error => console.warn("Using built-in case data", error));

    function caseMeaning(entry, form) {
        if (exact(form) === "ἡμῖν") return "ἡμεῖς · us / to us / for us";
        return entry.meaning;
    }

    // Additional source-backed paradigms for Passage Mode. Keep the existing
    // hand-curated tables and contextual notes, and fill gaps without guessing
    // a single context-specific parse for an ambiguous surface form.
    let additionalMorphology = null;
    const sourceCredit = document.createElement("p");
    sourceCredit.hidden = true;
    credit.after(sourceCredit);
    const sourceLinks = {
        kaikki: ["Wiktionary via Kaikki · CC BY-SA 4.0", "https://kaikki.org/dictionary/Ancient%20Greek/index.html"],
        morpheus: ["Perseus Morpheus · generated analysis", "https://github.com/perseids-tools/morpheus"],
        manual: ["Manually reviewed paradigm", "morphology-sources.md"]
    };
    function showSource(table) {
        const source = sourceLinks[table.source] || sourceLinks.kaikki;
        sourceCredit.replaceChildren();
        const link = document.createElement("a");
        link.textContent = source[0];
        link.href = source[1];
        link.target = "_blank";
        link.rel = "noopener";
        sourceCredit.append(link);
        if (table.source === "kaikki" && table.headword) {
            const contributor = document.createElement("a");
            contributor.href = "https://en.wiktionary.org/wiki/" + encodeURIComponent(table.headword) + "#Ancient_Greek";
            contributor.textContent = "Wiktionary entry";
            contributor.target = "_blank";
            contributor.rel = "noopener";
            sourceCredit.append(" · ", contributor);
        }
        const details = document.createElement("a");
        details.href = "morphology-sources.md";
        details.textContent = "Data and attribution";
        sourceCredit.append(" · ", details);
        sourceCredit.hidden = false;
    }
    if (document.querySelector(".passageMode")) {
        Promise.all(Array.from({length: 8}, (_, i) =>
            fetch("passage-morphology-" + i + ".json?v=f4b9213f").then(response => {
                if (!response.ok) throw new Error("Additional morphology unavailable");
                return response.json();
            })
        )).then(parts => {
            additionalMorphology = {words: {}, tables: {}, lexical: {}, wordNotes: {}, accentFallback: new Set()};
            for (const part of parts) {
                Object.assign(additionalMorphology.words, part.words);
                Object.assign(additionalMorphology.tables, part.tables);
                Object.assign(additionalMorphology.lexical, part.lexical);
                Object.assign(additionalMorphology.wordNotes, part.wordNotes || {});
                for (const word of part.accentFallback || []) additionalMorphology.accentFallback.add(word);
            }
            if (dialog.open && selected && !previewing) select(selected);
        }).catch(error => console.warn("Using existing grammar dictionary", error));
    }
    function renderAdditional(word, list, note) {
        const token = exact(word);
        const data = additionalMorphology;
        if (!data) return false;
        const refs = (data.words[token] || []).filter(([id]) => data.tables[id]);
        if (!refs.length) return false;
        const choices = refs.map(([id, match]) => ({table: data.tables[id], match}));
        // Prefer the manually provided dictionary form when a note disambiguates it.
        if (note) {
            const lemma = exact(note[0].split(" · ")[0]);
            choices.sort((a,b) => Number(exact(b.table.lemma) === lemma) - Number(exact(a.table.lemma) === lemma));
        }
        const accentVariant = data.accentFallback.has(token);
        const ambiguous = choices.length > 1;
        const original = byId("activeWord").textContent;
        picker.setAttribute("aria-label", "Grammar paradigm");
        for (const [i, {table}] of choices.entries()) {
            picker.add(new Option(table.lemma + " · " + table.label, i));
        }
        picker.hidden = choices.length < 2;
        picker.selectedIndex = 0;
        function draw(switching = false) {
            const {table, match} = choices[picker.selectedIndex];
            list.replaceChildren();
            showSource(table);
            const meaning = (table.headword !== table.lemma ? table.headword + " ← " : "") +
                table.lemma + (table.gloss ? " · " + table.gloss : "");
            byId("activeWord").textContent = original;
            translateWord(word);
            byId("wordMeaning").textContent = !switching && note
                ? "Dictionary entry · " + note[0] : "Dictionary entry · " + meaning;
            byId("wordParse").textContent = !switching && note
                ? note[1].split(" · no case")[0]
                : (ambiguous || accentVariant || data.wordNotes[token]?.includes("likely intended") || data.wordNotes[token]?.includes("appears to intend") ? "Possible form · " : "Form matches · ") +
                  (match.length === 1 && match[0] === "Infinitive"
                    ? table.label.replace(" indicative", "") + " infinitive"
                    : table.label + " · " + match.join(" or "));
            const warning = (ambiguous ? "Several analyses are possible; choose the grammar table that fits the sentence. " : "") +
                (accentVariant ? "Matched with accent variation; check the reading context. " : "") +
                (table.source === "morpheus" ? "Forms verified by the local morphological analyzer; some paradigms may have unfilled slots." : "");
            const contextual = data.wordNotes[token];
            if (contextual) caseNote(contextual + (warning ? " " + warning : ""), "In this sentence");
            else if (warning) caseNote(warning, "Grammar notes");
            else if (!note) caseNote(table.kind === "case"
                ? "These are case forms of this word; the appropriate case depends on the sentence."
                : "Finite verb forms have person and number; infinitives do not.", "Grammar");
            for (const [label, forms] of table.rows) {
                const row = document.createElement("details");
                const summary = document.createElement("summary");
                const value = document.createElement("span");
                const hint = document.createElement("p");
                summary.textContent = label;
                value.lang = "grc";
                value.textContent = forms.join(" / ");
                summary.append(value);
                if (match.includes(label)) row.className = "match";
                hint.textContent = table.label + " · " + label;
                summary.onclick = () => preview(row, value.textContent, meaning, table.label + " · " + label);
                row.append(summary, hint);
                list.append(row);
            }
        }
        picker.onchange = () => draw(true);
        draw();
        return true;
    }
    function renderSourceAnalysis(word) {
        const values = additionalMorphology?.lexical[exact(word)] || [];
        if (!values.length) return false;
        const indeclinables = values.filter(v => /indeclinable/i.test(v.parse));
        const items = (indeclinables.length ? indeclinables : values).slice(0, 6);
        byId("wordMeaning").textContent = [...new Set(items.map(a => a.lemma + (a.gloss ? " · " + a.gloss : "")))].join(" / ");
        byId("wordParse").textContent = [...new Set(items.map(a => a.parse))].join(" / ");
        caseNote(indeclinables.length
            ? "This word does not take grammatical case or conjugation."
            : "The source identifies this form, but a reliable full paradigm was not found. No missing forms have been invented.", "Grammar");
        showSource({source: items[0].source || "kaikki"});
        return true;
    }

    function select(button) {
        for (const item of strip.querySelectorAll("button")) {
            item.setAttribute("aria-pressed", String(item === button));
        }
        const word = button.textContent.replace(/\(ν\)$/u, "");
        const k = /^(ἥ|ὅ|οἵ|αἵ|ὧ|ὅς|ἣ|ὃ)$/u.test(word) ? word : key(word);
        selected = button;
        previewing = false;
        const entries = lookup.get(exact(word)) || forms.get(k) || [];
        picker.hidden = credit.hidden = sourceCredit.hidden = true;
        picker.setAttribute("aria-label", "Declension table");
        picker.onchange = null;
        picker.replaceChildren();
        const list = byId("caseList");
        list.replaceChildren();
        byId("activeWord").textContent = button.textContent;
        translateWord(word);
        caseNote();
        const note = notes.get(exact(word));
        const existingVerb = verbForms.get(exact(word));
        if (dialog.dataset.mode === "passage" &&
            (!entries.length && !existingVerb || note) &&
            !/preposition|adverb|particle|conjunction|interjection|indeclinable/i.test(note?.[1] || "") &&
            renderAdditional(word, list, note)) return;
        if (note) {
            byId("wordMeaning").textContent = dialog.dataset.mode === "passage" && note[0].includes(" · ")
                ? "Dictionary form · " + note[0].split(" · ")[0] : note[0];
            byId("wordParse").textContent = note[1];
            if (dialog.dataset.mode === "passage") {
                byId("wordParse").textContent = note[1].split(" · no case")[0];
                if (exact(word) === "βοηθεῖν") {
                    caseNote("An infinitive names an action. With βοηθέω, the person helped takes the dative. In βοηθεῖν ἡμῖν (“to help us”), ἡμῖν is dative plural.");
                } else if (exact(word) === "εὔχου") {
                    caseNote("This is a command to one person. Myrrhine tells her husband to pray. The gods he addresses, τοῖς θεοῖς, are in the dative plural.");
                } else if (/infinitive/i.test(note[1])) {
                    caseNote("An infinitive names an action and does not change for case.");
                } else if (/imperative/i.test(note[1])) {
                    caseNote("An imperative gives a command. Its ending marks person and number.");
                } else if (/indicative/i.test(note[1])) {
                    caseNote("This verb form marks person and number instead of case.");
                } else if (/preposition/i.test(note[1])) {
                    caseNote("A preposition can govern the case of its object while keeping its own form.");
                } else if (/adverb|particle|conjunction|interjection/i.test(note[1])) {
                    caseNote("This word is indeclinable. Its ending does not change for case.");
                }
            }
            return;
        }
        // Preserve case analyses for ambiguous forms such as μάχῃ.
        const verb = verbForms.get(exact(word));
        if (verb && !entries.length) {
            const tokens = [...strip.querySelectorAll("button")];
            const previousWord = tokens[tokens.indexOf(button) - 1]?.textContent;
            if (dialog.dataset.mode === "passage" && verb.lemma === "κελεύω" &&
                previousWord && exact(previousWord) === "χαίρειν") {
                caseNote("Literally ‘he bade [them] rejoice’; χαίρειν κελεύω is an idiom meaning to greet or bid farewell. Here he bids farewell. The finite verb is conjugated for person and number.", "In this sentence");
            } else if (verb.index === null) {
                if (exact(word) === "παρασκευάζεσθαι" && previousWord && ["ἐκέλευσε", "ἐκέλευσεν"].includes(exact(previousWord))) {
                    caseNote("Here the middle infinitive means ‘to get ready’. It completes the order expressed by κελεύω; πάντας is the people ordered to get ready. An infinitive has no person or number.", "In this sentence");
                } else {
                    caseNote("An infinitive names an action and does not have person, number or case.");
                }
            } else {
                caseNote("This verb form marks person and number instead of case.");
            }
            return renderVerb(verb, list);
        }
        if (dialog.dataset.mode === "passage" && !entries.length && renderSourceAnalysis(word)) return;
        if (dialog.dataset.mode === "passage" && !entries.length && passageInfinitives.has(exact(word))) {
            byId("wordMeaning").textContent = "";
            byId("wordParse").textContent = "Infinitive";
            caseNote("An infinitive names an action and does not change for case.");
            return;
        }
        byId("wordMeaning").textContent = entries.length
            ? [...new Set(entries.map(e => caseMeaning(e, word)))].join(" / ")
            : other.get(k) || (window.passageGlosses?.has(exact(word)) ? "" : "No analysis available for this form yet.");
        const vocab = dialog.dataset.mode === "vocabulary";
        if (vocab && !entries.length) {
            byId("wordMeaning").textContent = other.get(k) || "Analysis unavailable";
            byId("wordParse").textContent = other.has(k)
                ? "This form does not take a case."
                : "This form hasn’t been added to the grammar dictionary yet.";
            return;
        }
        const leadingHere = !vocab && exact(word) === "ἡγούμενοι"
            && strip.querySelectorAll("button").length > 0
            && [...strip.querySelectorAll("button")].some(b => exact(b.textContent) === "βαδίζουσι");
        function explainLeading(form, i) {
            if (leadingHere && i === 0 && form === "ἡγούμενοι") {
                caseNote("The same people are walking (βαδίζουσι) and leading. The participle agrees with that implied “they.” With ἡγέομαι, the person being led is in the dative, so τῷ παιδί means “the boy.”", "In this sentence");
            } else if (entries[0].group === leading) {
                caseNote("This participle agrees in case, number and gender with the person or thing it describes.", "Participle");
            }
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
            : other.has(k) ? "This word does not take a case." : "This form hasn’t been added to the grammar dictionary yet.";
        if (!entries.length) return;
        if (leadingHere) byId("wordParse").textContent = "Nominative masculine plural";
        explainLeading(exact(word), 0);
        for (const [i,e] of choices.entries()) {
            const name = e.lemma || e.meaning;
            picker.add(new Option(name + " · " + e.number, i));
        }
        picker.hidden = choices.length < 2;
        picker.selectedIndex = choices.indexOf(entries[0]);
        let selectedCase = entries[0].words.findIndex(form => matchesWord(entries[0], form));
        function render(switchingTable = false) {
            const entry = choices[picker.selectedIndex];
            list.replaceChildren();
            credit.hidden = !entry.lemma || !!entry.manual;
            if (entry.lemma) {
                const link = credit.querySelectorAll("a")[1];
                link.href = "https://en.wiktionary.org/wiki/" + encodeURIComponent(entry.lemma) + "#Ancient_Greek";
                link.textContent = "Wiktionary contributors";
            }
            cases.forEach(([name,hint], i) => {
                if (entry.words[i] === "–") return;
                const row = document.createElement("details");
                const summary = document.createElement("summary");
                const label = document.createElement("span");
                const explanation = document.createElement("p");
                row.dataset.caseIndex = String(i);
                summary.textContent = name;
                label.lang = "grc";
                label.textContent = entry.words[i];
                summary.append(label);
                if (!switchingTable && (!leadingHere || i === 0) && matchesWord(entry, entry.words[i])) row.className = "match";
                summary.onclick = () => {
                    selectedCase = i;
                    explainLeading(entry.words[i], i);
                    preview(row, entry.words[i], caseMeaning(entry, entry.words[i]), name + " " + entry.number);
                };
                explanation.textContent = hint;
                row.append(summary, explanation);
                list.append(row);
            });
            if (switchingTable) {
                const row = [...list.children].find(r => Number(r.dataset.caseIndex) === selectedCase) || list.children[0];
                if (!row) return;
                const i = Number(row.dataset.caseIndex);
                explainLeading(entry.words[i], i);
                preview(row, entry.words[i], caseMeaning(entry, entry.words[i]), cases[i][0] + " " + entry.number);
            }
        }
        picker.onchange = () => render(true);
        render();
    }

    function showBreakdown(index, card) {
        const sentence = card || currentPassage?.sentences[currentSentenceIndex];
        if (!sentence) return;
        dialog.dataset.mode = card ? "vocabulary" : "passage";
        strip.replaceChildren();
        const tokens = sentence.greek.match(/[\p{L}\p{M}]+(?:\(ν\))?|[^\p{L}\p{M}\s]+/gu) || [];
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
        for (const token of greek.match(/[\p{L}\p{M}]+(?:\(ν\))?|[^\p{L}\p{M}]+/gu) || []) {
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

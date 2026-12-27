// English classroom Erasmian approximation, with written accents as stress cues.
(() => {
    const vowels = {α:"ah", ε:"eh", η:"ay", ι:"ee", ο:"o", υ:"ü", ω:"oh",
        αι:"ai", αυ:"ow", ει:"ay", ευ:"yoo", ηυ:"yoo", οι:"oy", ου:"oo", υι:"wee"};
    const consonants = {β:"b", γ:"g", δ:"d", ζ:"z", θ:"th", κ:"k", λ:"l", μ:"m", ν:"n",
        ξ:"ks", π:"p", ρ:"r", σ:"s", ς:"s", τ:"t", φ:"f", χ:"kh", ψ:"ps"};
    const starts = new Set("βλ βρ γλ γν γρ δρ θλ θν θρ κλ κν κρ κτ μν πλ πν πρ πτ σκ σλ σμ σν σπ στ σφ σχ τρ φθ φλ φρ χθ χλ χρ σπρ στρ σκλ σκρ σφρ".split(" "));

    function word(text) {
        const letters = text.toLowerCase().normalize("NFD").match(/\p{L}\p{M}*/gu) || [];
        const syllables = [];
        let cluster = [];
        for (let i = 0; i < letters.length; i++) {
            let marks = letters[i], base = marks[0];
            const next = letters[i+1] || "";
            if (!vowels[base]) {
                const nasal = base === "γ" && /^[γκχξ]/u.test(next);
                const sound = nasal ? "n" : base === "ρ" && marks.includes("\u0314") ? "rh" : consonants[base];
                cluster.push({base, sound: sound || base});
                continue;
            }
            if (next && vowels[base + next[0]] && !/[\u0308\u0345]/u.test(next)
                && !/[\u0300\u0301\u0342\u0345\u0313\u0314]/u.test(marks)) {
                base += next[0];
                marks += letters[++i];
            }
            // Split between syllables before the longest permissible onset.
            if (syllables.length) {
                while (cluster.length > 1 && !starts.has(cluster.map(c => c.base).join(""))) {
                    syllables[syllables.length-1].text += cluster.shift().sound;
                }
            }
            const h = !syllables.length && marks.includes("\u0314") ? "h" : "";
            syllables.push({text:cluster.map(c => c.sound).join("") + h + vowels[base],
                accented:/[\u0300\u0301\u0342]/u.test(marks)});
            cluster = [];
        }
        const tail = cluster.map(c => c.sound).join("");
        if (!syllables.length) return tail;
        syllables[syllables.length-1].text += tail;
        return syllables.map(s => s.accented ? s.text.toUpperCase() : s.text).join("-");
    }

    function attach(source, output, isCard) {
        if (!source || !output) return;
        function refresh() {
            const text = source.textContent.trim();
            const visible = (!isCard || source.classList.contains("greekText")) && /\p{Script=Greek}/u.test(text);
            output.hidden = !visible;
            output.textContent = visible ? text.replace(/[\p{Script=Greek}\p{M}]+/gu, word) : "";
        }
        new MutationObserver(refresh).observe(source, {
            childList:true, characterData:true, subtree:true, attributes:true, attributeFilter:["class"]
        });
        refresh();
    }
    const id = name => document.getElementById(name);
    attach(id("activeWord"), id("wordPronunciation"), false);
    attach(id("flashcardText"), id("cardPronunciation"), true);
})();

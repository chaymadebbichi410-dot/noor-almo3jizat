
// ======================================
// 🌙 NOOR AL-MOJIZAT - نور المعجزات
// ======================================

const imageFiles = {
    "عاد": "3ad.jpg",
    "قارون": "9aloun.jpg",
    "فرعون": "firaawn.jpg",
    "إبراهيم": "ibrahim.jpg",
    "موسى": "nabi-musa.jpg",
    "النمرود": "namroud.jpg",
    "صالح": "saleh.jpg",
    "ثمود": "thamoud.jpg",
    "لوط": "loud.jpg",
    "يونس": "قصة يونس.JPG"
};

// ======================================
// 📖 فهرس الأنبياء والرسل
// ======================================

const prophets = [
    {
        title: "آدم عليه السلام",
        icon: "🌿",
        description: "أبو البشر وأول الأنبياء.",
        story: "خلق الله آدم عليه السلام، وعلّمه الأسماء، وأسكنه الجنة. ثم تاب عليه بعد أن تلقّى كلمات من ربه.",
        lesson: "التوبة والرجوع إلى الله.",
        source: "سورة البقرة: 30-39، وسورة طه: 115-123."
    },
    {
        title: "إدريس عليه السلام",
        icon: "📜",
        description: "نبي وصفه الله بالصدق والرفعة.",
        story: "ذكر الله إدريس عليه السلام بالنبوة والصديقية، وأخبر أنه رفعه مكاناً علياً.",
        lesson: "الصدق والصبر.",
        source: "سورة مريم: 56-57."
    },
    {
        title: "نوح عليه السلام",
        icon: "🚢",
        description: "النبي الذي دعا قومه زمناً طويلاً.",
        story: "دعا نوح عليه السلام قومه إلى عبادة الله وحده، فلما أصرّ كثير منهم على التكذيب، أمره الله بصنع السفينة، فنجّاه ومن آمن معه من الطوفان.",
        lesson: "الصبر والثبات في الدعوة.",
        source: "سورة هود: 25-49، وسورة نوح."
    },
    {
        title: "هود عليه السلام",
        icon: "🌪️",
        image: imageFiles["عاد"],
        description: "أُرسل إلى قوم عاد.",
        story: "دعا هود عليه السلام قوم عاد إلى عبادة الله وترك التكبر. فكذبوه، فأهلك الله المكذبين بريح صرصر عاتية.",
        lesson: "التواضع وعدم الاغترار بالقوة.",
        source: "سورة الأعراف: 65-72، وسورة الحاقة: 6-8."
    },
    {
        title: "صالح عليه السلام",
        icon: "🐪",
        image: imageFiles["صالح"],
        description: "أُرسل إلى قوم ثمود.",
        story: "دعا صالح عليه السلام قوم ثمود إلى عبادة الله، وجعل الله لهم الناقة آية، وأمرهم ألا يمسوها بسوء. فعقروها، فنزل بهم العذاب.",
        lesson: "احترام آيات الله وعدم الظلم.",
        source: "سورة الأعراف: 73-79، وسورة الشمس: 11-15."
    },
    {
        title: "إبراهيم عليه السلام",
        icon: "🔥",
        image: imageFiles["إبراهيم"],
        description: "خليل الرحمن وأبو الأنبياء.",
        story: "دعا إبراهيم عليه السلام قومه إلى التوحيد، وناقشهم في عبادة الأصنام. فألقوه في النار، فجعلها الله برداً وسلاماً عليه.",
        lesson: "قوة الإيمان والتوكل على الله.",
        source: "سورة الأنبياء: 51-70، وسورة البقرة: 124-132."
    },
    {
        title: "لوط عليه السلام",
        icon: "🏘️",
        image: imageFiles["لوط"],
        description: "دعا قومه إلى الطهارة وترك الفواحش.",
        story: "دعا لوط عليه السلام قومه إلى تقوى الله وترك الفاحشة. ولما أصروا على التكذيب، نجّى الله لوطاً وأهله إلا امرأته.",
        lesson: "العفة والابتعاد عن الفواحش.",
        source: "سورة هود: 77-83، وسورة الأعراف: 80-84."
    },
    {
        title: "إسماعيل عليه السلام",
        icon: "🌴",
        description: "ابن إبراهيم عليه السلام.",
        story: "كان إسماعيل عليه السلام صادق الوعد، صابراً، وقد شارك أباه إبراهيم في رفع قواعد الكعبة.",
        lesson: "الوفاء والصبر والطاعة.",
        source: "سورة مريم: 54-55، وسورة البقرة: 127."
    },
    {
        title: "إسحاق عليه السلام",
        icon: "🌟",
        description: "بشارة الله لإبراهيم وزوجته.",
        story: "بشّرت الملائكة إبراهيم وزوجته بإسحاق عليه السلام، وجعله الله نبياً من الصالحين.",
        lesson: "رحمة الله وقدرته.",
        source: "سورة هود: 69-73، وسورة الصافات: 112."
    },
    {
        title: "يعقوب عليه السلام",
        icon: "🌿",
        description: "والد يوسف عليه السلام.",
        story: "كان يعقوب عليه السلام صابراً على فراق يوسف، ولم يفقد الأمل في رحمة الله.",
        lesson: "الصبر الجميل وحسن الظن بالله.",
        source: "سورة يوسف: 83-87."
    },
    {
        title: "يوسف عليه السلام",
        icon: "🌙",
        description: "قصة الصبر والعفو.",
        story: "ابتُلي يوسف عليه السلام بفراق أبيه، والوقوع في البئر، ثم السجن. وأكرمه الله بالتمكين في الأرض، واجتمع بأهله.",
        lesson: "الصبر والعفة والعفو.",
        source: "سورة يوسف كاملة."
    },
    {
        title: "أيوب عليه السلام",
        icon: "🤲",
        description: "نبي الصبر.",
        story: "ابتلى الله أيوب عليه السلام، فصبر ودعا ربه، فاستجاب له وكشف ما به من ضر.",
        lesson: "الصبر والدعاء.",
        source: "سورة الأنبياء: 83-84، وسورة ص: 41-44."
    },
    {
        title: "شعيب عليه السلام",
        icon: "⚖️",
        description: "دعا قوم مدين إلى العدل.",
        story: "أمر شعيب عليه السلام قومه بعبادة الله وإيفاء الكيل والميزان وعدم بخس الناس حقوقهم.",
        lesson: "الأمانة والعدل في المعاملات.",
        source: "سورة هود: 84-95."
    },
    {
        title: "موسى عليه السلام",
        icon: "🌊",
        image: imageFiles["موسى"],
        description: "النبي الذي واجه فرعون.",
        story: "أرسل الله موسى عليه السلام إلى فرعون، وأيّده بآيات عظيمة، ومنها العصا واليد البيضاء. وعندما تبع فرعون موسى ومن معه، نجّا الله المؤمنين وشق لهم البحر.",
        lesson: "الثقة بالله وأن الحق لا يضيع.",
        source: "سورة طه: 9-79، وسورة الشعراء: 60-68."
    },
    {
        title: "هارون عليه السلام",
        icon: "🤝",
        description: "أخو موسى وشريكه في الدعوة.",
        story: "طلب موسى من الله أن يجعل هارون أخاه وزيراً له، فكان معيناً له في تبليغ الرسالة.",
        lesson: "التعاون على الخير.",
        source: "سورة طه: 29-36."
    },
    {
        title: "داود عليه السلام",
        icon: "👑",
        description: "نبي وملك آتاه الله الزبور.",
        story: "آتَى الله داود عليه السلام الملك والحكمة والزبور، وسخّر معه الجبال والطير يسبحن.",
        lesson: "الشكر والعدل.",
        source: "سورة ص: 17-26، وسورة سبأ: 10."
    },
    {
        title: "سليمان عليه السلام",
        icon: "🕊️",
        description: "نبي وملك سخّر الله له الريح والجن.",
        story: "آتَى الله سليمان ملكاً عظيماً، وعلّمه منطق الطير، وسخّر له الريح والجن بإذنه.",
        lesson: "الشكر والتواضع رغم القوة والملك.",
        source: "سورة النمل: 15-44، وسورة سبأ: 12-14."
    },
    {
        title: "إلياس عليه السلام",
        icon: "🌿",
        description: "دعا قومه إلى عبادة الله.",
        story: "ذكّر إلياس عليه السلام قومه بعبادة الله وحده وترك عبادة بعل.",
        lesson: "الإخلاص في العبادة.",
        source: "سورة الصافات: 123-132."
    },
    {
        title: "اليسع عليه السلام",
        icon: "🌟",
        description: "من الأنبياء الصالحين.",
        story: "ذكر الله اليسع عليه السلام ضمن الأخيار والفضلاء من عباده.",
        lesson: "الاستقامة والعمل الصالح.",
        source: "سورة الأنعام: 86، وسورة ص: 48."
    },
    {
        title: "يونس عليه السلام",
        icon: "🐋",
        image: imageFiles["يونس"],
        description: "صاحب الحوت.",
        story: "ذهب يونس عليه السلام مغاضباً، فالتقمه الحوت، فنادى ربه في الظلمات: لا إله إلا أنت سبحانك إني كنت من الظالمين. فاستجاب الله له ونجّاه.",
        lesson: "التوبة والدعاء وعدم اليأس.",
        source: "سورة الأنبياء: 87-88، وسورة الصافات: 139-148."
    },
    {
        title: "زكريا عليه السلام",
        icon: "🤲",
        description: "نبي دعا ربه بالذرية.",
        story: "دعا زكريا عليه السلام ربه أن يرزقه ذرية طيبة، فاستجاب الله له وبشّره بيحيى.",
        lesson: "الدعاء وحسن الظن بالله.",
        source: "سورة آل عمران: 38-41، وسورة مريم: 2-11."
    },
    {
        title: "يحيى عليه السلام",
        icon: "🌱",
        description: "ابن زكريا عليه السلام.",
        story: "آتَى الله يحيى عليه السلام الحكم صبياً، وجعله باراً بوالديه، طاهراً وتقياً.",
        lesson: "الطهارة والبر والتقوى.",
        source: "سورة مريم: 12-15."
    },
    {
        title: "عيسى عليه السلام",
        icon: "🕊️",
        description: "رسول الله وكلمته ألقاها إلى مريم.",
        story: "وُلد عيسى عليه السلام من غير أب بقدرة الله، وتكلم في المهد، وأيّده الله بمعجزات منها شفاء الأكمه والأبرص وإحياء الموتى بإذن الله.",
        lesson: "قدرة الله وأن المعجزات لا تكون إلا بإذنه.",
        source: "سورة آل عمران: 45-49، وسورة مريم: 16-36."
    },
    {
        title: "محمد ﷺ",
        icon: "🕋",
        description: "خاتم الأنبياء والمرسلين.",
        story: "أرسل الله محمداً ﷺ رحمة للعالمين، وأنزل عليه القرآن الكريم هداية للناس، وأيّده بمعجزات منها الإسراء والمعراج وانشقاق القمر.",
        lesson: "الرحمة وحسن الخلق واتباع الحق.",
        source: "سورة الإسراء: 1، وسورة القمر: 1-2، وسورة الأحزاب: 40."
    }
];

// ======================================
// ✨ فهرس المعجزات
// ======================================

const miracles = [
    {
        title: "انشقاق البحر",
        icon: "🌊",
        image: imageFiles["موسى"],
        description: "معجزة موسى عليه السلام.",
        story: "أوحى الله إلى موسى أن يضرب البحر بعصاه، فانفلق البحر فكان كل فرق كالطود العظيم، ونجّى الله موسى ومن معه.",
        lesson: "الله قادر على نصر عباده المؤمنين.",
        source: "سورة الشعراء: 60-68."
    },
    {
        title: "العصا واليد البيضاء",
        icon: "🐍",
        image: imageFiles["موسى"],
        description: "آيتان أُيّد بهما موسى عليه السلام.",
        story: "أظهر الله لموسى آيات عظيمة، فتحولت عصاه إلى حيّة تسعى، وأخرج يده بيضاء من غير سوء.",
        lesson: "قدرة الله على كل شيء.",
        source: "سورة طه: 17-23."
    },
    {
        title: "النار برداً وسلاماً",
        icon: "🔥",
        image: imageFiles["إبراهيم"],
        description: "نجاة إبراهيم عليه السلام.",
        story: "أراد قوم إبراهيم أن يحرقوه، فأمر الله النار أن تكون برداً وسلاماً عليه.",
        lesson: "التوكل على الله.",
        source: "سورة الأنبياء: 68-70."
    },
    {
        title: "ناقة صالح",
        icon: "🐪",
        image: imageFiles["صالح"],
        description: "آية لقوم ثمود.",
        story: "جعل الله الناقة آية لقوم ثمود، وأمرهم أن يتركوها تأكل في أرض الله وألا يمسوها بسوء.",
        lesson: "عدم الاعتداء على آيات الله.",
        source: "سورة الأعراف: 73-77."
    },
    {
        title: "نجاة نوح في السفينة",
        icon: "🚢",
        description: "نجاة المؤمنين من الطوفان.",
        story: "أمر الله نوحاً أن يصنع السفينة، فحمل فيها من آمن، ونجّاهم الله من الطوفان.",
        lesson: "النجاة بالإيمان وطاعة الله.",
        source: "سورة هود: 36-49."
    },
    {
        title: "تسخير الريح لسليمان",
        icon: "🌬️",
        description: "من نعم الله على سليمان.",
        story: "سخّر الله لسليمان الريح تجري بأمره إلى الأرض التي بارك فيها.",
        lesson: "الشكر على النعم.",
        source: "سورة الأنبياء: 81، وسورة سبأ: 12."
    },
    {
        title: "منطق الطير",
        icon: "🐦",
        description: "علّم الله سليمان فهم لغة الطير.",
        story: "قال سليمان عليه السلام: يا أيها الناس عُلّمنا منطق الطير وأوتينا من كل شيء.",
        lesson: "العلم فضل من الله.",
        source: "سورة النمل: 16-19."
    },
    {
        title: "شفاء المرضى بإذن الله",
        icon: "🤲",
        description: "من معجزات عيسى عليه السلام.",
        story: "كان عيسى عليه السلام يبرئ الأكمه والأبرص بإذن الله، ويخبر الناس ببعض ما يأكلون وما يدّخرون.",
        lesson: "كل قدرة إنما هي بإذن الله.",
        source: "سورة آل عمران: 49."
    },
    {
        title: "إحياء الموتى بإذن الله",
        icon: "✨",
        description: "من معجزات عيسى عليه السلام.",
        story: "أيّد الله عيسى عليه السلام بآية إحياء الموتى بإذن الله، لتكون دليلاً على صدق رسالته.",
        lesson: "الله وحده المحيي والمميت.",
        source: "سورة آل عمران: 49."
    },
    {
        title: "الإسراء والمعراج",
        icon: "🌌",
        description: "رحلة النبي محمد ﷺ.",
        story: "أسرى الله بنبيه محمد ﷺ ليلاً من المسجد الحرام إلى المسجد الأقصى، ثم كانت رحلة المعراج.",
        lesson: "مكانة الصلاة وعظمة قدرة الله.",
        source: "سورة الإسراء: 1."
    },
    {
        title: "انشقاق القمر",
        icon: "🌙",
        description: "آية للنبي محمد ﷺ.",
        story: "أخبر القرآن عن انشقاق القمر، وهي آية عظيمة أظهرها الله لنبيه محمد ﷺ.",
        lesson: "الإيمان بآيات الله.",
        source: "سورة القمر: 1-2."
    },
    {
        title: "القرآن الكريم",
        icon: "📖",
        description: "المعجزة الخالدة للنبي محمد ﷺ.",
        story: "أنزل الله القرآن الكريم على نبيه محمد ﷺ هداية للناس، وتحدى الإنس والجن أن يأتوا بمثله.",
        lesson: "التمسك بكتاب الله وتدبره.",
        source: "سورة الإسراء: 88، وسورة البقرة: 23."
    }
];

// ======================================
// 👑 الطغاة والكفار
// ======================================

const tyrants = [
    {
        title: "فرعون",
        icon: "👑",
        image: imageFiles["فرعون"],
        description: "الملك الذي طغى في الأرض.",
        story: "استكبر فرعون في الأرض، وادعى الربوبية، واضطهد بني إسرائيل. أرسل الله إليه موسى عليه السلام بالآيات، فرفض الإيمان، وكانت نهايته الغرق.",
        lesson: "الظلم والكبر لا يدومان.",
        source: "سورة القصص: 3-42، وسورة يونس: 90-92."
    },
    {
        title: "هامان",
        icon: "🏛️",
        description: "من أعوان فرعون.",
        story: "ذكر القرآن هامان ضمن أعوان فرعون، وطلب فرعون منه أن يبني له صرحاً في قصة موسى عليه السلام.",
        lesson: "لا تكن عوناً على الظلم.",
        source: "سورة القصص: 38، وسورة غافر: 36-37."
    },
    {
        title: "قارون",
        icon: "💰",
        image: imageFiles["قارون"],
        description: "صاحب الكنوز الذي اغتر بماله.",
        story: "كان قارون من قوم موسى، وآتاه الله كنوزاً عظيمة، فبغى على قومه واغتر بماله، فخسف الله به وبداره الأرض.",
        lesson: "المال نعمة واختبار، وليس سبباً للتكبر.",
        source: "سورة القصص: 76-82."
    },
    {
        title: "النمرود",
        icon: "👑",
        image: imageFiles["النمرود"],
        description: "الملك الذي حاجّ إبراهيم في ربه.",
        story: "ذكر القرآن ملكاً حاجّ إبراهيم عليه السلام في ربه، وبيّن إبراهيم له أن الله يأتي بالشمس من المشرق فأتِ بها من المغرب، فبُهِت الذي كفر. واسم النمرود مشهور في كتب التفسير والتاريخ، لكنه غير مذكور في الآية.",
        lesson: "الغرور بالملك لا يمنح صاحبه القدرة على مواجهة الحق.",
        source: "سورة البقرة: 258."
    },
    {
        title: "أبو لهب",
        icon: "🔥",
        description: "من أشد المعادين للنبي ﷺ.",
        story: "عادى أبو لهب النبي محمداً ﷺ، فنزلت سورة المسد في ذمه وذم امرأته.",
        lesson: "القرابة لا تنفع من يعادي الحق.",
        source: "سورة المسد."
    },
    {
        title: "أبو جهل",
        icon: "⚠️",
        description: "من أبرز المعادين للدعوة الإسلامية.",
        story: "اشتهر أبو جهل بمعاداة النبي محمد ﷺ ومحاربة الدعوة الإسلامية. وترد تفاصيل سيرته في كتب السيرة والتاريخ.",
        lesson: "التعصب يمنع الإنسان من قبول الحق.",
        source: "كتب السيرة النبوية، وتُراجع الأخبار التاريخية بحسب أسانيدها."
    }
];

// ======================================
// 🏛️ الأمم السابقة
// ======================================

const nations = [
    {
        title: "قوم نوح",
        icon: "🌊",
        description: "قوم كذّبوا رسولهم.",
        story: "دعاهم نوح عليه السلام إلى عبادة الله زمناً طويلاً، لكن أكثرهم أصرّوا على التكذيب، فكان الطوفان.",
        lesson: "الاستجابة للحق وعدم الإصرار على التكذيب.",
        source: "سورة نوح، وسورة هود: 25-49."
    },
    {
        title: "قوم عاد",
        icon: "🏜️",
        image: imageFiles["عاد"],
        description: "قوم هود عليه السلام.",
        story: "كانوا أصحاب قوة وبناء، لكنهم استكبروا وكذبوا هوداً، فأهلكهم الله بريح صرصر عاتية.",
        lesson: "القوة لا تحمي من عذاب الله.",
        source: "سورة فصلت: 15-16، وسورة الحاقة: 6-8."
    },
    {
        title: "قوم ثمود",
        icon: "⛰️",
        image: imageFiles["ثمود"],
        description: "قوم صالح عليه السلام.",
        story: "سكنوا الجبال ونحتوا البيوت، وكذبوا صالحاً وعقروا الناقة، فأخذتهم الرجفة والصيحة.",
        lesson: "لا تتكبروا ولا تعتدوا على حقوق الآخرين.",
        source: "سورة الأعراف: 73-79، وسورة الشمس: 11-15."
    },
    {
        title: "قوم لوط",
        icon: "🏘️",
        image: imageFiles["لوط"],
        description: "قوم خالفوا دعوة نبيهم.",
        story: "دعاهم لوط عليه السلام إلى تقوى الله وترك الفواحش، لكنهم أصروا على ما هم فيه، فجاءهم عذاب الله.",
        lesson: "العفة والطاعة والابتعاد عن الفواحش.",
        source: "سورة هود: 77-83."
    },
    {
        title: "أصحاب مدين",
        icon: "⚖️",
        description: "قوم شعيب عليه السلام.",
        story: "كانوا ينقصون المكيال والميزان ويبخسون الناس حقوقهم، فنهاهم شعيب عليه السلام عن ذلك، لكنهم كذبوه.",
        lesson: "العدل والأمانة في البيع والشراء.",
        source: "سورة هود: 84-95."
    },
    {
        title: "أصحاب الأخدود",
        icon: "🔥",
        description: "قصة المؤمنين الذين ثبتوا على إيمانهم.",
        story: "ذكر القرآن أصحاب الأخدود، وهم قوم عُذّب المؤمنون منهم بسبب إيمانهم بالله.",
        lesson: "الثبات على الحق.",
        source: "سورة البروج: 4-10."
    },
    {
        title: "أصحاب الفيل",
        icon: "🐘",
        description: "قصة جيش الفيل.",
        story: "ذكر القرآن أصحاب الفيل، وكيف جعل الله كيدهم في تضليل، وأرسل عليهم طيراً أبابيل.",
        lesson: "حماية الله لبيته وقدرته على رد كيد المعتدين.",
        source: "سورة الفيل."
    },
    {
        title: "أصحاب الكهف",
        icon: "🕯️",
        description: "فتية آمنوا بربهم.",
        story: "كانوا فتية آمنوا بالله وابتعدوا عن قومهم حفاظاً على دينهم، فآواهم الله إلى الكهف وأنامهم سنين طويلة.",
        lesson: "الثبات على الإيمان وصحبة الصالحين.",
        source: "سورة الكهف: 9-26."
    },
    {
        title: "أصحاب الجنة",
        icon: "🌴",
        description: "قصة أصحاب البستان.",
        story: "عزم أصحاب الجنة على حرمان المساكين من ثمار بستانهم، فابتلاهم الله وأصبح بستانهم كالصريم.",
        lesson: "الشكر والصدقة وعدم البخل.",
        source: "سورة القلم: 17-33."
    }
];

// ======================================
// ⚙️ إدارة محتوى التطبيق
// ======================================

const allSections = {
    prophets,
    miracles,
    tyrants,
    nations
};

const sectionNames = {
    prophets: "📖 فهرس الأنبياء والرسل",
    miracles: "✨ فهرس المعجزات",
    tyrants: "👑 الطغاة والكفار",
    nations: "🏛️ الأمم السابقة",
    favorites: "💗 المفضلة"
};

let currentSection = "home";

let favorites = [];

try {
    favorites = JSON.parse(localStorage.getItem("noorMiraclesFavorites")) || [];
} catch (error) {
    favorites = [];
}

// ======================================
// 🖼️ عرض بطاقة القصة
// ======================================

function createStoryCard(item, section) {
    const image = item.image
        ? `<img class="story-image" src="${item.image}" alt="${item.title}" onerror="this.outerHTML='<div class=&quot;image-placeholder&quot;>${item.icon || "🌙"}</div>'">`
        : `<div class="image-placeholder">${item.icon || "🌙"}</div>`;

    const isFavorite = favorites.includes(item.title);

    return `
        <article class="story-card">
            ${image}
            <div class="story-info">
                <h3>${item.icon || "🌙"} ${item.title}</h3>
                <p>${item.description}</p>
                <div class="story-actions">
                    <button class="read-btn"
                        onclick="openStory('${section}','${item.title}')">
                        اكتشفي القصة ←
                    </button>
                    <button class="favorite-btn"
                        aria-label="إضافة للمفضلة"
                        onclick="toggleFavorite('${item.title}')">
                        ${isFavorite ? "💗" : "♡"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

// ======================================
// 🏡 الصفحة الرئيسية
// ======================================

function showHome() {
    currentSection = "home";

    updateNavigation("home");

    document.getElementById("hero").style.display = "flex";

    document.getElementById("content").innerHTML = `
        <section class="welcome-section">
            <div class="section-heading">
                <div>
                    <span class="eyebrow">اكتشفي محتوى التطبيق</span>
                    <h2>رحلتك تبدأ من هنا 🌷</h2>
                </div>
            </div>

            <div class="category-grid">
                <button class="category-card pink-card"
                    onclick="showCategory('prophets')">
                    <span>📖</span>
                    <h3>الأنبياء والرسل</h3>
                    <p>قصص الأنبياء عليهم السلام</p>
                </button>

                <button class="category-card purple-card"
                    onclick="showCategory('miracles')">
                    <span>✨</span>
                    <h3>المعجزات</h3>
                    <p>آيات الله ومعجزات رسله</p>
                </button>

                <button class="category-card gold-card"
                    onclick="showCategory('tyrants')">
                    <span>👑</span>
                    <h3>الطغاة والكفار</h3>
                    <p>قصص الطغيان وعواقبه</p>
                </button>

                <button class="category-card green-card"
                    onclick="showCategory('nations')">
                    <span>🏛️</span>
                    <h3>الأمم السابقة</h3>
                    <p>قصص الأقوام والعبر</p>
                </button>
            </div>
        </section>

        <section class="section-block">
            <div class="section-heading">
                <div>
                    <span class="eyebrow">قصص مختارة</span>
                    <h2>ابدئي بالاكتشاف</h2>
                </div>
                <button class="text-btn"
                    onclick="showCategory('prophets')">
                    عرض الكل ←
                </button>
            </div>
            <div class="story-grid">
                ${createStoryCard(prophets[5], "prophets")}
                ${createStoryCard(prophets[14], "prophets")}
                ${createStoryCard(prophets[19], "prophets")}
            </div>
        </section>

        <section class="quote-banner">
            <span>❀</span>
            <p>في قصص الأنبياء والأمم السابقة دروس نتعلّم منها الصبر والإيمان والتواضع.</p>
            <small>نور المعجزات</small>
        </section>
    `;

    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").classList.remove("show");
}

// ======================================
// 📚 فتح أي قسم من الفهرس
// ======================================

function showCategory(section) {
    currentSection = section;

    updateNavigation(section);

    document.getElementById("hero").style.display = "none";

    let items = [];

    if (section === "favorites") {
        items = Object.values(allSections)
            .flat()
            .filter(item => favorites.includes(item.title));
    } else {
        items = allSections[section] || [];
    }

    const title = sectionNames[section] || "نور المعجزات";

    document.getElementById("content").innerHTML = `
        <div class="page-title">
            <h2>${title}</h2>
            <p>اختاري القصة التي تريدين قراءتها واكتشاف العبر منها.</p>
        </div>

        ${
            items.length
                ? `<div class="story-grid">
                    ${items.map(item =>
                        createStoryCard(item, section === "favorites"
                            ? findSection(item.title)
                            : section)
                    ).join("")}
                   </div>`
                : `<div class="empty-state">
                    <div style="font-size:45px">💗</div>
                    <h3>لا توجد قصص في المفضلة بعد</h3>
                    <p>اضغطي على القلب لإضافة قصصك المفضلة.</p>
                   </div>`
        }
    `;

    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").classList.remove("show");
}

function findSection(title) {
    for (const section in allSections) {
        if (allSections[section].some(item => item.title === title)) {
            return section;
        }
    }
    return "prophets";
}

// ======================================
// 📖 فتح تفاصيل القصة
// ======================================

function openStory(section, title) {
    const item = (allSections[section] || [])
        .find(story => story.title === title);

    if (!item) return;

    const image = item.image
        ? `<img class="modal-image" src="${item.image}" alt="${item.title}" onerror="this.style.display='none'">`
        : "";

    document.getElementById("modalBody").innerHTML = `
        <div style="text-align:center">
            <div style="font-size:43px">${item.icon || "🌙"}</div>
            <h2 class="modal-title">${item.title}</h2>
            <p style="color:#a77b99">${item.description}</p>
        </div>

        ${image}

        <div class="modal-text">
            ${item.story}
        </div>

        <div class="info-panel">
            <h4>🌷 العبرة المستفادة</h4>
            <p>${item.lesson || "التأمل في قصص القرآن واستخلاص العبر."}</p>
        </div>

        <div class="info-panel">
            <h4>📖 المصدر القرآني</h4>
            <p>${item.source || "يرجى الرجوع إلى القرآن الكريم."}</p>
        </div>

        <button class="read-btn"
            style="margin-top:20px;width:100%"
            onclick="toggleFavorite('${item.title}');openStory('${section}','${title}')">
            ${favorites.includes(item.title)
                ? "💗 إزالة من المفضلة"
                : "♡ إضافة إلى المفضلة"}
        </button>
    `;

    document.getElementById("storyModal").classList.add("open");
}

function closeStory() {
    document.getElementById("storyModal").classList.remove("open");
}

function closeModalOutside(event) {
    if (event.target.id === "storyModal") {
        closeStory();
    }
}

// ======================================
// 💗 المفضلة
// ======================================

function toggleFavorite(title) {
    if (favorites.includes(title)) {
        favorites = favorites.filter(item => item !== title);
    } else {
        favorites.push(title);
    }

    localStorage.setItem(
        "noorMiraclesFavorites",
        JSON.stringify(favorites)
    );

    if (currentSection === "favorites") {
        showCategory("favorites");
    } else if (currentSection !== "home") {
        showCategory(currentSection);
    } else {
        showHome();
    }
}

// ======================================
// 🔎 البحث في جميع الأقسام
// ======================================

function searchStories() {
    const query = document.getElementById("searchInput")
        .value.trim().toLowerCase();

    const resultsBox = document.getElementById("searchResults");

    if (!query) {
        resultsBox.classList.remove("show");
        return;
    }

    const results = [];

    for (const section in allSections) {
        allSections[section].forEach(item => {
            const searchable = [
                item.title,
                item.description,
                item.story,
                item.lesson
            ].join(" ").toLowerCase();

            if (searchable.includes(query)) {
                results.push({
                    item,
                    section
                });
            }
        });
    }

    if (results.length === 0) {
        resultsBox.innerHTML = `
            <div class="empty-state">
                لم نعثر على قصة بهذا الاسم 🌷
            </div>
        `;
    } else {
        resultsBox.innerHTML = results.map(result => `
            <button class="search-result"
                onclick="openStory('${result.section}','${result.item.title}');">
                ${result.item.icon || "🌙"}
                ${result.item.title}
                <small> — ${sectionNames[result.section]}</small>
            </button>
        `).join("");
    }

    resultsBox.classList.add("show");
}

function clearSearch() {
    document.getElementById("searchInput").value = "";
    document.getElementById("searchResults").classList.remove("show");
}

// ======================================
// 📱 القائمة في الهاتف
// ======================================

function toggleMenu() {
    document.getElementById("sidebar").classList.toggle("open");
}

// ======================================
// 🎨 تحديث القائمة الجانبية
// ======================================

function updateNavigation(section) {
    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === section
        );
    });

    document.getElementById("sidebar").classList.remove("open");
}

// ======================================
// 🚀 تشغيل التطبيق
// ======================================

document.addEventListener("DOMContentLoaded", () => {
    showHome();
});

/* ==================================
   📲 PWA INSTALL - NOOR MOJIZAT
   ================================== */

let deferredInstallPrompt = null;

const installButton = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", event => {
    event.preventDefault();

    deferredInstallPrompt = event;

    if (installButton) {
        installButton.hidden = false;
    }
});

if (installButton) {
    installButton.addEventListener("click", async () => {
        if (!deferredInstallPrompt) return;

        deferredInstallPrompt.prompt();

        const result = await deferredInstallPrompt.userChoice;

        if (result.outcome === "accepted") {
            installButton.hidden = true;
        }

        deferredInstallPrompt = null;
    });
}

window.addEventListener("appinstalled", () => {
    if (installButton) {
        installButton.hidden = true;
    }

    console.log("نور المعجزات تم تثبيته بنجاح 🌸");
});

/* تسجيل Service Worker */

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => {
                console.log("تم تشغيل وضع التطبيق");
            })
            .catch(error => {
                console.error("خطأ في تشغيل التطبيق:", error);
            });
    });
}


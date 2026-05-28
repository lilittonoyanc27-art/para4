import { QuizQuestion } from './types';

export const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    spanishSentence: "Ayer yo comí una manzana roja deliciosa.",
    armenianSentence: "Երեկ ես կերա մի համեղ կարմիր խնձոր։",
    translationOptions: [
      "Անցյալում սովորաբար խնձոր էի ուտում",
      "Երեկ ես կերա մի համեղ կարմիր խնձոր",
      "Ես արդեն կերել եմ կարմիր խնձորը"
    ],
    correctAnswerIndex: 1,
    tenseUsed: "Indefinido",
    difficulty: "հեշտ",
    explanationArm: "«Comí»-ն Pretérito Indefinido (անցյալ կատարյալ) ժամանակաձևն է։ Այն օգտագործվում է, քանի որ գործողությունը կատարվել և ավարտվել է երեկ («ayer»-ին) конкреտ պահին։",
    illustrationSeed: "apple"
  },
  {
    id: 2,
    spanishSentence: "Cuando era niño, jugaba con mi perro en el jardín.",
    armenianSentence: "Երբ երեխա էի, խաղում էի շանս հետ պարտեզում։",
    translationOptions: [
      "Երբ երեխա էի, ես մեկ անգամ խաղացի շանս հետ",
      "Ես խաղալու եմ շանս հետ պարտեզում",
      "Երբ երեխա էի, խաղում էի շանս հետ պարտեզում (սովորություն)"
    ],
    correctAnswerIndex: 2,
    tenseUsed: "Imperfecto",
    difficulty: "հեշտ",
    explanationArm: "«Era» (էի) և «jugaba» (խաղում էի) բայերը Pretérito Imperfecto (անցյալ անկատար) ժամանակաձևով են։ Օգտագործվում են անցյալի կրկնվող գործողությունները, սովորությունները և նկարագրությունները ներկայացնելու համար։",
    illustrationSeed: "dog"
  },
  {
    id: 3,
    spanishSentence: "Esta mañana mi madre ha preparado un pastel.",
    armenianSentence: "Այս առավոտ մայրս տորթ է պատրաստել։",
    translationOptions: [
      "Այս առավոտ մայրս տորթ է պատրաստել",
      "Մայրս միշտ տորթ էր պատրաստում անցյալում",
      "Մայրս երեկ տորթ պատրաստեց"
    ],
    correctAnswerIndex: 0,
    tenseUsed: "Perfecto",
    difficulty: "միջին",
    explanationArm: "«Ha preparado»-ն Pretérito Perfecto (հարակատար) ժամանակաձևն է։ Օգտագործվում է այս առավոտվա («esta mañana») համար, որը դեռևս կապված է ներկա օրվա ժամանակահատվածի հետ։",
    illustrationSeed: "cake"
  },
  {
    id: 4,
    spanishSentence: "El dragón voló sobre el castillo y desapareció.",
    armenianSentence: "Վիշապը թռավ ամրոցի վրայով և անհետացավ։",
    translationOptions: [
      "Վիշապը սովորաբար թռչում էր ամրոցով",
      "Վիշապը թռավ ամրոցի վրայով և անհետացավ",
      "Վիշապը հենց նոր թռել է ամրոցի վրայով"
    ],
    correctAnswerIndex: 1,
    tenseUsed: "Indefinido",
    difficulty: "հեշտ",
    explanationArm: "«Voló» (թռավ) և «desapareció» (անհետացավ) բայերն արտահայտում են հաջորդական, ավարտված գործողություններ անցյալում։ Դրա համար օգտագործվում է Pretérito Indefinido ժամանակաձևը։",
    illustrationSeed: "dragon"
  },
  {
    id: 5,
    spanishSentence: "Hacía mucho frío y la luna brillaba en el cielo.",
    armenianSentence: "Շատ ցուրտ էր, և լուսինը փայլում էր երկնքում։",
    translationOptions: [
      "Շատ ցուրտ եղավ միայն մեկ րոպեով",
      "Շատ ցուրտ էր, և լուսինը փայլում էր երկնքում (եղանակի ու ֆոնի նկարագրություն)",
      "Այսօր շատ ցուրտ է եղել և լուսինը փայլել է"
    ],
    correctAnswerIndex: 1,
    tenseUsed: "Imperfecto",
    difficulty: "միջին",
    explanationArm: "«Hacía frío» (ցուրտ էր) և «brillaba» (փայլում էր) նկարագրում են անցյալում եղանակային պայմանները և մթնոլորտը (ֆոնը)։ Անցյալում իրավիճակ նկարագրելիս միշտ օգտագործվում է Imperfecto։",
    illustrationSeed: "moon"
  },
  {
    id: 6,
    spanishSentence: "El año pasado nosotros fuimos de viaje a España.",
    armenianSentence: "Անցյալ տարի մենք ճանապարհորդեցինք Իսպանիա։",
    translationOptions: [
      "Մենք միշտ գնում էինք Իսպանիա",
      "Անցյալ տարի մենք ճանապարհորդեցինք Իսպանիա (կոնկրետ ավարտված փաստ)",
      "Մենք հենց նոր ճանապարհորդել ենք Իսպանիա"
    ],
    correctAnswerIndex: 1,
    tenseUsed: "Indefinido",
    difficulty: "հեշտ",
    explanationArm: "«Fuimos»-ը «ir» (գնալ) բայի Pretérito Indefinido ժամանակաձևն է առաջին դեմքի հոգնակի թվի համար («նրանք/մենք» -> «մենք գնացինք»): «El año pasado»-ն (անցյալ տարի) նշում է կոնկրետ անցյալ ժամանակահատված։",
    illustrationSeed: "plane"
  },
  {
    id: 7,
    spanishSentence: "¿Ya has escrito los deberes de español?",
    armenianSentence: "Դու արդեն գրե՞լ ես իսպաներենի տնային աշխատանքները։",
    translationOptions: [
      "Դու սովորաբար գրո՞ւմ էիր տնայինները",
      "Դու երեկ գրեցի՞ր տնայինները",
      "Դու արդեն գրե՞լ ես իսպաներենի տնային աշխատանքները (արդյունք ներկայում)"
    ],
    correctAnswerIndex: 2,
    tenseUsed: "Perfecto",
    difficulty: "դժվար",
    explanationArm: "«Has escrito»-ն Pretérito Perfecto ժամանակաձևն է։ «Escribir» բայի անկանոն մասնիկն է «escrito»: Օգտագործվում է, երբ հարցնում ենք ներկա պահին գործողության արդյունքի կամ կատարված լինելու մասին («ya» - արդեն)։",
    illustrationSeed: "book"
  },
  {
    id: 8,
    spanishSentence: "Mientras el gato dormía, la niña estudiaba.",
    armenianSentence: "Մինչ կատուն քնած էր (քնում էր), աղջիկը սովորում էր։",
    translationOptions: [
      "Կատուն արթնացավ, իսկ աղջիկը գիրքը փակեց",
      "Մինչ կատուն քնած էր, աղջիկը սովորում էր (զուգահեռ երկար անցյալ գործողություններ)",
      "Կատուն քնեց և աղջիկն էլ սովորեց"
    ],
    correctAnswerIndex: 1,
    tenseUsed: "Imperfecto",
    difficulty: "միջին",
    explanationArm: "Երբ անցյալում երկու երկար գործողություններ կատարվում են միաժամանակ, զուգահեռաբար («mientras»-ի հետ), երկուսի համար էլ օգտագործվում է Pretérito Imperfecto («dormía» և «estudiaba»)։",
    illustrationSeed: "cat"
  },
  {
    id: 9,
    spanishSentence: "A las cinco de la tarde, sonó el teléfono de la oficina.",
    armenianSentence: "Ցերեկը ժամը հնգին գրասենյակի հեռախոսը զանգեց։",
    translationOptions: [
      "Հեռախոսը երկար ժամանակ զնգում էր",
      "Ցերեկը ժամը հնգին հեռախոսը զանգեց (կոնկրետ կարճ գործողություն)",
      "Հեռախոսն արդեն զանգել է"
    ],
    correctAnswerIndex: 1,
    tenseUsed: "Indefinido",
    difficulty: "դժվար",
    explanationArm: "«Sonó»-ն «sonar» (հնչել, զանգել) բայի Pretérito Indefinido ժամանակաձևն է։ Ժամը հնգին («a las cinco») գործողությունը կատարվել է որպես արագ, կոնկրետ իրադարձություն։",
    illustrationSeed: "phone"
  },
  {
    id: 10,
    spanishSentence: "Mis abuelos vivían en un pequeño y hermoso pueblo.",
    armenianSentence: "Տատիկս ու պապիկս ապրում էին մի փոքրիկ ու գեղեցիկ գյուղում։",
    translationOptions: [
      "Տատիկս ու պապիկս մի անգամ ապրեցին այդ գյուղում",
      "Տատիկս ու պապիկս ապրում էին մի փոքրիկ ու գեղեցիկ գյուղում (երկարատև վիճակ անցյալում)",
      "Տատիկս ու պապիկս հենց նոր տեղափոխվեցին գյուղ"
    ],
    correctAnswerIndex: 1,
    tenseUsed: "Imperfecto",
    difficulty: "միջին",
    explanationArm: "«Vivían»-ը Pretérito Imperfecto ձևն է։ Անցյալում երկարատև պայմաններ, բնակության վայր նկարագրելիս, երբ չկան սահմանափակող կոնկրետ ժամկետներ, օգտագործվում է Imperfecto ժամանակաձևը։",
    illustrationSeed: "house"
  }
];

/* ==========================================
   LINGORISE - LANGUAGE LEARNING DEMO
   ========================================== */

// --- DATA: LESSONS ---
// Nested structure: Language > Level > Unit > Lessons
const lessonData = {
    French: {
        A1: {
            "Unit 1: The Basics":[
                {
                    id: "fr_a1_u1_l1",
                    title: "Meeting Someone",
                    scenario: "In the Park",
                    objective: "Learn to say hello and introduce yourself.",
                    steps:[
                        { type: "intro", text: "Welcome to French A1!", subtext: "Let's learn how to greet people naturally." },
                        { type: "vocab", text: "Bonjour", subtext: "Pronunciation: /bɔ̃.ʒuʁ/", translation: "Hello / Good morning", note: "Used universally during the day." },
                        { type: "vocab", text: "Salut", subtext: "Pronunciation: /sa.ly/", translation: "Hi / Bye", note: "Informal. Use with friends." },
                        { type: "grammar", title: "Introducing Yourself", text: "Use 'Je m'appelle' + [Name]. Literally: I call myself." },
                        { type: "dialogue", speaker: "Marie", text: "Bonjour, je m'appelle Marie. Et toi?" },
                        { type: "dialogue", speaker: "Paul", text: "Salut Marie, moi c'est Paul." },
                        { type: "translation", text: "Et toi? = And you?", note: "Moi c'est = Me, it is..." },
                        { type: "story", text: "Marie et Paul sont dans le parc. Ils parlent.", translation: "Marie and Paul are in the park. They speak." },
                        { type: "verb", title: "Être (To be)", text: "Je suis (I am), Tu es (You are)" },
                        { type: "summary", text: "Great job! You learned basic greetings." }
                    ],
                    quiz:[
                        { question: "How do you say 'Hello' formally?", options: ["Salut", "Bonjour", "Merci", "Oui"], answer: 1 },
                        { question: "What does 'Je m'appelle' mean?", options:["I have", "I am fine", "My name is", "Goodbye"], answer: 2 },
                        { question: "Fill in: ___ suis (I am)", options: ["Tu", "Il", "Nous", "Je"], answer: 3 }
                    ]
                },
                {
                    id: "fr_a1_u1_l2",
                    title: "At the Café",
                    scenario: "Café de Paris",
                    objective: "Order a drink politely.",
                    steps:[
                        { type: "intro", text: "Thirsty?", subtext: "Let's learn how to order in a French café." },
                        { type: "vocab", text: "Un café", subtext: "/œ̃ ka.fe/", translation: "A coffee", note: "Usually means an espresso." },
                        { type: "vocab", text: "S'il vous plaît", subtext: "/sil vu plɛ/", translation: "Please", note: "Formal version." },
                        { type: "grammar", title: "Polite Requests", text: "Use 'Je voudrais' (I would like) instead of 'Je veux' (I want)." },
                        { type: "dialogue", speaker: "Garçon", text: "Bonjour monsieur, vous désirez?" },
                        { type: "dialogue", speaker: "Client", text: "Je voudrais un café, s'il vous plaît." },
                        { type: "vocab", text: "L'addition", subtext: "/l‿a.di.sjɔ̃/", translation: "The bill", note: "Ask for this when ready to leave." },
                        { type: "story", text: "Le client boit son café. Il demande l'addition.", translation: "The client drinks his coffee. He asks for the bill." },
                        { type: "summary", text: "You can now order coffee in Paris!" }
                    ],
                    quiz: [
                        { question: "How do you say 'Please' (formal)?", options:["S'il te plaît", "Merci", "S'il vous plaît", "Pardon"], answer: 2 },
                        { question: "Translate: I would like", options:["Je veux", "Je voudrais", "J'aime", "Je suis"], answer: 1 },
                        { question: "What is 'L'addition'?", options: ["The menu", "The table", "The bill", "The waiter"], answer: 2 }
                    ]
                },
                {
                    id: "fr_a1_u1_l3",
                    title: "Shopping",
                    scenario: "Clothing Store",
                    objective: "Ask for prices.",
                    steps:[
                        { type: "intro", text: "Let's go shopping!", subtext: "Learn to ask how much things cost." },
                        { type: "vocab", text: "Combien ça coûte?", subtext: "/kɔ̃.bjɛ̃ sa kut/", translation: "How much does it cost?" },
                        { type: "vocab", text: "C'est cher", subtext: "/sɛ ʃɛʁ/", translation: "It's expensive" },
                        { type: "dialogue", speaker: "Sophie", text: "Bonjour, combien coûte ce chapeau?" },
                        { type: "dialogue", speaker: "Vendeur", text: "Il coûte vingt euros." },
                        { type: "translation", text: "Vingt euros = 20 euros", note: "Euros is pronounced /ø.ʁo/" },
                        { type: "grammar", title: "Demonstratives", text: "Ce (this/masculine), Cette (this/feminine)." },
                        { type: "story", text: "Sophie achète le chapeau. Ce n'est pas cher.", translation: "Sophie buys the hat. It is not expensive." },
                        { type: "summary", text: "You survived French shopping!" }
                    ],
                    quiz:[
                        { question: "How do you ask for the price?", options:["Où est?", "Combien ça coûte?", "C'est quoi?", "Pourquoi?"], answer: 1 },
                        { question: "What does 'C'est cher' mean?", options: ["It's cheap", "It's far", "It's beautiful", "It's expensive"], answer: 3 },
                        { question: "'Vingt euros' means:", options:["10 euros", "20 euros", "30 euros", "5 euros"], answer: 1 }
                    ]
                }
            ]
        }
    },
    English: {
        A1: {
            "Unit 1: The Basics":[
                {
                    id: "en_a1_u1_l1",
                    title: "Welcome Home",
                    scenario: "Living Room",
                    objective: "Identify objects in a house.",
                    steps:[
                        { type: "intro", text: "Welcome to English A1!", subtext: "Let's explore the home." },
                        { type: "vocab", text: "House", subtext: "/haʊs/", translation: "Casa / Maison / Haus" },
                        { type: "vocab", text: "Living room", subtext: "/ˈlɪv.ɪŋ ˌruːm/", translation: "Sala de estar / Salon / Wohnzimmer" },
                        { type: "grammar", title: "Verb 'To Be'", text: "I am, You are, He/She/It is." },
                        { type: "dialogue", speaker: "John", text: "This is my house. It is big." },
                        { type: "dialogue", speaker: "Anna", text: "The living room is very nice." },
                        { type: "story", text: "John lives in a big house. The dog is in the living room." },
                        { type: "verb", title: "To Have", text: "I have, You have, He/She/It has." },
                        { type: "summary", text: "You can describe your house!" }
                    ],
                    quiz: [
                        { question: "Fill in the blank: The house ___ big.", options:["am", "is", "are", "be"], answer: 1 },
                        { question: "What room did they talk about?", options: ["Kitchen", "Bedroom", "Living room", "Bathroom"], answer: 2 },
                        { question: "Fill in: I ___ a dog.", options: ["has", "have", "am", "is"], answer: 1 }
                    ]
                },
                {
                    id: "en_a1_u1_l2",
                    title: "At the Park",
                    scenario: "City Park",
                    objective: "Talk about actions.",
                    steps:[
                        { type: "intro", text: "A walk in the park.", subtext: "Learn basic action verbs." },
                        { type: "vocab", text: "To play", subtext: "/pleɪ/", translation: "Jugar / Jouer / Spielen" },
                        { type: "vocab", text: "Dog", subtext: "/dɒɡ/", translation: "Perro / Chien / Hund" },
                        { type: "grammar", title: "Present Continuous", text: "Subject + am/is/are + verb-ing. Used for actions happening right now." },
                        { type: "dialogue", speaker: "Tom", text: "Look! The dog is playing." },
                        { type: "dialogue", speaker: "Sara", text: "Yes, and the children are running." },
                        { type: "story", text: "It is a sunny day. Everyone is happy at the park." },
                        { type: "summary", text: "You can describe actions!" }
                    ],
                    quiz:[
                        { question: "What is the dog doing?", options: ["Sleeping", "Playing", "Eating", "Barking"], answer: 1 },
                        { question: "The children ___ running.", options:["is", "am", "are", "be"], answer: 2 },
                        { question: "Choose the correct spelling:", options:["Chilren", "Childs", "Childrens", "Children"], answer: 3 }
                    ]
                },
                {
                    id: "en_a1_u1_l3",
                    title: "School Days",
                    scenario: "Library",
                    objective: "Ask for locations.",
                    steps:[
                        { type: "intro", text: "Time for school.", subtext: "Learn to ask 'Where'." },
                        { type: "vocab", text: "Where", subtext: "/weər/", translation: "Dónde / Où / Wo" },
                        { type: "vocab", text: "Library", subtext: "/ˈlaɪ.brər.i/", translation: "Biblioteca / Bibliothèque / Bibliothek" },
                        { type: "dialogue", speaker: "Student", text: "Excuse me, where is the library?" },
                        { type: "dialogue", speaker: "Teacher", text: "It is next to the cafeteria." },
                        { type: "grammar", title: "Prepositions of Place", text: "Next to, behind, in front of, under, over." },
                        { type: "story", text: "The student needs a book. The library is big and quiet." },
                        { type: "summary", text: "You can navigate a school!" }
                    ],
                    quiz:[
                        { question: "How do you ask for a location?", options: ["Who is...", "Where is...", "When is...", "Why is..."], answer: 1 },
                        { question: "The library is ___ the cafeteria.", options:["next to", "inside", "over", "far"], answer: 0 },
                        { question: "What do you find in a library?", options: ["Food", "Beds", "Books", "Cars"], answer: 2 }
                    ]
                }
            ]
        }
    },
    German: {
        A1: {
            "Unit 1: The Basics":[
                {
                    id: "de_a1_u1_l1",
                    title: "Meeting on the Street",
                    scenario: "Berlin Street",
                    objective: "Learn to ask someone's name.",
                    steps:[
                        { type: "intro", text: "Willkommen in Deutsch A1!", subtext: "Let's learn basic greetings." },
                        { type: "vocab", text: "Hallo", subtext: "/ˈhalo/", translation: "Hello", note: "Friendly greeting." },
                        { type: "vocab", text: "Wie heißt du?", subtext: "/viː haɪst duː/", translation: "What is your name?" },
                        { type: "grammar", title: "Heißen (To be called)", text: "Ich heiße (I am called), Du heißt (You are called)." },
                        { type: "dialogue", speaker: "Lukas", text: "Hallo! Ich heiße Lukas. Wie heißt du?" },
                        { type: "dialogue", speaker: "Anna", text: "Hallo Lukas, ich heiße Anna." },
                        { type: "verb", title: "Sein (To be)", text: "Ich bin (I am), Du bist (You are)." },
                        { type: "story", text: "Lukas und Anna stehen auf der Straße. Sie sprechen.", translation: "Lukas and Anna stand on the street. They speak." },
                        { type: "summary", text: "You can introduce yourself in German!" }
                    ],
                    quiz:[
                        { question: "How do you say 'Hello' in German?", options: ["Tschüss", "Bitte", "Hallo", "Danke"], answer: 2 },
                        { question: "What does 'Wie heißt du?' mean?", options:["How are you?", "What is your name?", "Where are you?", "Who are you?"], answer: 1 },
                        { question: "Fill in: Ich ___ Lukas.", options:["bin", "bist", "ist", "sind"], answer: 0 }
                    ]
                },
                {
                    id: "de_a1_u1_l2",
                    title: "At the Gym",
                    scenario: "Fitness Center",
                    objective: "Talk about sports and hobbies.",
                    steps:[
                        { type: "intro", text: "Let's get moving!", subtext: "Learn to talk about exercise." },
                        { type: "vocab", text: "Der Sport", subtext: "/ʃpɔʁt/", translation: "Sport / Exercise" },
                        { type: "vocab", text: "Machen", subtext: "/ˈmaxən/", translation: "To do / make" },
                        { type: "dialogue", speaker: "Felix", text: "Ich mache gerne Sport." },
                        { type: "dialogue", speaker: "Julia", text: "Ich auch! Ich laufe jeden Tag." },
                        { type: "translation", text: "Ich laufe = I run.", note: "Jeden Tag = Every day." },
                        { type: "grammar", title: "Verb Conjugation", text: "Ich mache, Du machst, Er/Sie macht." },
                        { type: "story", text: "Das Fitnessstudio ist groß. Felix und Julia machen Sport.", translation: "The gym is big. Felix and Julia do sports." },
                        { type: "summary", text: "You can talk about hobbies!" }
                    ],
                    quiz: [
                        { question: "What does 'Machen' mean?", options:["To sleep", "To eat", "To do/make", "To read"], answer: 2 },
                        { question: "Translate 'Ich laufe':", options:["I walk", "I swim", "I jump", "I run"], answer: 3 },
                        { question: "Fill in: Ich ___ Sport.", options:["macht", "mache", "machst", "machen"], answer: 1 }
                    ]
                },
                {
                    id: "de_a1_u1_l3",
                    title: "Train Travel",
                    scenario: "Train Station",
                    objective: "Learn travel vocabulary.",
                    steps:[
                        { type: "intro", text: "All aboard!", subtext: "Learn to navigate train stations." },
                        { type: "vocab", text: "Der Bahnhof", subtext: "/ˈbaːnhoːf/", translation: "Train station" },
                        { type: "vocab", text: "Das Ticket", subtext: "/ˈtɪkɪt/", translation: "Ticket" },
                        { type: "dialogue", speaker: "Tourist", text: "Entschuldigung, wo ist der Bahnhof?" },
                        { type: "dialogue", speaker: "Local", text: "Der Bahnhof ist da drüben." },
                        { type: "grammar", title: "Fahren (To travel/drive)", text: "Ich fahre, Du fährst. Used for vehicles." },
                        { type: "story", text: "Der Tourist kauft ein Ticket. Er fährt nach München.", translation: "The tourist buys a ticket. He travels to Munich." },
                        { type: "summary", text: "You are ready to travel in Germany!" }
                    ],
                    quiz:[
                        { question: "What is 'Der Bahnhof'?", options: ["The airport", "The train station", "The bus", "The hotel"], answer: 1 },
                        { question: "How do you ask 'Where is...?'", options:["Wer ist", "Wie ist", "Wo ist", "Was ist"], answer: 2 },
                        { question: "Which verb is used for traveling by train?", options: ["Gehen", "Fliegen", "Fahren", "Laufen"], answer: 2 }
                    ]
                }
            ]
        }
    },
    Spanish: {
        A1: {
            "Unit 1: The Basics":[
                {
                    id: "es_a1_u1_l1",
                    title: "Meet the Family",
                    scenario: "Family Gathering",
                    objective: "Identify family members.",
                    steps:[
                        { type: "intro", text: "¡Bienvenidos a Español A1!", subtext: "Let's learn family vocabulary." },
                        { type: "vocab", text: "La madre", subtext: "/la ˈma.ðɾe/", translation: "The mother" },
                        { type: "vocab", text: "El hermano", subtext: "/el eɾˈma.no/", translation: "The brother" },
                        { type: "grammar", title: "Ser (To be - Permanent)", text: "Yo soy, Tú eres, Él/Ella es." },
                        { type: "dialogue", speaker: "Carlos", text: "Ella es mi hermana, María." },
                        { type: "dialogue", speaker: "Lucía", text: "¡Mucho gusto, María!" },
                        { type: "story", text: "La familia de Carlos es grande. Su madre es muy simpática.", translation: "Carlos's family is big. His mother is very nice." },
                        { type: "summary", text: "You can introduce your family!" }
                    ],
                    quiz:[
                        { question: "What does 'El hermano' mean?", options: ["The father", "The brother", "The son", "The uncle"], answer: 1 },
                        { question: "Fill in: Ella ___ mi hermana.", options:["es", "soy", "eres", "son"], answer: 0 },
                        { question: "How do you say 'Nice to meet you'?", options: ["Hola", "Adiós", "Mucho gusto", "Por favor"], answer: 2 }
                    ]
                },
                {
                    id: "es_a1_u1_l2",
                    title: "At the Restaurant",
                    scenario: "Tapas Bar",
                    objective: "Order food and drinks.",
                    steps:[
                        { type: "intro", text: "Time to eat!", subtext: "Learn to order at a Spanish restaurant." },
                        { type: "vocab", text: "La mesa", subtext: "/la ˈme.sa/", translation: "The table" },
                        { type: "vocab", text: "Comer", subtext: "/koˈmeɾ/", translation: "To eat" },
                        { type: "grammar", title: "Querer (To want)", text: "Yo quiero, Tú quieres, Él quiere." },
                        { type: "dialogue", speaker: "Cliente", text: "Una mesa para dos, por favor." },
                        { type: "dialogue", speaker: "Camarero", text: "Sí, por aquí. ¿Qué quieren beber?" },
                        { type: "story", text: "Ellos se sientan en la mesa. Quieren comer tapas.", translation: "They sit at the table. They want to eat tapas." },
                        { type: "summary", text: "You are ready to order food in Spain!" }
                    ],
                    quiz:[
                        { question: "Translate 'Una mesa para dos':", options: ["A table for two", "Two drinks", "Two menus", "A chair for two"], answer: 0 },
                        { question: "What is the verb 'To eat'?", options:["Beber", "Vivir", "Comer", "Hablar"], answer: 2 },
                        { question: "Fill in: Yo ___ agua.", options: ["quieres", "quiere", "quiero", "queremos"], answer: 2 }
                    ]
                },
                {
                    id: "es_a1_u1_l3",
                    title: "Time and Routine",
                    scenario: "Morning Routine",
                    objective: "Tell time and talk about mornings.",
                    steps:[
                        { type: "intro", text: "What time is it?", subtext: "Learn to tell time and daily routines." },
                        { type: "vocab", text: "La hora", subtext: "/la ˈo.ɾa/", translation: "The hour / time" },
                        { type: "vocab", text: "La mañana", subtext: "/la maˈɲa.na/", translation: "The morning" },
                        { type: "dialogue", speaker: "Pablo", text: "¿Qué hora es?" },
                        { type: "dialogue", speaker: "Elena", text: "Son las ocho de la mañana." },
                        { type: "grammar", title: "Tener (To have)", text: "Yo tengo, Tú tienes, Él tiene. Used for age and obligations." },
                        { type: "story", text: "Es tarde. Pablo tiene que ir al trabajo.", translation: "It is late. Pablo has to go to work." },
                        { type: "summary", text: "You can manage your time in Spanish!" }
                    ],
                    quiz: [
                        { question: "How do you ask 'What time is it?'", options:["¿Cómo estás?", "¿Qué hora es?", "¿Dónde está?", "¿Quién es?"], answer: 1 },
                        { question: "'Son las ocho' means:", options:["It is 7 o'clock", "It is 8 o'clock", "It is 9 o'clock", "It is late"], answer: 1 },
                        { question: "Translate 'La mañana':", options:["The night", "The afternoon", "The morning", "Tomorrow"], answer: 2 }
                    ]
                }
            ]
        }
    },
    Italian: {
        A1: {
            "Unit 1: The Basics":[
                {
                    id: "it_a1_u1_l1",
                    title: "Italian Greetings",
                    scenario: "Piazza",
                    objective: "Learn to greet people in Italy.",
                    steps:[
                        { type: "intro", text: "Benvenuti in Italiano A1!", subtext: "Let's learn how to greet people." },
                        { type: "vocab", text: "Ciao", subtext: "/tʃaʊ/", translation: "Hello / Goodbye (Informal)" },
                        { type: "vocab", text: "Buongiorno", subtext: "/bwɔnˈdʒor.no/", translation: "Good morning (Formal)" },
                        { type: "grammar", title: "Stare (To stay/be - Health)", text: "Come stai? (How are you? - Informal). Sto bene (I am well)." },
                        { type: "dialogue", speaker: "Giuseppe", text: "Ciao Maria, come stai?" },
                        { type: "dialogue", speaker: "Maria", text: "Sto bene, grazie! E tu?" },
                        { type: "story", text: "Giuseppe e Maria sono in piazza. È una bella giornata.", translation: "Giuseppe and Maria are in the square. It is a beautiful day." },
                        { type: "summary", text: "You can greet people in Italy!" }
                    ],
                    quiz:[
                        { question: "Which greeting is used for 'Good morning'?", options: ["Buonasera", "Ciao", "Buongiorno", "Arrivederci"], answer: 2 },
                        { question: "How do you say 'I am well'?", options:["Sto male", "Sto bene", "Sono felice", "Grazie"], answer: 1 },
                        { question: "What does 'Grazie' mean?", options: ["Please", "Hello", "Thank you", "Sorry"], answer: 2 }
                    ]
                },
                {
                    id: "it_a1_u1_l2",
                    title: "Ordering Food",
                    scenario: "Pizzeria",
                    objective: "Learn to order iconic Italian food.",
                    steps:[
                        { type: "intro", text: "Hungry?", subtext: "Let's learn how to order food in Italy." },
                        { type: "vocab", text: "L'acqua", subtext: "/ˈak.kwa/", translation: "Water" },
                        { type: "vocab", text: "Vorrei", subtext: "/vorˈrɛ.i/", translation: "I would like" },
                        { type: "dialogue", speaker: "Cameriere", text: "Prego, cosa prendete?" },
                        { type: "dialogue", speaker: "Cliente", text: "Vorrei una pizza Margherita e dell'acqua." },
                        { type: "grammar", title: "Prendere (To take/have food)", text: "Io prendo (I take/have), Tu prendi (You take/have)." },
                        { type: "story", text: "La pizza è calda e deliziosa. Il cliente è felice.", translation: "The pizza is hot and delicious. The client is happy." },
                        { type: "summary", text: "You can order a pizza in Italy!" }
                    ],
                    quiz:[
                        { question: "What does 'Vorrei' mean?", options:["I have", "I am", "I would like", "I take"], answer: 2 },
                        { question: "Translate 'L'acqua':", options: ["The wine", "The water", "The bread", "The cheese"], answer: 1 },
                        { question: "What verb is often used to order food (literally 'to take')?", options:["Mangiare", "Bere", "Prendere", "Volere"], answer: 2 }
                    ]
                },
                {
                    id: "it_a1_u1_l3",
                    title: "In the City",
                    scenario: "City Streets",
                    objective: "Ask for directions.",
                    steps:[
                        { type: "intro", text: "Exploring the city.", subtext: "Learn to ask where places are." },
                        { type: "vocab", text: "Il museo", subtext: "/il muˈzɛ.o/", translation: "The museum" },
                        { type: "vocab", text: "La strada", subtext: "/la ˈstra.da/", translation: "The street / road" },
                        { type: "dialogue", speaker: "Turista", text: "Scusi, dov'è il museo?" },
                        { type: "dialogue", speaker: "Donna", text: "Il museo è vicino, in questa strada." },
                        { type: "grammar", title: "Andare (To go)", text: "Io vado (I go), Tu vai (You go), Lui/Lei va (He/She goes)." },
                        { type: "story", text: "Il turista va al museo. Cammina per la strada vecchia.", translation: "The tourist goes to the museum. He walks along the old street." },
                        { type: "summary", text: "You can navigate an Italian city!" }
                    ],
                    quiz:[
                        { question: "How do you say 'Where is...?'", options:["Come sta?", "Dov'è?", "Chi è?", "Perché?"], answer: 1 },
                        { question: "What does 'Vicino' mean?", options: ["Far", "Near / Close", "Big", "Small"], answer: 1 },
                        { question: "Translate 'Io vado':", options:["I go", "I eat", "I sleep", "I see"], answer: 0 }
                    ]
                }
            ]
        }
    }
};

const appLanguages = ["French", "English", "German", "Spanish", "Italian"];
const appLevels =["A1", "A2", "B1", "B2", "C1"];


// --- STATE MANAGEMENT ---
const app = {
    users: JSON.parse(localStorage.getItem('lingorise_users')) ||[],
    currentUser: null,
    
    // Lesson State
    activeLanguage: null,
    activeLevel: null,
    activeLessonObj: null,
    currentStepIndex: 0,
    currentQuizIndex: 0,
    quizScore: 0,

    init() {
        this.checkAuth();
        this.renderLanguageGrid();
        this.renderLevelGrid();
    },

    saveUsers() {
        localStorage.setItem('lingorise_users', JSON.stringify(this.users));
    },

    saveCurrentUser() {
        if(this.currentUser) {
            const index = this.users.findIndex(u => u.username === this.currentUser.username);
            if(index !== -1) {
                this.users[index] = this.currentUser;
                this.saveUsers();
            }
            localStorage.setItem('lingorise_session', JSON.stringify(this.currentUser));
        }
    },

    checkAuth() {
        const session = JSON.parse(localStorage.getItem('lingorise_session'));
        if(session) {
            this.currentUser = session;
            
            // Check day streak
            const today = new Date().toDateString();
            if(this.currentUser.lastLogin !== today) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                if(this.currentUser.lastLogin === yesterday.toDateString()) {
                    this.currentUser.streak++;
                } else {
                    this.currentUser.streak = 1; // Reset
                }
                this.currentUser.lastLogin = today;
                this.saveCurrentUser();
            }

            this.activeLanguage = this.currentUser.currentLanguage || "French";
            this.activeLevel = this.currentUser.currentLevel || "A1";
            
            this.navigate('dashboard');
        } else {
            this.navigate('welcome');
        }
    },

    // --- NAVIGATION ---
    navigate(pageId) {
        // Hide all pages
        document.querySelectorAll('.page, .page-content').forEach(el => el.classList.remove('active'));
        document.querySelectorAll('.page, #main-layout').forEach(el => el.classList.add('hidden'));
        
        // Remove active state from nav
        document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));

        const isMainAppPage =['dashboard', 'languages', 'levels', 'units', 'lesson', 'quiz', 'progress', 'mistakes', 'settings'].includes(pageId);
        
        if (isMainAppPage) {
            document.getElementById('main-layout').classList.remove('hidden');
            document.getElementById(`page-${pageId}`).classList.add('active');
            
            // Highlight nav item
            const navEl = document.getElementById(`nav-${pageId}`);
            if(navEl) navEl.classList.add('active');
            
            this.refreshPageData(pageId);
        } else {
            document.getElementById(`page-${pageId}`).classList.remove('hidden');
            document.getElementById(`page-${pageId}`).classList.add('active');
        }
        
        window.scrollTo(0,0);
    },

    refreshPageData(pageId) {
        if(!this.currentUser) return;
        
        if(pageId === 'dashboard') {
            document.getElementById('dash-streak').textContent = this.currentUser.streak;
            document.getElementById('dash-xp').textContent = this.currentUser.xp;
            document.getElementById('dash-current-lang').textContent = `${this.activeLanguage} (${this.activeLevel})`;
            
            // Find last uncompleted lesson
            let lastLesson = "Next up: Lesson 1";
            if(lessonData[this.activeLanguage] && lessonData[this.activeLanguage][this.activeLevel]) {
                const unit1 = lessonData[this.activeLanguage][this.activeLevel]["Unit 1: The Basics"];
                if(unit1) {
                    const uncompleted = unit1.find(l => !this.currentUser.completedLessons.includes(l.id));
                    if(uncompleted) lastLesson = `Next up: ${uncompleted.title}`;
                    else lastLesson = "Unit completed! Review available.";
                }
            }
            document.getElementById('dash-last-lesson').textContent = lastLesson;
        }
        else if(pageId === 'units') {
            this.renderUnits();
        }
        else if(pageId === 'progress') {
            document.getElementById('prog-xp').textContent = this.currentUser.xp;
            document.getElementById('prog-streak').textContent = this.currentUser.streak;
            document.getElementById('prog-lessons').textContent = this.currentUser.completedLessons.length;
            
            // Count completed by lang
            const langCounts = {};
            this.currentUser.completedLessons.forEach(id => {
                const langCode = id.split('_')[0]; // fr, en, de, es, it
                const map = {fr:'French', en:'English', de:'German', es:'Spanish', it:'Italian'};
                const lang = map[langCode];
                if(lang) {
                    langCounts[lang] = (langCounts[lang] || 0) + 1;
                }
            });
            
            let html = '';
            for(let [lang, count] of Object.entries(langCounts)) {
                html += `
                    <div class="prog-lang-item">
                        <span style="font-weight:700; font-size:1.1rem;">${lang}</span>
                        <span style="color:var(--primary); font-weight:700;">${count} Lessons</span>
                    </div>
                `;
            }
            if(html === '') html = '<p class="subtitle">No lessons completed yet.</p>';
            document.getElementById('prog-languages').innerHTML = html;
        }
        else if(pageId === 'mistakes') {
            const container = document.getElementById('mistakes-list');
            if(this.currentUser.mistakes.length === 0) {
                container.innerHTML = '<p class="subtitle">No mistakes to review yet! Great job.</p>';
                return;
            }
            let html = '';
            // Show last 10 mistakes
            const mistakes =[...this.currentUser.mistakes].reverse().slice(0, 10);
            mistakes.forEach(m => {
                html += `
                    <div class="mistake-card">
                        <div class="mistake-q">${m.question}</div>
                        <div class="mistake-wrong">Your answer: ${m.wrongAnswer}</div>
                        <div class="mistake-correct">Correct: ${m.correctAnswer}</div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }
        else if(pageId === 'settings') {
            document.getElementById('set-username').textContent = this.currentUser.username;
            document.getElementById('set-email').textContent = this.currentUser.email;
        }
    },

    // --- AUTHENTICATION ---
    handleSignup(e) {
        e.preventDefault();
        const user = document.getElementById('signup-username').value.trim();
        const email = document.getElementById('signup-email').value.trim();
        const pass = document.getElementById('signup-password').value;
        const conf = document.getElementById('signup-confirm').value;
        const err = document.getElementById('signup-error');

        if(pass !== conf) { err.textContent = "Passwords do not match."; return; }
        if(this.users.some(u => u.username === user || u.email === email)) { err.textContent = "Username or email already exists."; return; }

        const newUser = {
            username: user, email: email, password: pass,
            streak: 1, xp: 0, completedLessons: [], mistakes:[],
            currentLanguage: 'French', currentLevel: 'A1',
            lastLogin: new Date().toDateString()
        };

        this.users.push(newUser);
        this.saveUsers();
        
        // Auto login
        this.currentUser = newUser;
        this.saveCurrentUser();
        this.activeLanguage = 'French';
        this.activeLevel = 'A1';
        
        document.getElementById('form-signup').reset();
        err.textContent = "";
        this.navigate('dashboard');
    },

    handleLogin(e) {
        e.preventDefault();
        const ident = document.getElementById('login-identifier').value.trim();
        const pass = document.getElementById('login-password').value;
        const err = document.getElementById('login-error');

        const user = this.users.find(u => (u.username === ident || u.email === ident) && u.password === pass);
        
        if(user) {
            this.currentUser = user;
            this.activeLanguage = user.currentLanguage || 'French';
            this.activeLevel = user.currentLevel || 'A1';
            
            const today = new Date().toDateString();
            if(this.currentUser.lastLogin !== today) {
                const yesterday = new Date();
                yesterday.setDate(yesterday.getDate() - 1);
                if(this.currentUser.lastLogin === yesterday.toDateString()) {
                    this.currentUser.streak++;
                } else {
                    this.currentUser.streak = 1;
                }
                this.currentUser.lastLogin = today;
            }
            
            this.saveCurrentUser();
            document.getElementById('form-login').reset();
            err.textContent = "";
            this.navigate('dashboard');
        } else {
            err.textContent = "Invalid credentials.";
        }
    },

    logout() {
        this.currentUser = null;
        localStorage.removeItem('lingorise_session');
        this.navigate('welcome');
    },

    resetProgress() {
        if(confirm("Are you sure you want to reset all your progress, XP, and completed lessons?")) {
            this.currentUser.xp = 0;
            this.currentUser.streak = 1;
            this.currentUser.completedLessons = [];
            this.currentUser.mistakes =[];
            this.saveCurrentUser();
            this.refreshPageData('settings');
            alert("Progress reset successfully.");
        }
    },

    // --- SELECTION SCREENS ---
    renderLanguageGrid() {
        const container = document.getElementById('language-list');
        const flags = {French:'🇫🇷', English:'🇬🇧', German:'🇩🇪', Spanish:'🇪🇸', Italian:'🇮🇹'};
        container.innerHTML = appLanguages.map(lang => `
            <div class="select-card" onclick="app.selectLanguage('${lang}')">
                <div class="icon">${flags[lang]}</div>
                <h3>${lang}</h3>
            </div>
        `).join('');
    },

    selectLanguage(lang) {
        this.activeLanguage = lang;
        document.getElementById('level-lang-subtitle').textContent = `For ${lang}`;
        this.navigate('levels');
    },

    renderLevelGrid() {
        const container = document.getElementById('level-list');
        const desc = {A1:'Beginner', A2:'Elementary', B1:'Intermediate', B2:'Upper Int.', C1:'Advanced'};
        container.innerHTML = appLevels.map(lvl => `
            <div class="select-card" onclick="app.selectLevel('${lvl}')">
                <div style="font-size:2rem; font-weight:800; color:var(--primary);">${lvl}</div>
                <h3 style="margin-top:5px;">${desc[lvl]}</h3>
            </div>
        `).join('');
    },

    selectLevel(lvl) {
        this.activeLevel = lvl;
        this.currentUser.currentLanguage = this.activeLanguage;
        this.currentUser.currentLevel = this.activeLevel;
        this.saveCurrentUser();
        this.navigate('units');
    },

    // --- UNITS AND LESSONS ---
    renderUnits() {
        const container = document.getElementById('unit-list');
        
        const langData = lessonData[this.activeLanguage];
        if(!langData || !langData[this.activeLevel]) {
            container.innerHTML = `
                <div class="unit-section" style="text-align:center;">
                    <h3>Coming Soon!</h3>
                    <p>We are currently building content for ${this.activeLanguage} ${this.activeLevel}.</p>
                    <p>Try A1 level for full demo content.</p>
                </div>`;
            return;
        }

        const units = langData[this.activeLevel];
        let html = '';

        for(let [unitName, lessons] of Object.entries(units)) {
            html += `
                <div class="unit-section">
                    <h3>${unitName}</h3>
                    <p>Master the basics and start speaking.</p>
                    <div class="lesson-list">
                        ${lessons.map((lesson, idx) => {
                            const isCompleted = this.currentUser.completedLessons.includes(lesson.id);
                            const check = isCompleted ? '✅' : '▶️';
                            return `
                                <div class="lesson-item ${isCompleted ? 'completed' : ''}" onclick="app.startLesson('${lesson.id}', '${unitName}')">
                                    <div class="lesson-info">
                                        <h4>Lesson ${idx+1}: ${lesson.title}</h4>
                                        <span>Scenario: ${lesson.scenario}</span>
                                    </div>
                                    <div style="font-size:1.5rem;">${check}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            `;
        }
        container.innerHTML = html;
    },

    // --- LESSON PLAYER ---
    startLesson(lessonId, unitName) {
        const lessons = lessonData[this.activeLanguage][this.activeLevel][unitName];
        this.activeLessonObj = lessons.find(l => l.id === lessonId);
        this.currentStepIndex = 0;
        
        this.navigate('lesson');
        this.renderLessonStep();
    },

    renderLessonStep() {
        const step = this.activeLessonObj.steps[this.currentStepIndex];
        const container = document.getElementById('lesson-step-container');
        
        // Update Progress bar
        const progressPct = ((this.currentStepIndex) / this.activeLessonObj.steps.length) * 100;
        document.getElementById('lesson-progress').style.width = `${progressPct}%`;

        // Buttons
        document.getElementById('btn-prev-step').disabled = this.currentStepIndex === 0;
        document.getElementById('btn-next-step').textContent = this.currentStepIndex === this.activeLessonObj.steps.length - 1 ? 'Start Quiz' : 'Next';

        let html = `<div class="step-card">`;
        
        // Step type badge
        const badgeNames = {intro:'Introduction', vocab:'Vocabulary', grammar:'Grammar', dialogue:'Dialogue', story:'Reading', verb:'Verb Focus', translation:'Note', summary:'Summary'};
        html += `<div class="step-type-badge">${badgeNames[step.type] || step.type}</div>`;

        if(step.type === 'intro' || step.type === 'summary') {
            html += `<h2 class="step-text-large">${step.text}</h2>`;
            if(step.subtext) html += `<p class="step-subtext">${step.subtext}</p>`;
        } 
        else if(step.type === 'vocab') {
            html += `<div class="step-text-large">${step.text}</div>`;
            if(step.subtext) html += `<p class="step-subtext">${step.subtext}</p>`;
            if(step.translation) html += `<div class="step-translation">${step.translation}</div>`;
            if(step.note) html += `<p class="step-note">💡 ${step.note}</p>`;
        }
        else if(step.type === 'grammar' || step.type === 'verb') {
            html += `<h3 style="font-size:2rem; margin-bottom:20px;">${step.title}</h3>`;
            html += `<div class="step-translation" style="font-size:1.2rem; font-weight:500;">${step.text}</div>`;
        }
        else if(step.type === 'dialogue') {
            html += `<div class="dialogue-box">
                        <div class="dialogue-speaker">${step.speaker}</div>
                        <div class="dialogue-text">"${step.text}"</div>
                     </div>`;
        }
        else if(step.type === 'story') {
            html += `<div class="story-text">${step.text}</div>`;
            if(step.translation) {
                html += `<div style="margin-top:20px; border-top:1px solid #ddd; padding-top:15px; font-style:italic; color:#666;">
                            Translation: ${step.translation}
                         </div>`;
            }
        }
        else if(step.type === 'translation') {
            html += `<div class="step-translation">${step.text}</div>`;
            if(step.note) html += `<p class="step-note">💡 ${step.note}</p>`;
        }

        html += `</div>`;
        container.innerHTML = html;
    },

    nextStep() {
        if(this.currentStepIndex < this.activeLessonObj.steps.length - 1) {
            this.currentStepIndex++;
            this.renderLessonStep();
        } else {
            this.startQuiz();
        }
    },

    prevStep() {
        if(this.currentStepIndex > 0) {
            this.currentStepIndex--;
            this.renderLessonStep();
        }
    },

    confirmExitLesson() {
        if(confirm("Are you sure you want to exit the lesson? Your progress will be lost.")) {
            this.navigate('units');
        }
    },

    // --- QUIZ SYSTEM ---
    startQuiz() {
        this.currentQuizIndex = 0;
        this.quizScore = 0;
        this.navigate('quiz');
        this.renderQuizQuestion();
    },

    renderQuizQuestion() {
        const q = this.activeLessonObj.quiz[this.currentQuizIndex];
        const container = document.getElementById('quiz-container');
        
        document.getElementById('btn-submit-quiz').classList.add('hidden');
        document.getElementById('btn-next-quiz').classList.add('hidden');

        let html = `
            <div class="step-card" style="margin:auto;">
                <div class="step-type-badge">Question ${this.currentQuizIndex + 1} of ${this.activeLessonObj.quiz.length}</div>
                <div class="quiz-question">${q.question}</div>
                <div class="quiz-options" id="quiz-options">
                    ${q.options.map((opt, idx) => `
                        <div class="quiz-option" onclick="app.selectQuizOption(${idx})">${opt}</div>
                    `).join('')}
                </div>
                <div class="quiz-feedback" id="quiz-feedback"></div>
            </div>
        `;
        container.innerHTML = html;
    },

    selectQuizOption(idx) {
        // Prevent changing answer once submitted
        if(!document.getElementById('btn-next-quiz').classList.contains('hidden')) return;

        document.querySelectorAll('.quiz-option').forEach(el => el.classList.remove('selected'));
        const options = document.getElementById('quiz-options').children;
        options[idx].classList.add('selected');
        
        this.selectedAnswer = idx;
        document.getElementById('btn-submit-quiz').classList.remove('hidden');
    },

    submitQuizAnswer() {
        const q = this.activeLessonObj.quiz[this.currentQuizIndex];
        const options = document.getElementById('quiz-options').children;
        const feedback = document.getElementById('quiz-feedback');
        
        document.getElementById('btn-submit-quiz').classList.add('hidden');
        document.getElementById('btn-next-quiz').classList.remove('hidden');

        if(this.selectedAnswer === q.answer) {
            options[this.selectedAnswer].classList.add('correct');
            feedback.textContent = "Correct! Great job.";
            feedback.className = "quiz-feedback correct";
            this.quizScore++;
        } else {
            options[this.selectedAnswer].classList.add('wrong');
            options[q.answer].classList.add('correct');
            feedback.textContent = `Incorrect. The correct answer was: ${q.options[q.answer]}`;
            feedback.className = "quiz-feedback wrong";
            
            // Save mistake
            this.currentUser.mistakes.push({
                question: q.question,
                wrongAnswer: q.options[this.selectedAnswer],
                correctAnswer: q.options[q.answer],
                lang: this.activeLanguage
            });
            this.saveCurrentUser();
        }
    },

    nextQuizQuestion() {
        if(this.currentQuizIndex < this.activeLessonObj.quiz.length - 1) {
            this.currentQuizIndex++;
            this.renderQuizQuestion();
        } else {
            this.finishLesson();
        }
    },

    finishLesson() {
        // Grant XP (10 base + 5 per correct answer)
        const xpEarned = 10 + (this.quizScore * 5);
        this.currentUser.xp += xpEarned;
        
        // Mark as completed
        if(!this.currentUser.completedLessons.includes(this.activeLessonObj.id)) {
            this.currentUser.completedLessons.push(this.activeLessonObj.id);
        }
        
        this.saveCurrentUser();
        
        alert(`Lesson Completed!\nYou scored ${this.quizScore}/${this.activeLessonObj.quiz.length}\nYou earned ${xpEarned} XP!`);
        this.navigate('units');
    }
};

// Initialize app on load
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
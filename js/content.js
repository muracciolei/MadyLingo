export const COURSE = {
  title: 'MadyLingo',
  units: [
    {
      id: 'u1',
      title: 'Empezá',
      subtitle: 'Lo primero',
      icon: '🌱',
      lessons: [
        {
          id: 'u1-l1',
          title: 'Saludos',
          subtitle: 'Hola, ¿cómo estás?',
          icon: '👋',
          exercises: [
            {
              id: 'u1-l1-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "Hola" en italiano?',
              options: ['Ciao', 'Grazie', 'Arrivederci', 'Prego'],
              answer: 0,
              hint: 'Se usa de día y de noche.',
              explanation: 'Ciao significa hola y también chau. Entre conocidos es como nuestro "¿todo bien?"'
            },
            {
              id: 'u1-l1-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Buen día"',
              answer: 'Buongiorno',
              alternatives: ['Buon giorno'],
              hint: 'Se usa hasta pasado el mediodía, como nuestro "buen día" de mañana.',
              explanation: 'Buongiorno es literalmente "buen día". En el laburo italiano se dice apenas entrás.'
            },
            {
              id: 'u1-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Buonasera',
              options: ['Buonasera', 'Buongiorno', 'Arrivederci', 'Ciao'],
              answer: 0,
              hint: 'Es el saludo de la tarde y la noche.',
              explanation: 'Buonasera se usa desde el atardecer. Si llegás a una cena, esta es la palabra.'
            },
            {
              id: 'u1-l1-e4',
              type: 'bank',
              prompt: 'Armá el saludo: "Buen día, señor"',
              tokens: ['Buongiorno', 'signore', 'grazie', 'ciao'],
              answer: 'Buongiorno, signore',
              hint: 'Primero el saludo, después la persona.',
              explanation: 'Signore es "señor"; signora, "señora". Conviene usarlos hasta que te digan "dammi del tu".'
            },
            {
              id: 'u1-l1-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['Ciao', 'Hola / Chau'],
                ['Buongiorno', 'Buen día'],
                ['Buonasera', 'Buenas tardes o noches'],
                ['Arrivederci', 'Hasta luego']
              ],
              hint: 'Ciao es confianzudo; arrivederci suena más formal, como un "hasta luego" de oficina.'
            },
            {
              id: 'u1-l1-e6',
              type: 'choice',
              prompt: '¿Cuál usás para despedirte de un amigo?',
              options: ['Arrivederci', 'Buongiorno', 'Ciao', 'Prego'],
              answer: 2,
              hint: 'La misma palabra sirve para entrar y para salir.',
              explanation: 'Con amigos, "Ciao!". Con un desconocido o en una oficina, mejor "Arrivederci".'
            }
          ]
        },
        {
          id: 'u1-l2',
          title: 'Presentarse',
          subtitle: '¿Quién sos?',
          icon: '🪪',
          exercises: [
            {
              id: 'u1-l2-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "Me llamo" en italiano?',
              options: ['Mi chiamo', 'Mi chiedo', 'Io dico', 'Sono detto'],
              answer: 0,
              hint: 'Es el verbo "chiamarsi".',
              explanation: 'Mi chiamo + nombre: "Mi chiamo Lucía". Si preguntás, "Come ti chiami?"'
            },
            {
              id: 'u1-l2-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Soy argentino"',
              answer: 'Sono argentino',
              alternatives: ['Io sono argentino'],
              hint: 'El verbo essere en primera persona es sono.',
              explanation: 'Si habla una mujer: "Sono argentina". El gentilicio concuerda.'
            },
            {
              id: 'u1-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Yo soy Mariana"',
              tokens: ['Io', 'sono', 'Mariana', 'grazie', 'per'],
              answer: 'Io sono Mariana',
              hint: 'Yo + soy + nombre.',
              explanation: 'En italiano podés decir "Sono Mariana" y ya está; el "Io" se puede omitir, como acá el "yo".'
            },
            {
              id: 'u1-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Mi chiamo Giulia',
              options: ['Mi chiamo Giulia', 'Mi chiamo Giulio', 'Sono Giulia', 'Ciao Giulia'],
              answer: 0,
              hint: 'Escuchá bien "mi CHIA-mo".',
              explanation: 'Chiamarsi = llamarse. Giulia es femenino; Giulio, masculino.'
            },
            {
              id: 'u1-l2-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['Io', 'Yo'],
                ['Tu', 'Vos'],
                ['Lui', 'Él'],
                ['Lei', 'Ella / Usted']
              ],
              hint: 'Lei sirve para "ella" y también para tratar de usted: la mayúscula te saca de apuro.'
            },
            {
              id: 'u1-l2-e6',
              type: 'choice',
              prompt: '¿Qué significa "Piacere"?',
              options: ['Por favor', 'Mucho gusto', 'Hasta luego', 'Gracias'],
              answer: 1,
              hint: 'Se dice cuando te presentan a alguien.',
              explanation: '"Piacere, Lucía" es nuestro "mucho gusto, Lucía". Después podés agregar "Il piacere è mio".'
            }
          ]
        },
        {
          id: 'u1-l3',
          title: '¿Cómo estás?',
          subtitle: 'Para sentirte bien',
          icon: '😊',
          exercises: [
            {
              id: 'u1-l3-e1',
              type: 'choice',
              prompt: '¿Qué significa "Come stai?"',
              options: ['¿Cómo estás?', '¿Cómo te llamás?', '¿De dónde sos?', '¿Cuánto cuesta?'],
              answer: 0,
              hint: 'Viene del verbo stare, estar.',
              explanation: 'Come stai? es la pregunta de todos los días. Más formal: "Come sta?"'
            },
            {
              id: 'u1-l3-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Bien, gracias"',
              answer: 'Bene, grazie',
              alternatives: ['Bene grazie'],
              hint: 'Bene = bien.',
              explanation: 'Si estás excelente, "Benissimo, grazie!". Si estás regular, "Così così".'
            },
            {
              id: 'u1-l3-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "Non c'è male",
              options: ["Non c'è male", 'Non male', 'Molto male', 'Così così'],
              answer: 0,
              hint: 'Suena a un "no está mal" bien italiano.',
              explanation: 'Literalmente "no hay mal". Es un término medio: ni bien ni mal, como nuestro "ahí vamos".'
            },
            {
              id: 'u1-l3-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Estoy cansado"',
              tokens: ['Sono', 'stanco', 'grazie', 'bene'],
              answer: 'Sono stanco',
              hint: 'Soy + cansado; en italiano se dice con essere.',
              explanation: 'Sono stanco / Sono stanca según quien habla. Es una boludez acordar el género, pero suma.'
            },
            {
              id: 'u1-l3-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['Bene', 'Bien'],
                ['Male', 'Mal'],
                ['Così così', 'Más o menos'],
                ['Benissimo', 'Excelente']
              ],
              hint: 'Para un italiano, "bene" es la respuesta estándar: no hace falta drama.'
            },
            {
              id: 'u1-l3-e6',
              type: 'choice',
              prompt: 'Te preguntan "Come stai?" y estás excelente. ¿Qué respondés?',
              options: ['Male, grazie.', 'Prego.', 'Benissimo, grazie!', 'Arrivederci.'],
              answer: 2,
              hint: 'El superlativo de bene.',
              explanation: 'Benissimo = excelente. "Benone" también se usa, con el mismo tono entusiasta.'
            }
          ]
        },
        {
          id: 'u1-l4',
          title: 'Preguntas y respuestas',
          subtitle: '¿Qué tal?',
          icon: '❓',
          exercises: [
            {
              id: 'u1-l4-e1',
              type: 'choice',
              prompt: '¿Cómo se pregunta "¿De dónde sos?"',
              options: ['Dove sei?', 'Da dove sei?', 'Che cosa sei?', 'Come sei?'],
              answer: 1,
              hint: 'Da = desde; sei = sos.',
              explanation: 'También está "Di dove sei?". Las dos preguntas son correctas.'
            },
            {
              id: 'u1-l4-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Soy de Buenos Aires"',
              answer: 'Sono di Buenos Aires',
              alternatives: ['Io sono di Buenos Aires', 'Vengo da Buenos Aires'],
              hint: 'Sono di + ciudad.',
              explanation: 'En argentino diríamos "soy de Buenos Aires"; en italiano suena natural con "di".'
            },
            {
              id: 'u1-l4-e3',
              type: 'bank',
              prompt: 'Armá la pregunta: "¿De dónde sos?"',
              tokens: ['Di', 'dove', 'sei', 'grazie', 'sono'],
              answer: 'Di dove sei?',
              hint: 'Otra forma de preguntar el origen.',
              explanation: 'Si respondés: "Sono di Córdoba" o "Sono di Rosario".'
            },
            {
              id: 'u1-l4-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Che cosa fai?',
              options: ['Che ore sono?', 'Come ti chiami?', 'Che cosa fai?', 'Dove abiti?'],
              answer: 2,
              hint: 'Pregunta por qué hacés, no por la hora.',
              explanation: 'Che cosa fai? = ¿qué hacés? También se usa para preguntar a qué te dedicás.'
            },
            {
              id: 'u1-l4-e5',
              type: 'choice',
              prompt: '"Perché?" sirve para preguntar...',
              options: ['Cuándo', 'Dónde', 'Para qué precio', 'Por qué'],
              answer: 3,
              hint: 'Una de las palabras más usadas.',
              explanation: 'Perché? = ¿por qué? Y al responder también es "porque": "Perché sono stanco".'
            },
            {
              id: 'u1-l4-e6',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['Chi?', '¿Quién?'],
                ['Che?', '¿Qué?'],
                ['Dove?', '¿Dónde?'],
                ['Quando?', '¿Cuándo?'],
                ['Perché?', '¿Por qué?']
              ],
              hint: 'Son las cinco preguntas que más vas a usar cuando empieces a hablar.'
            }
          ]
        }
      ]
    },
    {
      id: 'u2',
      title: 'Café y averi',
      subtitle: 'Lo que te sirven en el bar',
      icon: '☕',
      lessons: [
        {
          id: 'u2-l1',
          title: 'En el bar',
          subtitle: 'Un caffè, per favore',
          icon: '☕',
          exercises: [
            {
              id: 'u2-l1-e1',
              type: 'choice',
              prompt: '¿Cómo pedís un café en italiano?',
              options: ['Un café, por favor', 'Una agua, grazie', 'Un caffè, per favore', 'Un pane, per piacere'],
              answer: 2,
              hint: "La palabra italiana lleva doble 'f'.",
              explanation: 'En Italia un "caffè" es un espresso corto y se toma parado en el bar. Acá pedimos un cortado.'
            },
            {
              id: 'u2-l1-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Un espresso, por favor"',
              answer: 'Un espresso, per favore',
              alternatives: ['Un espresso per favore', 'Un espresso, per piacere'],
              hint: '"Per favore" es infallible.',
              explanation: 'Pedir con "per favore" es como pedir con un "por favor" bien argentino: abre puertas.'
            },
            {
              id: 'u2-l1-e3',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Un cappuccino, per favore',
              options: ['Un caffè, per favore', 'Un cappuccino, per favore', 'Un latte, per favore', 'Acqua, per favore'],
              answer: 1,
              hint: 'Lleva leche y espuma por arriba.',
              explanation: 'El cappuccino es de mañana: con leche y cacao. Pedirlo después de comer es casi una herejía.'
            },
            {
              id: 'u2-l1-e4',
              type: 'bank',
              prompt: 'Armá la frase: "Querría un café"',
              tokens: ['Vorrei', 'un', 'caffè', 'grazie', 'arrivederci'],
              answer: 'Vorrei un caffè',
              hint: 'Vorrei es más suave que voglio.',
              explanation: 'Vorrei es el condicional de volere: como decir "quería un café..." pero sin sonar triste.'
            },
            {
              id: 'u2-l1-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['caffè', 'café / espresso'],
                ['cappuccino', 'café con leche y espuma'],
                ['latte', 'leche'],
                ['acqua', 'agua'],
                ['zucchero', 'azúcar']
              ],
              hint: 'Ojo con "latte": es leche. Si pedís "un latte", te traen leche, no un café con leche.'
            },
            {
              id: 'u2-l1-e6',
              type: 'choice',
              prompt: '¿Qué pedís si querés agua sin gas?',
              options: ['Acqua frizzante', 'Acqua di mare', 'Acqua naturale', 'Acqua calda'],
              answer: 2,
              hint: 'La contraria de "con gas".',
              explanation: 'Frizzante es con gas; naturale, sin gas. En Argentina pedimos "sin gas", allá "naturale".'
            }
          ]
        },
        {
          id: 'u2-l2',
          title: 'Los artículos',
          subtitle: 'El, la, un, una',
          icon: '🔤',
          exercises: [
            {
              id: 'u2-l2-e1',
              type: 'choice',
              prompt: 'El artículo correcto para "caffè" es...',
              options: ['la', 'lo', 'il', 'i'],
              answer: 2,
              hint: 'Masculino, singular y empieza con consonante.',
              explanation: 'Il caffè, il libro, il pane. Con vocal, se usa l’autobus: la l reemplaza al artículo.'
            },
            {
              id: 'u2-l2-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "la casa"',
              answer: 'la casa',
              alternatives: ['La casa'],
              hint: 'Casa es femenina.',
              explanation: 'La casa, la città, la lingua. Igual que acá: la casa, la ciudad, la lengua.'
            },
            {
              id: 'u2-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "un libro"',
              tokens: ['un', 'libro', 'una', 'il'],
              answer: 'un libro',
              hint: 'Libro es masculino.',
              explanation: 'Un libro / una casa. El artículo concuerda en género y número, como en español.'
            },
            {
              id: 'u2-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'la città',
              options: ['la città', 'il città', 'lo città', 'i città'],
              answer: 0,
              hint: 'Aunque termina en -à, es femenina.',
              explanation: 'La città es femenina. Por eso: "la città è bella".'
            },
            {
              id: 'u2-l2-e5',
              type: 'choice',
              prompt: '"Gli studenti" es...',
              options: ['Singular femenino', 'Plural masculino', 'Plural femenino', 'Singular masculino'],
              answer: 1,
              hint: 'Va antes de palabra que empieza con vocal.',
              explanation: 'Gli studenti, gli amici. Para femenino plural es "le studentesse".'
            },
            {
              id: 'u2-l2-e6',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['il libro', 'el libro'],
                ['la casa', 'la casa'],
                ['i libri', 'los libros'],
                ['le case', 'las casas']
              ],
              hint: 'El artículo cambia con el género y el número, igual que en argentino.'
            }
          ]
        },
        {
          id: 'u2-l3',
          title: 'La comida',
          subtitle: '¿Qué hay para comer?',
          icon: '🍝',
          exercises: [
            {
              id: 'u2-l3-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "pan" en italiano?',
              options: ['pasta', 'pane', 'pizza', 'pollo'],
              answer: 1,
              hint: 'Empieza con "pa" y termina en "ne".',
              explanation: 'Il pane. En la mesa italiana casi nunca falta: "Il pane, per favore".'
            },
            {
              id: 'u2-l3-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Quiero una pizza"',
              answer: 'Voglio una pizza',
              alternatives: ['Io voglio una pizza', 'Vorrei una pizza'],
              hint: 'Voglio = quiero.',
              explanation: 'Voglio es directo; vorrei es más educado. En un restaurant, vorrei gana.'
            },
            {
              id: 'u2-l3-e3',
              type: 'bank',
              prompt: 'Armá la frase: "La pasta es buena"',
              tokens: ['La', 'pasta', 'è', 'buona', 'grazie', 'molto'],
              answer: 'La pasta è buona',
              hint: 'La pasta + è + buena.',
              explanation: 'Buona concuerda con pasta. Si hablás del café: "Il caffè è buono".'
            },
            {
              id: 'u2-l3-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'La pasta è buonissima',
              options: ['La pasta è buonissima', 'La pasta è buona', 'La pizza è buonissima', 'La pasta è cattiva'],
              answer: 0,
              hint: 'Es un superlativo.',
              explanation: 'Buonissima = buenísima. Los italianos exageran con la comida, ¿viste? Con razón.'
            },
            {
              id: 'u2-l3-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['pane', 'pan'],
                ['formaggio', 'queso'],
                ['pomodoro', 'tomate'],
                ['insalata', 'ensalada'],
                ['vino', 'vino']
              ],
              hint: 'Pomodoro significa "manzana de oro": así le dicen al tomate.'
            },
            {
              id: 'u2-l3-e6',
              type: 'choice',
              prompt: '¿Qué es "la cena"?',
              options: ['El desayuno', 'El almuerzo', 'La merienda', 'La comida de la noche'],
              answer: 3,
              hint: 'Es la última comida del día.',
              explanation: 'Colazione (desayuno), pranzo (almuerzo), cena (cena). Aprendé los tres y ya está.'
            }
          ]
        },
        {
          id: 'u2-l4',
          title: 'Pedir la cuenta',
          subtitle: 'Il conto, per favore',
          icon: '🧾',
          exercises: [
            {
              id: 'u2-l4-e1',
              type: 'choice',
              prompt: '¿Cómo pedís la cuenta en un bar?',
              options: ['Il conto, per favore', 'Il menu, per favore', 'La cuenta, por favor', 'Il latte, per favore'],
              answer: 0,
              hint: 'Conto es masculino.',
              explanation: 'En Argentina pedimos "la factura"; en Italia, "il conto". Y siempre con un "per favore".'
            },
            {
              id: 'u2-l4-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "La cuenta, por favor"',
              answer: 'Il conto, per favore',
              alternatives: ['Il conto per favore', 'Il conto, per piacere'],
              hint: 'Il conto, no "la conto".',
              explanation: 'También podés decir "Possiamo avere il conto?" = ¿podemos tener la cuenta?'
            },
            {
              id: 'u2-l4-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Querría pagar la cuenta"',
              tokens: ['Vorrei', 'pagare', 'il', 'conto', 'grazie'],
              answer: 'Vorrei pagare il conto',
              hint: 'Vorrei + verbo en infinitivo.',
              explanation: 'Pagare = pagar. El infinitivo no cambia: "vorrei pagare", "voglio pagare".'
            },
            {
              id: 'u2-l4-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Il conto, per favore',
              options: ['Il menu, per favore', 'Il conto, per favore', 'Il latte, per favore', 'Il pane, per favore'],
              answer: 1,
              hint: 'Suena parecido a "conto".',
              explanation: 'Si el mozo te trae el menú otra vez, probá con "Il conto, per favore".'
            },
            {
              id: 'u2-l4-e5',
              type: 'choice',
              prompt: '"Servizio incluso" significa...',
              options: ['Hay que dejar propina', 'El servicio está incluido', 'No hay servicio', 'La cuenta está dividida'],
              answer: 1,
              hint: 'Incluso = incluido.',
              explanation: 'En Italia no se deja propina como acá: si hay servicio, ya viene en la cuenta.'
            },
            {
              id: 'u2-l4-e6',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['il menu', 'el menú'],
                ['il conto', 'la cuenta'],
                ['pagare', 'pagar'],
                ['ordinare', 'pedir (comida)'],
                ['il cameriere', 'el mozo']
              ],
              hint: 'Cameriere es mozo; cameriera, moza. Y "ordinare" es pedir, no ordenar.'
            }
          ]
        }
      ]
    },
    {
      id: 'u3',
      title: 'Familia y casa',
      subtitle: 'Los tuyos',
      icon: '🏠',
      lessons: [
        {
          id: 'u3-l1',
          title: 'La familia',
          subtitle: 'Mamá, papá y los demás',
          icon: '👨‍👩‍👧',
          exercises: [
            {
              id: 'u3-l1-e1',
              type: 'choice',
              prompt: '"Mia madre" es...',
              options: ['Mi papá', 'Mi hermana', 'Mi mamá', 'Mi hijo'],
              answer: 2,
              hint: 'Madre es femenino.',
              explanation: 'Mia madre, mio padre. El posesivo concuerda con la persona, no con quien habla.'
            },
            {
              id: 'u3-l1-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Mi papá"',
              answer: 'Mio padre',
              alternatives: ['Il mio padre', 'Mio papà'],
              hint: 'Padre es masculino: mio.',
              explanation: 'Mio padre o mio papà: los dos se usan. "Papà" lleva tilde y va con "mio".'
            },
            {
              id: 'u3-l1-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Tengo dos hermanas"',
              tokens: ['Ho', 'due', 'sorelle', 'fratelli', 'grazie'],
              answer: 'Ho due sorelle',
              hint: 'Ho = tengo; sorelle = hermanas.',
              explanation: 'Sorelle son hermanas; fratelli, hermanos. Ojo que se parecen pero no es lo mismo.'
            },
            {
              id: 'u3-l1-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Mia sorella si chiama Giulia',
              options: ['Mio fratello si chiama Giulia', 'Mia sorella si chiama Giulia', 'Mia madre si chiama Giulia', 'Mia sorella si chiama Giulio'],
              answer: 1,
              hint: 'Escuchá "SO-rella".',
              explanation: 'Si chiama = se llama. "Mia sorella si chiama Giulia": mi hermana se llama Julia.'
            },
            {
              id: 'u3-l1-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['madre', 'mamá'],
                ['padre', 'papá'],
                ['fratello', 'hermano'],
                ['sorella', 'hermana'],
                ['nonna', 'abuela']
              ],
              hint: 'La nonna es la abuela, esa que siempre te guarda algo de comer.'
            },
            {
              id: 'u3-l1-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "mis hijos" en italiano?',
              options: ['Le mie figlie', 'Il mio figlio', 'I miei figli', 'I miei figlie'],
              answer: 2,
              hint: 'Figli incluye a los varones.',
              explanation: 'I miei figli = mis hijos; le mie figlie = mis hijas. Como en español, "hijos" es el plural general.'
            }
          ]
        },
        {
          id: 'u3-l2',
          title: 'Verbos en -are',
          subtitle: 'Hablar, vivir, laburar',
          icon: '🔧',
          exercises: [
            {
              id: 'u3-l2-e1',
              type: 'choice',
              prompt: 'El verbo "parlare" significa...',
              options: ['comer', 'hablar', 'vivir', 'ir'],
              answer: 1,
              hint: 'Se parece a "parlar".',
              explanation: 'Los verbos terminados en -are son de la primera conjugación: parlare, abitare, lavorare.'
            },
            {
              id: 'u3-l2-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Yo hablo italiano"',
              answer: 'Parlo italiano',
              alternatives: ['Io parlo italiano'],
              hint: 'Yo termina en -o.',
              explanation: 'Io parlo, tu parli, lui/lei parla. En argentino: yo hablo, vos hablás, él habla.'
            },
            {
              id: 'u3-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Vivo en Roma"',
              tokens: ['Abito', 'a', 'Roma', 'grazie', 'sono'],
              answer: 'Abito a Roma',
              hint: 'Abitare = vivir.',
              explanation: 'A + ciudad: abito a Roma. "Abito in Italia" si hablás del país.'
            },
            {
              id: 'u3-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Lavoro a Milano',
              options: ['Lavoro a Roma', 'Lavoro a Milano', 'Abito a Milano', 'Parlo a Milano'],
              answer: 1,
              hint: 'Escuchá "la-VO-ro".',
              explanation: 'Lavorare = trabajar, laburar. "Lavoro a Milano" = trabajo en Milán.'
            },
            {
              id: 'u3-l2-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['parlare', 'hablar'],
                ['abitare', 'vivir'],
                ['lavorare', 'trabajar'],
                ['studiare', 'estudiar'],
                ['mangiare', 'comer']
              ],
              hint: 'Todos terminan en -are y en "yo" van con -o: parlo, abito, lavoro.'
            },
            {
              id: 'u3-l2-e6',
              type: 'choice',
              prompt: '"Studi" es la forma de...',
              options: ['Yo estudio', 'Nosotros estudiamos', 'Vos / él / ella estudia', 'Ellos estudian'],
              answer: 2,
              hint: 'Es la segunda y tercera persona del singular.',
              explanation: 'Tu studi, lui/lei studia. En argentino: "vos estudiás, él estudia".'
            }
          ]
        },
        {
          id: 'u3-l3',
          title: 'Mi casa',
          subtitle: 'Cada rincón',
          icon: '🏡',
          exercises: [
            {
              id: 'u3-l3-e1',
              type: 'choice',
              prompt: '"La cucina" es...',
              options: ['El baño', 'La cocina', 'El dormitorio', 'El jardín'],
              answer: 1,
              hint: 'Ahí se cocina.',
              explanation: 'La cucina = la cocina. "In cucina" = en la cocina.'
            },
            {
              id: 'u3-l3-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Mi casa es grande"',
              answer: 'La mia casa è grande',
              alternatives: ['Mia casa è grande'],
              hint: 'Casa es femenina: la mia casa.',
              explanation: 'Grande es igual para masculino y femenino: "il cane è grande", "la casa è grande".'
            },
            {
              id: 'u3-l3-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Tengo una casa chica"',
              tokens: ['Ho', 'una', 'casa', 'piccola', 'grande', 'molto'],
              answer: 'Ho una casa piccola',
              hint: 'Ho + una + casa + adjetivo.',
              explanation: 'Piccola concuerda con casa. Para un departamento chico: "un appartamento piccolo".'
            },
            {
              id: 'u3-l3-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Il bagno è piccolo',
              options: ['La camera è piccola', 'Il bagno è piccolo', 'Il bagno è grande', 'La cucina è piccola'],
              answer: 1,
              hint: 'Bagno es el baño.',
              explanation: 'Il bagno, la camera da letto, il salotto: las tres palabras clave para alquilar.'
            },
            {
              id: 'u3-l3-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['casa', 'casa'],
                ['cucina', 'cocina'],
                ['bagno', 'baño'],
                ['camera', 'dormitorio'],
                ['giardino', 'jardín']
              ],
              hint: 'La camera da letto es el dormitorio; "camera" sola es habitación.'
            },
            {
              id: 'u3-l3-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "el living" en italiano?',
              options: ['Il salone', 'La stanza', 'Il salotto', 'Il giardino'],
              answer: 2,
              hint: 'Es donde se sienta la familia.',
              explanation: 'Salotto es el living de todos los días; salone es un salón más grande o elegante.'
            }
          ]
        },
        {
          id: 'u3-l4',
          title: 'Rutinas diarias',
          subtitle: 'Todos los días',
          icon: '🔄',
          exercises: [
            {
              id: 'u3-l4-e1',
              type: 'choice',
              prompt: '"Ogni giorno" significa...',
              options: ['Ayer', 'Todos los días', 'Mañana', 'Nunca'],
              answer: 1,
              hint: 'Ogni = cada.',
              explanation: 'Ogni giorno = cada día. También: "ogni mattina" = cada mañana.'
            },
            {
              id: 'u3-l4-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Me despierto a las siete"',
              answer: 'Mi sveglio alle sette',
              alternatives: ['Mi sveglio a le sette'],
              hint: 'Svegliarsi = despertarse. Para la hora, "alle".',
              explanation: 'A las siete es "alle sette". "A le sette" también se escribe y es válido.'
            },
            {
              id: 'u3-l4-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Voy a la escuela"',
              tokens: ['Vado', 'a', 'scuola', 'lavoro', 'casa'],
              answer: 'Vado a scuola',
              hint: 'Vado = voy.',
              explanation: 'Con lugares, "a": vado a scuola, vado a lavoro, vado a casa.'
            },
            {
              id: 'u3-l4-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Faccio colazione alle sette',
              options: ['Faccio colazione alle sette', 'Faccio pranzo alle sette', 'Mangio la cena alle sette', 'Bevo il caffè alle sette'],
              answer: 0,
              hint: 'Fare colazione = desayunar.',
              explanation: 'En Italia el desayuno es café y brioche; acá, café con leche y factura. Costumbres, ¿viste?'
            },
            {
              id: 'u3-l4-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['la mattina', 'la mañana'],
                ['il pomeriggio', 'la tarde'],
                ['la sera', 'la noche (al atardecer)'],
                ['la notte', 'la madrugada']
              ],
              hint: 'La sera es cuando se encienden las luces; la notte, ya entrada la noche.'
            },
            {
              id: 'u3-l4-e6',
              type: 'choice',
              prompt: '"Di solito" significa...',
              options: ['Nunca', 'Generalmente', 'Siempre', 'Apenas'],
              answer: 1,
              hint: 'Se usa mucho para hablar de rutinas.',
              explanation: 'Di solito = de costumbre, normalmente. "Di solito bevo il caffè" = normalmente tomo café.'
            }
          ]
        }
      ]
    },
    {
      id: 'u4',
      title: 'Ciudad y compras',
      subtitle: 'Por ahí, caminando',
      icon: '🏙️',
      lessons: [
        {
          id: 'u4-l1',
          title: 'La ciudad',
          subtitle: 'Plazas, calles y mercados',
          icon: '🗺️',
          exercises: [
            {
              id: 'u4-l1-e1',
              type: 'choice',
              prompt: '"La piazza" es...',
              options: ['La calle', 'El puente', 'La plaza', 'El mercado'],
              answer: 2,
              hint: 'Igual que en argentino.',
              explanation: 'La piazza = la plaza. "Piazza San Marco" es la plaza más famosa de Venecia.'
            },
            {
              id: 'u4-l1-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "La calle es larga"',
              answer: 'La strada è lunga',
              alternatives: ['La via è lunga'],
              hint: 'Strada = calle.',
              explanation: 'Lunga concuerda con strada. "Via" también es calle y se usa mucho en las direcciones.'
            },
            {
              id: 'u4-l1-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Voy a la ciudad"',
              tokens: ['Vado', 'in', 'città', 'a', 'grazie'],
              answer: 'Vado in città',
              hint: 'Ciudad = città y va con "in".',
              explanation: 'Vado a Roma (ciudad concreta), pero vado in città (la ciudad en general).'
            },
            {
              id: 'u4-l1-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Il mercato è qui vicino',
              options: ['Il mercato è lontano', 'La piazza è qui vicino', 'Il museo è qui vicino', 'Il mercato è qui vicino'],
              answer: 3,
              hint: 'Qui vicino = acá cerca.',
              explanation: 'Qui vicino es como decir "acá nomás". "Lontano" sería lejos.'
            },
            {
              id: 'u4-l1-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['strada', 'calle'],
                ['piazza', 'plaza'],
                ['mercato', 'mercado'],
                ['museo', 'museo'],
                ['stazione', 'estación']
              ],
              hint: 'La stazione es la estación de tren: indispensable para moverse.'
            },
            {
              id: 'u4-l1-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "a la derecha"?',
              options: ['Avanti', 'A sinistra', 'Indietro', 'A destra'],
              answer: 3,
              hint: 'La contraria de a la izquierda.',
              explanation: 'A destra = a la derecha; a sinistra = a la izquierda. "Avanti" es adelante.'
            }
          ]
        },
        {
          id: 'u4-l2',
          title: 'Direcciones y colectivos',
          subtitle: '¿Dónde queda?',
          icon: '🚌',
          exercises: [
            {
              id: 'u4-l2-e1',
              type: 'choice',
              prompt: '¿Cómo preguntás por una dirección?',
              options: ["Dov'è la stazione?", 'Che ore sono?', 'Quanto costa?', 'Come stai?'],
              answer: 0,
              hint: 'Dov’è = dónde está.',
              explanation: "Dov'è la stazione? = ¿dónde está la estación? Es la pregunta número uno en la calle."
            },
            {
              id: 'u4-l2-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "¿Dónde está la estación?"',
              answer: "Dov'è la stazione?",
              alternatives: ['Dove è la stazione?', "Dov'è la stazione"],
              hint: 'Con apóstrofo: dov’è.',
              explanation: 'También podés preguntar "Dove si trova la stazione?" = ¿dónde se encuentra...?'
            },
            {
              id: 'u4-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Doblá a la izquierda"',
              tokens: ['Gira', 'a', 'sinistra', 'destra', 'vai'],
              answer: 'Gira a sinistra',
              hint: 'Girare = doblar / girar.',
              explanation: 'En argentino: "dobrá a la izquierda". En italiano: "gira a sinistra".'
            },
            {
              id: 'u4-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: "L'autobus numero cinque",
              options: ["L'autobus numero quattro", "L'autobus numero cinque", "Il treno numero cinque", "L'autobus numero sei"],
              answer: 1,
              hint: 'Cinque es cinco.',
              explanation: 'Autobus es masculino, pero va con "l" porque empieza con vocal: l’autobus.'
            },
            {
              id: 'u4-l2-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['dritto', 'derecho / recto'],
                ['a destra', 'a la derecha'],
                ['a sinistra', 'a la izquierda'],
                ['vicino', 'cerca'],
                ['lontano', 'lejos']
              ],
              hint: '"Vai dritto" = seguí derecho, lo que decimos "seguí recto".'
            },
            {
              id: 'u4-l2-e6',
              type: 'choice',
              prompt: '"La fermata" es...',
              options: ['El boleto', 'La parada del colectivo', 'El chofer', 'La calle'],
              answer: 1,
              hint: 'Donde esperás el colectivo.',
              explanation: 'La fermata dell’autobus es la parada. Acá decimos "la parada del colectivo".'
            }
          ]
        },
        {
          id: 'u4-l3',
          title: 'Números y precios',
          subtitle: '¿Cuánto cuesta?',
          icon: '🔢',
          exercises: [
            {
              id: 'u4-l3-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "cinco" en italiano?',
              options: ['quattro', 'sette', 'cinque', 'sei'],
              answer: 2,
              hint: 'Suena a "chin-que".',
              explanation: 'Uno, due, tre, quattro, cinque. Aprendé los primeros cinco y está todo.'
            },
            {
              id: 'u4-l3-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "veinte"',
              answer: 'venti',
              hint: 'Diez es dieci; veinte, venti.',
              explanation: 'Dieci (10), venti (20), trenta (30). Las decenas van cambiando de a diez.'
            },
            {
              id: 'u4-l3-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Cuesta diez euros"',
              tokens: ['Costo', 'dieci', 'euro', 'cento', 'grazie'],
              answer: 'Costo dieci euro',
              hint: 'Costare = costar.',
              explanation: 'En italiano no va "de": "dieci euro", no "dieci di euro".'
            },
            {
              id: 'u4-l3-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Quanto costa?',
              options: ['Quanti anni hai?', 'Che ore sono?', 'Dove abiti?', 'Quanto costa?'],
              answer: 3,
              hint: 'Es la pregunta del mostrador.',
              explanation: 'Quanto costa? = ¿cuánto cuesta? Para varios: "Quanto costano?"'
            },
            {
              id: 'u4-l3-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['uno', 'uno'],
                ['due', 'dos'],
                ['tre', 'tres'],
                ['quattro', 'cuatro'],
                ['cinque', 'cinco']
              ],
              hint: 'Los primeros cinco son los que más se usan para pedir café.'
            },
            {
              id: 'u4-l3-e6',
              type: 'choice',
              prompt: '"Cento" es...',
              options: ['Diez', 'Cincuenta', 'Cien', 'Mil'],
              answer: 2,
              hint: 'El número de los cien pesos... en euros.',
              explanation: 'Cento = 100; mille = 1000. "Cento euro" es un número común en la cuenta.'
            }
          ]
        },
        {
          id: 'u4-l4',
          title: 'De compras',
          subtitle: 'Probadores y cajas',
          icon: '🛍️',
          exercises: [
            {
              id: 'u4-l4-e1',
              type: 'choice',
              prompt: '¿Cómo se dice "quiero comprar" en italiano?',
              options: ['Voglio vendere', 'Voglio comprare', 'Voglio pagare', 'Voglio mangiare'],
              answer: 1,
              hint: 'Comprare se parece a "comprar".',
              explanation: 'Voglio comprare = quiero comprar. Vendere es vender, ojo con la diferencia.'
            },
            {
              id: 'u4-l4-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Quiero este libro"',
              answer: 'Voglio questo libro',
              alternatives: ['Vorrei questo libro', 'Io voglio questo libro'],
              hint: 'Questo = este.',
              explanation: 'Questo libro / questa felpa / questi libri / queste felpe. Cuatro formas, ya está.'
            },
            {
              id: 'u4-l4-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Querría comprar una campera"',
              tokens: ['Vorrei', 'comprare', 'una', 'felpa', 'grazie', 'due'],
              answer: 'Vorrei comprare una felpa',
              hint: 'Felpa es el buzo o campera liviana.',
              explanation: 'En Italia una "felpa" es lo que acá llamamos buzo con capucha. Mirá si no es útil.'
            },
            {
              id: 'u4-l4-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Posso provare?',
              options: ['Posso pagare?', 'Voglio provare?', 'Quanto costa?', 'Posso provare?'],
              answer: 3,
              hint: 'Provare es probarse la ropa.',
              explanation: 'En el probador: "Posso provare?" = ¿puedo probarlo? "Posso" = puedo.'
            },
            {
              id: 'u4-l4-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['negozio', 'tienda'],
                ['prezzo', 'precio'],
                ['sconto', 'descuento'],
                ['cassa', 'caja'],
                ['busta', 'bolsa']
              ],
              hint: 'La cassa es donde pagás; la busta es la bolsa que te dan.'
            },
            {
              id: 'u4-l4-e6',
              type: 'choice',
              prompt: '"Su misura" significa...',
              options: ['En oferta', 'De segunda mano', 'Hecho a medida', 'Con descuento'],
              answer: 2,
              hint: 'A medida del cliente.',
              explanation: 'Su misura = a medida. "In saldo" es en oferta, lo que acá llamamos "en promo".'
            }
          ]
        }
      ]
    },
    {
      id: 'u5',
      title: 'Pasado y gustos',
      subtitle: 'Lo que ya fue',
      icon: '⏳',
      lessons: [
        {
          id: 'u5-l1',
          title: 'Passato prossimo con avere',
          subtitle: 'Ayer hice cosas',
          icon: '⏮️',
          exercises: [
            {
              id: 'u5-l1-e1',
              type: 'choice',
              prompt: '"Ho mangiato" significa...',
              options: ['Como', 'Comí / he comido', 'Comeré', 'Estoy comiendo'],
              answer: 1,
              hint: 'Ho es del verbo avere.',
              explanation: 'Ho + participio mangiato. En argentino usamos "comí"; en italiano, "ho mangiato".'
            },
            {
              id: 'u5-l1-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Ayer comí una pizza"',
              answer: 'Ieri ho mangiato una pizza',
              alternatives: ['Ieri ho mangiato una pizza.'],
              hint: 'Ieri = ayer.',
              explanation: 'Ieri va al principio o al final: "Ho mangiato una pizza ieri". Las dos están bien.'
            },
            {
              id: 'u5-l1-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Bebí un café"',
              tokens: ['Ho', 'bevuto', 'un', 'caffè', 'grazie', 'sono'],
              answer: 'Ho bevuto un caffè',
              hint: 'Bere → bevuto, es irregular.',
              explanation: 'No es "beruto": bere da "bevuto". Es de esas boludeces que hay que memorizar.'
            },
            {
              id: 'u5-l1-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Ho comprato il pane',
              options: ['Ho mangiato il pane', 'Ho comprato il pane', 'Ho pagato il pane', 'Ho comprato la pasta'],
              answer: 1,
              hint: 'Comprare → comprato.',
              explanation: 'Comprare es regular: comprato. Los participios en -ato son la mayoría.'
            },
            {
              id: 'u5-l1-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['mangiato', 'comido'],
                ['bevuto', 'bebido'],
                ['comprato', 'comprado'],
                ['pagato', 'pagado'],
                ['parlato', 'hablado']
              ],
              hint: 'Casi todos los participios de -are terminan en -ato.'
            },
            {
              id: 'u5-l1-e6',
              type: 'choice',
              prompt: '¿Cuál es el participio de "finire"?',
              options: ['finato', 'finita', 'finito', 'fine'],
              answer: 2,
              hint: 'Los verbos en -ire van con -ito.',
              explanation: 'Finire → finito. "Ho finito" = terminé / he terminado.'
            }
          ]
        },
        {
          id: 'u5-l2',
          title: 'Passato prossimo con essere',
          subtitle: 'Fui, vine, llegué',
          icon: '⏮️',
          exercises: [
            {
              id: 'u5-l2-e1',
              type: 'choice',
              prompt: '¿Qué verbo usa "essere" en el pasado?',
              options: ['Mangiare', 'Andare', 'Comprare', 'Bere'],
              answer: 1,
              hint: 'Es el verbo ir.',
              explanation: 'Los verbos de movimiento (andare, venire, partire, arrivare) usan essere.'
            },
            {
              id: 'u5-l2-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Fui a Roma"',
              answer: 'Sono andato a Roma',
              alternatives: ['Sono andata a Roma', 'Io sono andato a Roma'],
              hint: 'Sono + andato (o andata si habla una mujer).',
              explanation: 'El participio concuerda: andato, andata, andati, andate. Igual con venuto.'
            },
            {
              id: 'u5-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Vine a casa"',
              tokens: ['Sono', 'venuto', 'a', 'casa', 'grazie', 'ho'],
              answer: 'Sono venuto a casa',
              hint: 'Venire → venuto.',
              explanation: 'Venuto = vine / he venido. Si habla una mujer: venuta.'
            },
            {
              id: 'u5-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Sono arrivato tardi',
              options: ['Sono partito tardi', 'Ho arrivato tardi', 'Sono arrivato tardi', 'Sono arrivata presto'],
              answer: 2,
              hint: 'Arrivare = llegar.',
              explanation: 'Tardi es tarde. "Sono arrivato tardi" = llegué tarde, como cuando se te corta el colectivo.'
            },
            {
              id: 'u5-l2-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['sono andato/a', 'fui / he ido'],
                ['sono venuto/a', 'vine / he venido'],
                ['sono partito/a', 'salí / he salido'],
                ['sono arrivato/a', 'llegué / he llegado']
              ],
              hint: 'Con essere el participio se pone de acuerdo con quien habla.'
            },
            {
              id: 'u5-l2-e6',
              type: 'choice',
              prompt: '"Sono partita" lo dice...',
              options: ['Un hombre', 'Un grupo de hombres', 'Un grupo de mujeres', 'Una mujer'],
              answer: 3,
              hint: 'Fijate en la terminación -a.',
              explanation: 'Partita: femenino singular. "Sono partite" sería un grupo de mujeres.'
            }
          ]
        },
        {
          id: 'u5-l3',
          title: 'Mis gustos',
          subtitle: 'Me gusta, me encanta',
          icon: '❤️',
          exercises: [
            {
              id: 'u5-l3-e1',
              type: 'choice',
              prompt: '"Mi piace" significa...',
              options: ['Me gustan', 'Me gusta', 'Quiero', 'Tengo'],
              answer: 1,
              hint: 'Es singular.',
              explanation: 'Mi piace + una cosa; mi piacciono + varias cosas. El "mi" es como nuestro "me".'
            },
            {
              id: 'u5-l3-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Me gusta el café"',
              answer: 'Mi piace il caffè',
              alternatives: ['Mi piace il caffè.'],
              hint: 'Piace + sustantivo singular con artículo.',
              explanation: 'Acá decimos "me gusta el café"; allá, "mi piace il caffè". Igual de natural.'
            },
            {
              id: 'u5-l3-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Me gustan los libros"',
              tokens: ['Mi', 'piacciono', 'i', 'libri', 'piace', 'grazie'],
              answer: 'Mi piacciono i libri',
              hint: 'Libros es plural: piacciono.',
              explanation: 'I libri = los libros. "Mi piacciono i libri" suena como un italiano de verdad.'
            },
            {
              id: 'u5-l3-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Mi piace molto la musica',
              options: ['Mi piacciono molto i libri', 'Non mi piace la musica', 'Mi piace il cinema', 'Mi piace molto la musica'],
              answer: 3,
              hint: 'Molto va después del verbo.',
              explanation: 'Mi piace molto = me gusta mucho. "Molto" también sirve con adjetivos: "buonissimo".'
            },
            {
              id: 'u5-l3-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['mi piace', 'me gusta (una cosa)'],
                ['mi piacciono', 'me gustan (varias)'],
                ['non mi piace', 'no me gusta'],
                ['adoro', 'me encanta']
              ],
              hint: 'Ojo: para decir "me encanta", los italianos dicen "adoro".'
            },
            {
              id: 'u5-l3-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "me encanta la pizza" en italiano?',
              options: ['Voglio la pizza', 'Adoro la pizza', 'Ho la pizza', 'Mi piace la pizza'],
              answer: 1,
              hint: 'Es más fuerte que "mi piace".',
              explanation: 'Adorare = encantar. "Adoro la pizza" es como decir "la pizza me vuelve loco".'
            }
          ]
        },
        {
          id: 'u5-l4',
          title: 'El clima',
          subtitle: '¿Qué tiempo hace?',
          icon: '☀️',
          exercises: [
            {
              id: 'u5-l4-e1',
              type: 'choice',
              prompt: '"Fa freddo" significa...',
              options: ['Hace calor', 'Hace viento', 'Hace frío', 'Llueve'],
              answer: 2,
              hint: 'Para el clima se usa el verbo fare.',
              explanation: 'Fa freddo, fa caldo. Es el "hace" de nuestro "hace frío".'
            },
            {
              id: 'u5-l4-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Hoy hace calor"',
              answer: 'Oggi fa caldo',
              alternatives: ['Oggi è caldo'],
              hint: 'Oggi = hoy.',
              explanation: 'En Italia en agosto hace un calor… comparable con nuestro verano, nada más.'
            },
            {
              id: 'u5-l4-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Llueve desde esta mañana"',
              tokens: ['Piove', 'da', 'stamattina', 'nevica', 'grazie'],
              answer: 'Piove da stamattina',
              hint: 'Piove = llueve; da = desde.',
              explanation: 'Stamattina = esta mañana. "Nevica" es nieva, por si vas a las montañas.'
            },
            {
              id: 'u5-l4-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Il tempo è bello oggi',
              options: ['Il tempo è brutto oggi', 'Fa freddo oggi', 'Piove oggi', 'Il tempo è bello oggi'],
              answer: 3,
              hint: 'Tempo es tiempo en sentido de clima.',
              explanation: 'Il tempo è bello = hace lindo tiempo. "Brutto" es lo contrario: feo.'
            },
            {
              id: 'u5-l4-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['fa caldo', 'hace calor'],
                ['fa freddo', 'hace frío'],
                ['piove', 'llueve'],
                ['nevica', 'nieva'],
                ['ventoso', 'ventoso']
              ],
              hint: 'También podés decir "che tempo fa?" para preguntar por el clima.'
            },
            {
              id: 'u5-l4-e6',
              type: 'choice',
              prompt: '¿Cómo preguntás por el clima?',
              options: ['Che ore sono?', 'Che tempo fa?', 'Come stai?', 'Quanto costa?'],
              answer: 1,
              hint: 'Literalmente: ¿qué tiempo hace?',
              explanation: 'Che tempo fa? es la forma natural. "Com’è il tempo?" también se dice.'
            }
          ]
        }
      ]
    },
    {
      id: 'u6',
      title: 'Futuro y opiniones',
      subtitle: 'Lo que viene',
      icon: '🚀',
      lessons: [
        {
          id: 'u6-l1',
          title: 'Futuro semplice',
          subtitle: 'Mañana será',
          icon: '🔮',
          exercises: [
            {
              id: 'u6-l1-e1',
              type: 'choice',
              prompt: '"Domani andrò a Milano" significa...',
              options: ['Ayer fui a Milán', 'Voy a Milán siempre', 'Mañana iré a Milán', 'Mañana voy a Milán'],
              answer: 2,
              hint: 'Andrò = iré; domani = mañana.',
              explanation: 'El futuro simple suena así: andrò, sarò, avrò. Más formal que "vado domani".'
            },
            {
              id: 'u6-l1-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Mañana comeré una pizza"',
              answer: 'Domani mangerò una pizza',
              alternatives: ['Domani mangerò una pizza.'],
              hint: 'Mangiare → mangerò.',
              explanation: 'Se saca la terminación -are y se agrega -ò: mangerò = comeré.'
            },
            {
              id: 'u6-l1-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Mañana estaré en casa"',
              tokens: ['Domani', 'sarò', 'a', 'casa', 'sono', 'grazie'],
              answer: 'Domani sarò a casa',
              hint: 'Essere en futuro: sarò.',
              explanation: 'Io sarò, tu sarai, lui/lei sarà. Para "tendré": avrò.'
            },
            {
              id: 'u6-l1-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Domani avrò tempo',
              options: ['Domani ho tempo', 'Ieri ho avuto tempo', 'Domani sarò tempo', 'Domani avrò tempo'],
              answer: 3,
              hint: 'Avere en futuro: avrò.',
              explanation: 'Domani avrò tempo = mañana tendré tiempo. Ojalá, ¿viste?'
            },
            {
              id: 'u6-l1-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['andrò', 'iré'],
                ['sarò', 'seré / estaré'],
                ['avrò', 'tendré'],
                ['mangerò', 'comeré'],
                ['parlerò', 'hablaré']
              ],
              hint: 'Las terminaciones del futuro simple son -ò, -ai, -à, -emo, -ete, -anno.'
            },
            {
              id: 'u6-l1-e6',
              type: 'choice',
              prompt: '¿Cómo se dice "la semana próxima"?',
              options: ['La settimana scorsa', 'La settimana passata', 'La settimana prossima', 'Ogni settimana'],
              answer: 2,
              hint: 'Prossima es la contraria de pasada.',
              explanation: 'La settimana prossima = la semana que viene. Scorsa o passata = la semana pasada.'
            }
          ]
        },
        {
          id: 'u6-l2',
          title: 'Condicional (vorrei)',
          subtitle: 'Pedir con clase',
          icon: '🙏',
          exercises: [
            {
              id: 'u6-l2-e1',
              type: 'choice',
              prompt: '"Vorrei" es como decir en argentino...',
              options: ['Quiero ya', 'Quise', 'Tendré', 'Quería / me gustaría'],
              answer: 3,
              hint: 'Es el condicional de volere.',
              explanation: 'Vorrei suena más suave que voglio: como un "quería un café..." bien porteño.'
            },
            {
              id: 'u6-l2-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Querría un café"',
              answer: 'Vorrei un caffè',
              alternatives: ['Vorrei un caffè.'],
              hint: 'Vorrei + sustantivo.',
              explanation: 'Es lo que más vas a decir en un bar italiano, después de "buongiorno".'
            },
            {
              id: 'u6-l2-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Querría una mesa para dos"',
              tokens: ['Vorrei', 'un', 'tavolo', 'per', 'due', 'grazie'],
              answer: 'Vorrei un tavolo per due',
              hint: 'Tavolo = mesa; per due = para dos.',
              explanation: 'Si querés decir "para tres": "per tre". Fácil, ¿viste?'
            },
            {
              id: 'u6-l2-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Vorrei prenotare un tavolo',
              options: ['Voglio prenotare un tavolo', 'Vorrei prenotare un tavolo', 'Vorrei pagare il conto', 'Posso prenotare un tavolo'],
              answer: 1,
              hint: 'Prenotare = reservar.',
              explanation: 'Vorrei prenotare = querría reservar. Ideal para llamar a un restaurant.'
            },
            {
              id: 'u6-l2-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['vorrei', 'quería / me gustaría'],
                ['potrei', 'podría'],
                ['dovrei', 'debería'],
                ['sarei', 'sería / estaría']
              ],
              hint: 'El condicional termina en -ei, -esti, -ebbe...'
            },
            {
              id: 'u6-l2-e6',
              type: 'choice',
              prompt: '¿Cómo pedís permiso en italiano?',
              options: ['Voglio...?', 'Devo...?', 'Posso...?', 'Sono...?'],
              answer: 2,
              hint: 'Es el presente de potere.',
              explanation: 'Posso = puedo. "Posso provare?" = ¿puedo probármelo? En argentino: "¿puedo probarlo?"'
            }
          ]
        },
        {
          id: 'u6-l3',
          title: 'Opiniones y modales',
          subtitle: 'Según yo',
          icon: '💬',
          exercises: [
            {
              id: 'u6-l3-e1',
              type: 'choice',
              prompt: '"Secondo me" significa...',
              options: ['Según vos', 'En mi casa', 'De repente', 'Según yo / para mí'],
              answer: 3,
              hint: 'Es la forma común de dar una opinión.',
              explanation: 'Secondo me = para mí, en mi opinión. "A mio parere" es un poco más formal.'
            },
            {
              id: 'u6-l3-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Para mí es bueno"',
              answer: 'Secondo me è buono',
              alternatives: ['Secondo me e buono'],
              hint: 'Secondo me + è + adjetivo.',
              explanation: 'Buono concuerda: buono, buona, buoni, buone. Como "bueno" en español.'
            },
            {
              id: 'u6-l3-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Para mí es excelente"',
              tokens: ['Secondo', 'me', 'è', 'ottimo', 'grazie', 'male'],
              answer: 'Secondo me è ottimo',
              hint: 'Ottimo es más fuerte que buono.',
              explanation: 'Ottimo = óptimo, excelente. Si querés sonar entusiasta, esta es la palabra.'
            },
            {
              id: 'u6-l3-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'A mio parere è una buona idea',
              options: ['Secondo me è una cattiva idea', 'A mio parere è una cattiva idea', 'A tuo parere è una buona idea', 'A mio parere è una buona idea'],
              answer: 3,
              hint: 'Parere es parecer, opinión.',
              explanation: 'A mio parere = a mi parecer. "Secondo me" es la versión más usada en la calle.'
            },
            {
              id: 'u6-l3-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['secondo me', 'para mí'],
                ['a mio parere', 'a mi parecer'],
                ['credo che', 'creo que'],
                ['penso che', 'pienso que'],
                ['infine', 'finalmente']
              ],
              hint: 'Con "credo che" y "penso che" se usa subjuntivo, pero eso lo vemos en otro momento.'
            },
            {
              id: 'u6-l3-e6',
              type: 'choice',
              prompt: 'Te dicen "Grazie". ¿Qué respondés?',
              options: ['Per favore', 'Scusa', 'Prego', 'Arrivederci'],
              answer: 2,
              hint: 'También se usa para invitar a pasar.',
              explanation: 'Prego = de nada. Si te dicen "grazie", respondé "prego" y ya quedás bien.'
            }
          ]
        },
        {
          id: 'u6-l4',
          title: 'Poné todo junto',
          subtitle: 'Tu primer mini diálogo',
          icon: '🎯',
          exercises: [
            {
              id: 'u6-l4-e1',
              type: 'choice',
              prompt: 'Elegí la forma natural de pedir un café:',
              options: ['Voglio un caffè, por favor', 'Sono un caffè, per favore', 'Vorrei un caffè, per favore', 'Andrò un caffè, per favore'],
              answer: 2,
              hint: 'Vorrei + per favore: la combinación ganadora.',
              explanation: 'En un bar italiano: "Buongiorno, vorrei un caffè, per favore". Ahí no te falla nadie.'
            },
            {
              id: 'u6-l4-e2',
              type: 'write',
              prompt: 'Escribí en italiano: "Mañana iré al mercado"',
              answer: 'Domani andrò al mercato',
              alternatives: ['Domani andrò al mercato.'],
              hint: 'Andrò = iré; al = a + il.',
              explanation: 'Al mercato = a + il mercato. Si la palabra es femenina, se escribe "alla": alla piazza.'
            },
            {
              id: 'u6-l4-e3',
              type: 'bank',
              prompt: 'Armá la frase: "Ayer comí la pasta"',
              tokens: ['Ieri', 'ho', 'mangiato', 'la', 'pasta', 'grazie'],
              answer: 'Ieri ho mangiato la pasta',
              hint: 'Ayer + comí + la pasta.',
              explanation: 'Una frase completa con pasado: ieri + ho mangiato + la pasta. Ya estás contando tu día.'
            },
            {
              id: 'u6-l4-e4',
              type: 'listen',
              prompt: 'Escuchá y elegí lo que oíste',
              audioText: 'Secondo me fa freddo oggi',
              options: ['Secondo me fa caldo oggi', 'Ieri ho comprato la pasta', 'Vorrei un caffè, per favore', 'Secondo me fa freddo oggi'],
              answer: 3,
              hint: 'Junta opinión y clima.',
              explanation: 'Secondo me fa freddo oggi = para mí hace frío hoy. Ya podés opinar como un local.'
            },
            {
              id: 'u6-l4-e5',
              type: 'match',
              prompt: 'Emparejá italiano y español',
              pairs: [
                ['ciao', 'hola / chau'],
                ['grazie', 'gracias'],
                ['prego', 'de nada'],
                ['per favore', 'por favor'],
                ['arrivederci', 'hasta luego']
              ],
              hint: 'Las cinco palabras que más vas a usar cuando viajes.'
            },
            {
              id: 'u6-l4-e6',
              type: 'choice',
              prompt: '¿Cómo te despedís de un amigo?',
              options: ['Arrivederci, signore', 'Buongiorno, a domani', 'Ciao, a domani!', 'Prego, a domani'],
              answer: 2,
              hint: 'Ciao y hasta mañana.',
              explanation: 'Ciao para amigos; arrivederci para desconocidos o en el laburo. "A domani" = hasta mañana.'
            }
          ]
        }
      ]
    }
  ]
};

export const TIPS = [
  'Un minuto por día también cuenta. ¡Vamo!',
  'Hoy aprendé una palabra nueva y usala tres veces.',
  'Errar es parte del camino, no una boludez que te frena.',
  '¿Viste? Ya sabés más que ayer, aunque no lo parezca.',
  'En Italia pedí con "per favore": la cortesía también se aprende.',
  'No busques la perfección, buscá la costumbre.',
  'Cinco minutos de italiano hoy valen más que una hora de mañana.',
  '¡Dai! Que vos podés, un espresso a la vez.'
];

export const LEVEL_NAMES = ['Principiante', 'Aprendiz', 'Intermedio', 'Avanzado', 'Maestro'];

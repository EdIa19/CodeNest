// --- Catálogo de Lecciones ---
// Versión 3.0 CORREGIDA ✅

const lessonModules = {
  "html": {
    title: "HTML Básico",
    dependsOn: null,
    lessons: [
      {
        id: 1,
        language: "html",
        title: "Nivel 1: Tu Primer Título",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>Las etiquetas HTML son como "bloques de construcción" que le dicen al navegador <strong>qué</strong> mostrar.</p>
          <p>Casi siempre vienen en pares: una etiqueta de apertura (<code>&lt;tag&gt;</code>) y una de cierre (<code>&lt;/tag&gt;</code>).</p>
          <h4>Sintaxis y Ejemplo 🧐</h4>
          <p>La etiqueta <code>&lt;h1&gt;</code> se usa para el título <strong>más importante</strong> de la página. Así se ve:</p>
          <pre><code>&lt;h1&gt;Este es un título&lt;/h1&gt;</code></pre>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Escribe un título que diga "Hola Mundo" dentro de una etiqueta <code>&lt;h1&gt;</code>.</p>
        `,
        startCode: ``,
        validation: {
          type: "querySelector",
          selector: "h1",
          content: "Hola Mundo"
        },
        aiMentor: {
          success: `<p>¡Perfecto! Usaste <code>&lt;h1&gt;</code> y <code>&lt;/h1&gt;</code> de maravilla.</p>`,
          errorHint: `Recuerda, la estructura es <code>&lt;h1&gt;</code>Texto<code>&lt;/h1&gt;</code>.`
        }
      },
      {
        id: 2,
        language: "html",
        title: "Nivel 2: Los Párrafos",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>Así como <code>&lt;h1&gt;</code> es para títulos, <code>&lt;p&gt;</code> es para texto normal.</p>
          <pre><code>&lt;p&gt;Puedes escribir lo que sea aquí.&lt;/p&gt;</code></pre>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Escribe "Este es mi primer sitio web" dentro de una etiqueta <code>&lt;p&gt;</code>.</p>
        `,
        startCode: ``,
        validation: {
          type: "querySelector",
          selector: "p",
          content: "Este es mi primer sitio web"
        },
        aiMentor: {
          success: `<p>¡Excelente! Usaste la etiqueta <code>&lt;p&gt;</code> correctamente.</p>`,
          errorHint: `Asegúrate de usar <code>&lt;p&gt;</code>...<code>&lt;/p&gt;</code>.`
        }
      },
      {
        id: 3,
        language: "html",
        title: "Nivel 3: Los Atributos",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>Los "atributos" son información adicional dentro de la etiqueta de apertura.</p>
          <p>Ejemplo: <code>class</code> para etiquetar elementos.</p>
          <pre><code>&lt;p class="destacado"&gt;Texto.&lt;/p&gt;</code></pre>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Crea un párrafo con un atributo <code>class</code> con valor "importante".</p>
        `,
        startCode: `<p>Soy un párrafo.</p>`,
        validation: {
          type: "hasAttribute",
          selector: "p",
          attribute: "class",
          value: "importante"
        },
        aiMentor: {
          success: { type: "dynamic", topic: "html-attributes" },
          errorHint: `Revisa la sintaxis: <code>class="importante"</code> dentro de la etiqueta de apertura.`
        }
      },
      {
        id: 4,
        language: "html",
        title: "Nivel 4: Las Imágenes",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>Usamos <code>&lt;img&gt;</code> con el atributo <code>src</code>.</p>
          <pre><code>&lt;img src="logo.png"&gt;</code></pre>
          <hr>
          <h4>Tu Tarea 👇</h4>
          <p>Agrega una imagen con <code>src="logo.png"</code>.</p>
        `,
        startCode: ``,
        validation: {
          type: "hasAttribute",
          selector: "img",
          attribute: "src",
          value: "logo.png"
        },
        aiMentor: {
          success: `<p>¡Perfecto! Usaste <code>src</code> correctamente.</p>`,
          errorHint: `Asegúrate de tener <code>&lt;img src="logo.png"&gt;</code>.`
        }
      },
      {
        id: 5,
        language: "html",
        title: "Nivel 5: Los Enlaces",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>La etiqueta <code>&lt;a&gt;</code> crea enlaces con el atributo <code>href</code>.</p>
          <pre><code>&lt;a href="https://google.com"&gt;Ir a Google&lt;/a&gt;</code></pre>
          <hr>
          <p>Crea un enlace a "codezone.com" con el texto "Mi sitio web".</p>
        `,
        startCode: ``,
        validation: {
          type: "querySelector",
          selector: "a",
          content: "Mi sitio web"
        },
        aiMentor: {
          success: `<p>¡Genial! Creaste un enlace correcto.</p>`,
          errorHint: `Tu <code>&lt;a&gt;</code> debe tener el texto "Mi sitio web".`
        }
      },
      {
        id: 6,
        language: "html",
        title: "Nivel 6: Las Listas",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>Usa <code>&lt;ul&gt;</code> y <code>&lt;li&gt;</code> para listas.</p>
          <hr>
          <p>Crea una lista con un solo ítem "Manzana".</p>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "ul > li",
          content: "Manzana"
        },
        aiMentor: {
          success: `<p>¡Excelente! Entendiste la estructura de listas.</p>`,
          errorHint: `Usa <code>&lt;ul&gt;&lt;li&gt;Manzana&lt;/li&gt;&lt;/ul&gt;</code>.`
        }
      },
      {
        id: 7,
        language: "html",
        title: "Nivel 7: Atributo Alt",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>El atributo <code>alt</code> describe la imagen para accesibilidad.</p>
          <hr>
          <p>Agrega una imagen con <code>src="gato.jpg"</code> y <code>alt="Un gato sentado"</code>.</p>
        `,
        startCode: ``,
        validation: {
          type: "hasAttribute",
          selector: "img[src='gato.jpg']",
          attribute: "alt",
          value: "Un gato sentado"
        },
        aiMentor: {
          success: `<p>¡Perfecto! El atributo <code>alt</code> es esencial.</p>`,
          errorHint: `Asegúrate de incluir ambos atributos: <code>src</code> y <code>alt</code>.`
        }
      },
      {
        id: 8,
        language: "html",
        title: "Nivel 8: Listas Ordenadas",
        instructions: `
          <h4>Concepto 💡</h4>
          <p><code>&lt;ol&gt;</code> crea listas numeradas.</p>
          <hr>
          <p>Crea una lista ordenada con "Oro" y "Plata".</p>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "ol > li:nth-child(2)",
          content: "Plata"
        },
        aiMentor: {
          success: `<p>¡Exacto! <code>&lt;ol&gt;</code> para listas numeradas.</p>`,
          errorHint: `Asegúrate de tener dos <code>&lt;li&gt;</code>: "Oro" y "Plata".`
        }
      },
      {
        id: 9,
        language: "html",
        title: "Nivel 9: Contenedores (Div)",
        instructions: `
          <h4>Concepto 💡</h4>
          <p><code>&lt;div&gt;</code> agrupa elementos en bloque.</p>
          <hr>
          <p>Crea un <code>&lt;div&gt;</code> con un <code>&lt;h2&gt;</code> "Noticia" y un <code>&lt;p&gt;</code> "¡Nuevo nivel!".</p>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "div > p",
          content: "¡Nuevo nivel!"
        },
        aiMentor: {
          success: `<p>¡Perfecto! Aprendiste a agrupar contenido.</p>`,
          errorHint: `Asegúrate de que ambos estén dentro del <code>&lt;div&gt;</code>.`
        }
      },
      {
        id: 10,
        language: "html",
        title: "Nivel 10: Texto en Línea (Span)",
        instructions: `
          <h4>Concepto 💡</h4>
          <p><code>&lt;span&gt;</code> agrupa texto en línea.</p>
          <hr>
          <p>Escribe un párrafo con "El ganador es" y un <code>&lt;span&gt;</code> con "¡Tú!".</p>
        `,
        startCode: ``,
        validation: {
          type: "nestedSelector",
          selector: "p > span",
          content: "¡Tú!"
        },
        aiMentor: {
          success: `<p>¡Excelente! Completaste las bases de HTML.</p>`,
          errorHint: `Asegúrate de tener un <code>&lt;span&gt;</code> dentro del <code>&lt;p&gt;</code>.`
        }
      }
    ]
  },

  "css": {
    title: "CSS Básico",
    dependsOn: "html",
    lessons: [
      {
        id: 11,
        language: "css",
        title: "Nivel 11: Tu Primer CSS",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>Usamos <code>&lt;style&gt;</code> para aplicar estilos.</p>
          <hr>
          <p>Haz que el <code>&lt;h1&gt;</code> sea rojo.</p>
        `,
        startCode: `<h1>Hola CSS</h1>`,
        validation: {
          type: "hasCssProperty",
          selector: "h1",
          property: "color",
          value: "rgb(255, 0, 0)"
        },
        aiMentor: {
          success: `<p>¡SÍ! Ese es tu primer estilo CSS.</p>`,
          errorHint: `Usa <code>&lt;style&gt; h1 { color: red; } &lt;/style&gt;</code>.`
        }
      },
      {
        id: 12,
        language: "css",
        title: "Nivel 12: El Poder de las Clases",
        instructions: `
          <h4>Concepto 💡</h4>
          <p>Usamos <code>.</code> para apuntar a clases CSS.</p>
          <hr>
          <p>Haz que la clase "importante" tenga fondo amarillo.</p>
        `,
        startCode: `<p class="importante">Este texto es importante.</p>`,
        validation: {
          type: "hasCssProperty",
          selector: ".importante",
          property: "background-color",
          value: "rgb(255, 255, 0)"
        },
        aiMentor: {
          success: `<p>¡PERFECTO! Conectaste HTML y CSS.</p>`,
          errorHint: `Asegúrate de escribir <code>.importante { background-color: yellow; }</code>.`
        }
       
      }
       , // <-- No olvides esta coma después de la Lección 12
            {
                id: 13,
                language: "css",
                title: "Nivel 13: Selectores por ID",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Ya sabes seleccionar por etiqueta (<code>h1</code>) y por clase (<code>.importante</code>). Ahora, ¡por <strong>ID</strong>!</p>
                    <p>Un <code>id</code> es un identificador <strong>único</strong> para un solo elemento en toda la página. En CSS, lo seleccionamos con una almohadilla (<code>#</code>).</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <p>Si tienes un elemento HTML único:</p>
                    <pre><code>&lt;p id="titulo-principal"&gt;Mi Título&lt;/p&gt;</code></pre>
                    <p>Puedes darle estilo así en CSS:</p>
                    <pre><code>&lt;style&gt;
  #titulo-principal {
    font-size: 24px; /* Tamaño de letra más grande */
  }
&lt;/style&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Crea un <code>&lt;p&gt;</code> con el <code>id="aviso"</code>. Luego, usa CSS para darle un color de fondo (<code>background-color</code>) <strong>naranja</strong> (<code>orange</code>).</p>
                `,
                startCode: `<p id="aviso">¡Atención!</p>
`,
                validation: {
                    type: "hasCssProperty",
                    selector: "#aviso", // ¡Seleccionamos por ID!
                    property: "background-color",
                    value: "rgb(255, 165, 0)" // "orange" en RGB
                },
                aiMentor: {
                    success: `<p>¡Exacto! Usas <code>#</code> para IDs, <code>.</code> para clases y el nombre de la etiqueta para todas las etiquetas de ese tipo.</p>
                              <p>Recuerda: ¡Solo puede haber <strong>un</strong> elemento con el mismo ID en toda la página!</p>`,
                    errorHint: `Asegúrate de tener un elemento con <code>id="aviso"</code> y que en tu <code>&lt;style&gt;</code> tengas <code>#aviso { background-color: orange; }</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 13
            {
                id: 14,
                language: "css",
                title: "Nivel 14: Modelo de Caja",
                instructions: `<h4>Concepto 💡</h4><p>Piensa en cada elemento como una caja con <code>padding</code>, <code>border</code>, <code>margin</code>...</p><h4>Sintaxis y Ejemplo 🧐</h4><pre><code>.mi-caja { padding: 15px; border: 2px solid black; margin: 20px; }</code></pre><hr><h4>Tu Tarea 👇</h4><p>Dale a <code>.tarjeta</code> un <code>padding</code> de 10px y un <code>border</code> de 1px solid gray.</p>`,
                startCode: `<div class="tarjeta">Soy una tarjeta.</div>`,
                validation: [ // <-- ¡ARRAY DE REGLAS!
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-top", value: "10px", errorHint: `Revisa el padding.` }, // Revisa padding top
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-right", value: "10px", errorHint: `Revisa el padding.` }, // Revisa padding right etc.
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-bottom", value: "10px", errorHint: `Revisa el padding.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "padding-left", value: "10px", errorHint: `Revisa el padding.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "border-top-width", value: "1px", errorHint: `El grosor del borde debe ser 1px.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "border-top-style", value: "solid", errorHint: `El estilo del borde debe ser solid.` },
                    { type: "hasCssProperty", selector: ".tarjeta", property: "border-top-color", value: "rgb(128,128,128)", errorHint: `El color del borde debe ser gray.` }
                ],
                aiMentor: {
                    success: `<p>¡Excelente! Controlaste padding y border.</p>`,
                    errorHint: `Asegúrate de tener <code>padding: 10px;</code> Y <code>border: 1px solid gray;</code> en <code>.tarjeta</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 14
            {
                id: 15,
                language: "css",
                title: "Nivel 15: Dando Color",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>¡El color es fundamental! Hay dos propiedades básicas:</p>
                    <ul>
                        <li><code>color</code>: Cambia el color del <strong>texto</strong>.</li>
                        <li><code>background-color</code>: Cambia el color del <strong>fondo</strong>.</li>
                    </ul>
                    <p>Puedes usar nombres de colores (<code>red</code>, <code>blue</code>), códigos HEX (<code>#FF0000</code>) o RGB (<code>rgb(255, 0, 0)</code>).</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;style&gt;
  .destacado {
    color: white;         /* Texto blanco */
    background-color: #008000; /* Fondo verde (HEX) */
  }
&lt;/style&gt;

&lt;p class="destacado"&gt;Texto sobre fondo verde&lt;/p&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Crea un <code>&lt;h2&gt;</code> con el texto "¡Hola Color!". Luego, usa CSS para darle:</p>
                    <ul>
                        <li>Un <code>color</code> de texto <strong>blanco</strong> (<code>white</code>).</li>
                        <li>Un <code>background-color</code> de <strong>azul</strong> (<code>blue</code>).</li>
                    </ul>
                `,
                startCode: `<h2>¡Hola Color!</h2>
`,
                validation: [ // Array porque validamos dos propiedades
                    {
                        type: "hasCssProperty",
                        selector: "h2",
                        property: "color",
                        value: "rgb(255, 255, 255)", // "white" en RGB
                        errorHint: `El color del texto (<code>color</code>) debe ser 'white'.`
                    },
                    {
                        type: "hasCssProperty",
                        selector: "h2",
                        property: "background-color",
                        value: "rgb(0, 0, 255)", // "blue" en RGB
                        errorHint: `El color de fondo (<code>background-color</code>) debe ser 'blue'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Muy bien! Has dominado <code>color</code> y <code>background-color</code>.</p>
                              <p>Experimenta con diferentes valores: nombres, HEX (<code>#1a2b3c</code>) o RGB (<code>rgb(10, 20, 30)</code>).</p>`,
                    errorHint: `Revisa que tu selector <code>h2</code> tenga las propiedades <code>color: white;</code> y <code>background-color: blue;</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 15
            {
                id: 16,
                language: "css",
                title: "Nivel 16: Texto y Fuentes",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Puedes controlar cómo se ve el texto con varias propiedades:</p>
                    <ul>
                        <li><code>font-size</code>: Tamaño del texto (ej. <code>16px</code>, <code>1.5em</code>).</li>
                        <li><code>font-weight</code>: Grosor del texto (<code>normal</code>, <code>bold</code> para negrita).</li>
                        <li><code>text-align</code>: Alineación horizontal (<code>left</code>, <code>center</code>, <code>right</code>).</li>
                    </ul>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;style&gt;
  .importante {
    font-size: 20px;
    font-weight: bold;
    text-align: center;
  }
&lt;/style&gt;

&lt;p class="importante"&gt;Texto centrado y en negrita&lt;/p&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Crea un <code>&lt;p&gt;</code> con el texto "Centrado". Usa CSS para:</p>
                    <ul>
                        <li>Centrar el texto (<code>text-align</code>).</li>
                        <li>Ponerlo en negrita (<code>font-weight</code>).</li>
                    </ul>
                `,
                startCode: `<p>Centrado</p>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: "p",
                        property: "text-align",
                        value: "center",
                        errorHint: `La propiedad <code>text-align</code> debe ser 'center'.`
                    },
                    {
                        type: "hasCssProperty",
                        selector: "p",
                        property: "font-weight",
                        // "bold" suele ser reportado como 700 por el navegador
                        value: "700",
                        errorHint: `La propiedad <code>font-weight</code> debe ser 'bold'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Muy bien! Has controlado el estilo básico del texto.</p>
                              <p>Hay muchas más propiedades como <code>font-family</code> (tipo de letra), <code>line-height</code> (espacio entre líneas), etc.</p>`,
                    errorHint: `Revisa que tu selector <code>p</code> tenga <code>text-align: center;</code> y <code>font-weight: bold;</code>.`
                }
            },
            {
                id: 17,
                language: "css",
                title: "Nivel 17: Padding/Margin Específico",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>En el "Modelo de Caja", aprendiste <code>padding</code> y <code>margin</code>. ¡Puedes controlar cada lado por separado!</p>
                    <p>Usa <code>padding-top</code>, <code>padding-right</code>, <code>padding-bottom</code>, <code>padding-left</code> (y lo mismo para <code>margin-</code>).</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;style&gt;
  .boton {
    padding-top: 10px;
    padding-bottom: 10px;
    padding-left: 20px;
    padding-right: 20px;
    margin-left: 50px; /* Separado 50px de la izquierda */
  }
&lt;/style&gt;

&lt;button class="boton"&gt;Click Me&lt;/button&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Crea un <code>&lt;div&gt;</code> con la clase "alerta". Dale:</p>
                    <ul>
                        <li>Un <code>padding-left</code> de <strong>25px</strong>.</li>
                        <li>Un <code>margin-top</code> de <strong>30px</strong>.</li>
                    </ul>
                `,
                startCode: `<div class="alerta">¡Cuidado!</div>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: ".alerta",
                        property: "padding-left",
                        value: "25px",
                        errorHint: `El <code>padding-left</code> debe ser '25px'.`
                    },
                    {
                        type: "hasCssProperty",
                        selector: ".alerta",
                        property: "margin-top",
                        value: "30px",
                        errorHint: `El <code>margin-top</code> debe ser '30px'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Perfecto! Ahora tienes control total sobre los espacios alrededor y dentro de tus elementos.</p>
                              <p>También existen atajos como <code>padding: 10px 20px;</code> (arriba/abajo 10px, izq/der 20px).</p>`,
                    errorHint: `Revisa que tu selector <code>.alerta</code> tenga <code>padding-left: 25px;</code> y <code>margin-top: 30px;</code>.`
                }
            },
            {
                id: 18,
                language: "css",
                title: "Nivel 18: Selectores Múltiples",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>¿Quieres aplicar el mismo estilo a varios elementos diferentes (ej. todos los títulos)? ¡Puedes agrupar selectores separándolos por comas!</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;style&gt;
  /* Aplica a h1 Y a h2 */
  h1, h2 {
    color: purple;
  }
  /* Aplica a párrafos Y a elementos con clase .importante */
  p, .importante {
    font-style: italic; /* Cursiva */
  }
&lt;/style&gt;

&lt;h1&gt;Título 1&lt;/h1&gt;
&lt;h2&gt;Título 2&lt;/h2&gt;
&lt;p&gt;Texto normal&lt;/p&gt;
&lt;div class="importante"&gt;Texto importante&lt;/div&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Crea un <code>&lt;h1&gt;</code> y un <code>&lt;p&gt;</code>. Usa CSS para que <strong>ambos</strong> tengan el texto alineado a la <strong>derecha</strong> (<code>text-align: right;</code>) usando un solo bloque de estilo.</p>
                `,
                startCode: `<h1>Título</h1>
<p>Párrafo</p>
`,
                validation: [
                     {
                        type: "hasCssProperty",
                        selector: "h1", // Revisa el H1
                        property: "text-align",
                        value: "right",
                        errorHint: `El <code>h1</code> no está alineado a la derecha.`
                    },
                     {
                        type: "hasCssProperty",
                        selector: "p", // Revisa el P
                        property: "text-align",
                        value: "right",
                        errorHint: `El <code>p</code> no está alineado a la derecha.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Correcto! Agrupar selectores con comas (<code>selector1, selector2</code>) te ahorra escribir código repetido.</p>`,
                    errorHint: `Asegúrate de tener <code>h1, p { text-align: right; }</code> en tu <code>&lt;style&gt;</code>.`
                }
            },
            {
                id: 19,
                language: "css",
                title: "Nivel 19: Selectores Descendientes",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>¿Quieres aplicar estilo solo a los párrafos que están *dentro* de un <code>&lt;div&gt;</code> específico? Usa el selector descendiente (un espacio).</p>
                    <p><code>div p</code> significa: "Selecciona cualquier <code>&lt;p&gt;</code> que esté *dentro* de cualquier <code>&lt;div&gt;</code>".</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;style&gt;
  /* Solo los P dentro de DIVS con clase .articulo */
  .articulo p {
    color: gray;
  }
&lt;/style&gt;

&lt;div class="articulo"&gt;
  &lt;p&gt;Este párrafo será gris.&lt;/p&gt;
&lt;/div&gt;
&lt;p&gt;Este párrafo NO será gris.&lt;/p&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Crea un <code>&lt;div&gt;</code> con la clase "noticia". Dentro, pon un <code>&lt;p&gt;</code>. Usa CSS para que <strong>solo el párrafo dentro de la noticia</strong> tenga el <code>font-weight</code> en <code>bold</code> (negrita).</p>
                `,
                startCode: `<div class="noticia">
  <p>Texto de la noticia</p>
</div>
<p>Otro texto</p>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: ".noticia p", // ¡Selector descendiente!
                        property: "font-weight",
                        value: "700", // bold
                        errorHint: `El párrafo dentro de <code>.noticia</code> no está en negrita.`
                    }
                    // Podríamos añadir otra regla para verificar que el OTRO <p> NO esté en negrita,
                    // pero nuestro Juez aún no soporta "validaciones negativas".
                ],
                aiMentor: {
                    success: `<p>¡Muy bien! El selector descendiente (<code>ancestro descendiente</code>) es súper útil para aplicar estilos específicos sin afectar otras partes de la página.</p>`,
                    errorHint: `Usa el selector <code>.noticia p</code> en tu <code>&lt;style&gt;</code> para apuntar solo al párrafo interior.`
                }
            },
            {
                id: 20,
                language: "css",
                title: "Nivel 20: Display (Block vs Inline)",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>¿Recuerdas que <code>&lt;div&gt;</code> ocupaba todo el ancho (bloque) y <code>&lt;span&gt;</code> solo su contenido (en línea)? Eso es por la propiedad <code>display</code>.</p>
                    <ul>
                        <li><code>display: block;</code>: Ocupa todo el ancho disponible, empieza en línea nueva (como <code>&lt;div&gt;</code>, <code>&lt;p&gt;</code>, <code>&lt;h1&gt;</code>).</li>
                        <li><code>display: inline;</code>: Ocupa solo el espacio necesario, fluye con el texto (como <code>&lt;span&gt;</code>, <code>&lt;a&gt;</code>, <code>&lt;img&gt;</code>).</li>
                    </ul>
                    <p>¡Puedes cambiar el comportamiento por defecto con CSS!</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;style&gt;
  span {
    display: block; /* Hace que los spans actúen como divs */
    margin-bottom: 10px; /* Ahora sí puedes darles margen */
    background-color: yellow;
  }
&lt;/style&gt;

&lt;span&gt;Hola&lt;/span&gt;&lt;span&gt;Mundo&lt;/span&gt;
&lt;!-- Estos spans aparecerán uno debajo del otro --></code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Crea dos etiquetas <code>&lt;a&gt;</code> (enlaces). Por defecto son <code>inline</code>. Usa CSS para cambiar su <code>display</code> a <code>block</code>.</p>
                `,
                startCode: `<a href="#">Enlace 1</a>
<a href="#">Enlace 2</a>
`,
                validation: [
                    {
                        type: "hasCssProperty",
                        selector: "a", // Apunta a todas las etiquetas <a>
                        property: "display",
                        value: "block",
                        errorHint: `Las etiquetas <code>&lt;a&gt;</code> no tienen 'display: block'.`
                    }
                ],
                aiMentor: {
                    success: `<p>¡Perfecto! Entender <code>display: block</code> vs <code>display: inline</code> es crucial para maquetar páginas.</p>
                              <p>Hay otros valores como <code>inline-block</code> (mezcla de ambos) y los potentes <code>flex</code> y <code>grid</code> que aprenderás más adelante.</p>
                              <p>¡Has completado el módulo de CSS Básico!</p>`,
                    errorHint: `Asegúrate de tener <code>a { display: block; }</code> en tu <code>&lt;style&gt;</code>.`
                }
            }
        ]
    } // Fin del módulo CSS
//////// javaScript básico - pendiente de agregar más lecciones ////////
, // <-- No olvides esta coma!

    "javascript": {
        title: "JavaScript Básico",
        dependsOn: "css", // Depende de CSS
        lessons: [
            // --- ¡NUEVA LECCIÓN 21! ---
            {
                id: 21,
                language: "javascript",
                title: "Nivel 21: Tu Primer Script",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>¡Bienvenido a JavaScript (JS)! JS es el lenguaje que da <strong>vida e interactividad</strong> a tus páginas.</p>
                    <p>Escribimos código JS dentro de la etiqueta <code>&lt;script&gt;</code>, usualmente justo antes de cerrar el <code>&lt;/body&gt;</code> en tu HTML.</p>
                    <p>La función <code>console.log()</code> es tu mejor amiga: imprime mensajes en la consola del navegador (¡presiona F12 para verla!), muy útil para depurar.</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;html&gt;
&lt;body&gt;
  &lt;p&gt;Mira la consola (F12)&lt;/p&gt;

  &lt;script&gt;
    console.log("¡Hola desde JavaScript!");
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Escribe un script que imprima exactamente el mensaje "Code Zone JS" en la consola.</p>
                `,
                // Código inicial incluye HTML básico
                startCode: `<!DOCTYPE html>
<html>
<head><title>Test</title></head>
<body>
  <p>Revisa la consola (F12)</p>

  <script>
    
  </script>

</body>
</html>
`,
                validation: {
                    // ¡Nuevo tipo de validación! (Usar con CUIDADO)
                    type: "runAndCheckConsole",
                    expectedOutput: "Code Zone JS"
                },
                aiMentor: {
                    success: `<p>¡Felicidades! Acabas de ejecutar tu primer código JavaScript.</p>
                              <p><code>console.log()</code> es esencial para ver qué está pasando en tu código.</p>`,
                    errorHint: `Asegúrate de tener <code>console.log("Code Zone JS");</code> dentro de las etiquetas <code>&lt;script&gt;...&lt;/script&gt;</code>.`
                }
            }
            // Aquí irán las lecciones 22, 23...
            , // <-- No olvides esta coma después de la Lección 21
            {
                id: 22,
                language: "javascript",
                title: "Nivel 22: Variables",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Las <strong>variables</strong> son como "cajas" donde guardamos información (datos) para usarla más tarde. ¡Son fundamentales en cualquier lenguaje de programación!</p>
                    <p>En JS moderno, usamos <code>let</code> para variables que pueden cambiar su valor y <code>const</code> para las que no (constantes).</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <p>Declaramos una variable y le asignamos un valor con <code>=</code>.</p>
                    <pre><code>&lt;script&gt;
  let edad = 30; // Un número
  const nombre = "Code Zone"; // Un texto (string)

  console.log(nombre); // Imprime "Code Zone"
  console.log(edad);   // Imprime 30

  edad = 31; // Podemos cambiar 'let'
  console.log(edad);   // Imprime 31

  // nombre = "Otro"; // Esto daría error, ¡'const' no se puede cambiar!
&lt;/script&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Declara una variable llamada <code>mensaje</code> usando <code>let</code>.</p>
                    <p>2. Asígnale el valor de texto "Aprendiendo JS".</p>
                    <p>3. Imprime el valor de la variable <code>mensaje</code> en la consola.</p>
                `,
                startCode: `<!DOCTYPE html>
<html>
<body>
  <p>Revisa la consola (F12)</p>
  <script>
    // Tu código aquí

    
    // Imprime la variable aquí
    
  </script>
</body>
</html>
`,
                validation: {
                    type: "runAndCheckConsole", // Reutilizamos el validador anterior
                    expectedOutput: "Aprendiendo JS"
                },
                aiMentor: {
                    success: `<p>¡Excelente! Has declarado y usado tu primera variable.</p>
                              <p>Recuerda: usa <code>const</code> por defecto, y solo usa <code>let</code> si sabes que el valor necesitará cambiar.</p>`,
                    errorHint: `Asegúrate de tener <code>let mensaje = "Aprendiendo JS";</code> y luego <code>console.log(mensaje);</code>.`
                }
            }, // <-- No olvides esta coma después de la Lección 22
            {
                id: 23,
                language: "javascript",
                title: "Nivel 23: Tipos de Datos",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Las variables guardan diferentes <strong>tipos</strong> de datos. Los básicos son:</p>
                    <ul>
                        <li><strong>Number:</strong> Números (<code>let edad = 30;</code>)</li>
                        <li><strong>String:</strong> Texto (<code>let nombre = "Ana";</code>)</li>
                        <li><strong>Boolean:</strong> Verdadero o Falso (<code>let activo = true;</code>)</li>
                    </ul>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;script&gt;
  let puntaje = 100;       // Number
  let jugador = "Mario";   // String
  let esAdmin = false;   // Boolean

  console.log(typeof puntaje); // Imprime "number"
  console.log(typeof jugador); // Imprime "string"
  console.log(typeof esAdmin); // Imprime "boolean"
&lt;/script&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Declara una variable <code>estaCompletado</code> usando <code>const</code>.</p>
                    <p>2. Asígnale el valor booleano <code>true</code>.</p>
                    <p>3. Imprime el <strong>tipo</strong> de la variable en la consola usando <code>console.log(typeof tuVariable);</code>.</p>
                `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Tu código aquí


  // Imprime el tipo aquí

</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "boolean" // Esperamos que imprima el TIPO
                },
                aiMentor: {
                    success: `<p>¡Correcto! Entender los tipos de datos es crucial.</p><p>JavaScript tiene otros tipos como <code>null</code>, <code>undefined</code>, <code>object</code> y <code>symbol</code> que verás más adelante.</p>`,
                    errorHint: `Asegúrate de tener <code>const estaCompletado = true;</code> y luego <code>console.log(typeof estaCompletado);</code>.`
                }
            },
            {
                id: 24,
                language: "javascript",
                title: "Nivel 24: Operadores Básicos",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Los <strong>operadores</strong> nos permiten realizar operaciones con valores y variables.</p>
                    <ul>
                        <li>Aritméticos: <code>+</code> (suma), <code>-</code> (resta), <code>*</code> (multiplicación), <code>/</code> (división).</li>
                        <li>Comparación: <code>===</code> (igualdad estricta), <code>!==</code> (desigualdad estricta), <code>></code> (mayor que), <code><</code> (menor que).</li>
                    </ul>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;script&gt;
  let a = 10;
  let b = 5;
  let suma = a + b; // suma es 15
  let esMayor = a > b; // esMayor es true

  console.log(suma);
  console.log(esMayor);
  console.log(a === 10); // Imprime true
  console.log(a !== b); // Imprime true
&lt;/script&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Declara dos variables, <code>num1</code> con valor <code>20</code> y <code>num2</code> con valor <code>5</code>.</p>
                    <p>2. Declara una variable <code>resultado</code> y asígnale la <strong>multiplicación</strong> de <code>num1</code> y <code>num2</code>.</p>
                    <p>3. Imprime el valor de <code>resultado</code> en la consola.</p>
                `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Declara num1 y num2
  
  
  // Calcula resultado
  
  
  // Imprime resultado
  
</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    // Como JS convierte a string, esperamos "100"
                    expectedOutput: "100"
                },
                aiMentor: {
                    success: `<p>¡Bien hecho! Los operadores son el corazón de la lógica.</p><p>Es importante usar <code>===</code> para comparar, ya que compara valor Y tipo (<code>5 === "5"</code> es falso).</p>`,
                    errorHint: `Asegúrate de tener <code>let num1 = 20;</code>, <code>let num2 = 5;</code>, <code>let resultado = num1 * num2;</code> y <code>console.log(resultado);</code>.`
                }
            },
            {
                id: 25,
                language: "javascript",
                title: "Nivel 25: Funciones",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Las <strong>funciones</strong> son bloques de código reutilizables que realizan una tarea específica. ¡Son como mini-programas!</p>
                    <p>Primero las <strong>declaramos</strong> (definimos) y luego las <strong>llamamos</strong> (ejecutamos).</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;script&gt;
  // 1. Declaración de la función
  function saludar(nombre) {
    console.log("Hola, " + nombre + "!");
  }

  // 2. Llamada a la función
  saludar("Mundo"); // Imprime "Hola, Mundo!"
  saludar("Code Zone"); // Imprime "Hola, Code Zone!"
&lt;/script&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Declara una función llamada <code>mostrarMensaje</code>.</p>
                    <p>2. Dentro de la función, usa <code>console.log</code> para imprimir "¡Función ejecutada!".</p>
                    <p>3. Llama a la función <code>mostrarMensaje</code>.</p>
                `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Declara la función aquí


  
  // Llama a la función aquí

</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "¡Función ejecutada!"
                },
                aiMentor: {
                    success: `<p>¡Excelente! Las funciones son esenciales para organizar tu código y no repetir tareas.</p><p>También pueden devolver valores usando la palabra clave <code>return</code>.</p>`,
                    errorHint: `Asegúrate de tener <code>function mostrarMensaje() { console.log("¡Función ejecutada!"); }</code> y luego <code>mostrarMensaje();</code>.`
                }
            },
            {
                id: 26,
                language: "javascript",
                title: "Nivel 26: Condicionales (if/else)",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Los <strong>condicionales</strong> permiten que tu código tome decisiones. El más común es <code>if...else</code>.</p>
                    <p>Si la condición dentro del <code>if (...)</code> es <code>true</code>, se ejecuta su bloque. Si no, se ejecuta el bloque del <code>else</code> (si existe).</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;script&gt;
  let edad = 18;

  if (edad >= 18) {
    console.log("Eres mayor de edad.");
  } else {
    console.log("Eres menor de edad.");
  }
  // Imprime "Eres mayor de edad."
&lt;/script&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Declara una variable <code>temperatura</code> con valor <code>25</code>.</p>
                    <p>2. Escribe un <code>if</code> que compruebe si <code>temperatura</code> es mayor que <code>20</code>.</p>
                    <p>3. Si es mayor, imprime "Hace calor" en la consola.</p>
                    <p>4. Si no (<code>else</code>), imprime "Hace frío".</p>
                `,
                startCode: `<!DOCTYPE html><html><body><script>
  let temperatura = 25;

  // Escribe tu if/else aquí


</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "Hace calor"
                },
                aiMentor: {
                    success: `<p>¡Perfecto! Los condicionales <code>if/else</code> son la base de la lógica de programación.</p><p>Puedes anidar más condiciones con <code>else if (...)</code>.</p>`,
                    errorHint: `Asegúrate de tener la estructura <code>if (temperatura > 20) { console.log("Hace calor"); } else { console.log("Hace frío"); }</code>.`
                }
            },
            {
                id: 27,
                language: "javascript",
                title: "Nivel 27: Arrays",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Los <strong>Arrays</strong> (arreglos o listas) son variables especiales que pueden guardar múltiples valores en orden.</p>
                    <p>Se crean con corchetes <code>[]</code> y accedemos a los elementos por su <strong>índice</strong> (posición), ¡que empieza en <strong>0</strong>!</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;script&gt;
  //     Índice:  0        1         2
  const frutas = ["Manzana", "Banana", "Naranja"];

  console.log(frutas[0]); // Imprime "Manzana"
  console.log(frutas[1]); // Imprime "Banana"

  frutas[1] = "Pera"; // Podemos cambiar un elemento
  console.log(frutas[1]); // Imprime "Pera"
&lt;/script&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Crea un array llamado <code>colores</code> con los valores "rojo", "verde", "azul".</p>
                    <p>2. Imprime el <strong>segundo</strong> color ("verde") en la consola.</p>
                `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Crea el array colores


  // Imprime el segundo color

</script></body></html>`,
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "verde"
                },
                aiMentor: {
                    success: `<p>¡Muy bien! Los arrays son súper útiles para guardar colecciones de datos.</p><p>Recuerda: ¡el primer elemento siempre es el índice 0!</p>`,
                    errorHint: `Asegúrate de tener <code>const colores = ["rojo", "verde", "azul"];</code> y luego <code>console.log(colores[1]);</code> (índice 1 para el segundo elemento).`
                }
            },
            {
                id: 28,
                language: "javascript",
                title: "Nivel 28: Bucles (for)",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Los <strong>Bucles</strong> (loops) nos permiten repetir un bloque de código varias veces. El más común es el bucle <code>for</code>.</p>
                    <p>Es ideal para recorrer arrays.</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <p>Un <code>for</code> clásico tiene 3 partes: inicio, condición, incremento.</p>
                    <pre><code>&lt;script&gt;
  const numeros = [10, 20, 30];

  // i empieza en 0; mientras i sea menor que la longitud del array; sumar 1 a i
  for (let i = 0; i < numeros.length; i++) {
    console.log("Elemento:", numeros[i]);
  }
  // Imprime: Elemento: 10, Elemento: 20, Elemento: 30
&lt;/script&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>Usa un bucle <code>for</code> para imprimir los números del <strong>1 al 3</strong> (incluido) en la consola, cada uno en una línea.</p>
                `,
                startCode: `<!DOCTYPE html><html><body><script>
  // Escribe tu bucle for aquí


</script></body></html>`,
                // Para validar esto, necesitamos que el Juez capture MÚLTIPLES console.log.
                // Nuestro validador actual solo captura el primero.
                // Simplificaremos: pedimos que imprima solo el último número (3).
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "3" // Simplificación temporal
                    // TODO: Mejorar el validador para capturar múltiples logs
                },
                aiMentor: {
                    success: `<p>¡Correcto! Los bucles <code>for</code> son esenciales para automatizar tareas repetitivas.</p><p>Existen otros bucles como <code>while</code> y <code>for...of</code> que son útiles en diferentes situaciones.</p>`,
                    errorHint: `Una forma es: <code>for (let i = 1; i <= 3; i++) { console.log(i); }</code>. Asegúrate que la consola muestre al menos el '3'.`
                }
            },
            {
                id: 29,
                language: "javascript",
                title: "Nivel 29: Seleccionar Elementos (DOM)",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>¡Ahora conectamos JS con HTML! El <strong>DOM</strong> (Document Object Model) es la representación de tu HTML en JS. Podemos usar JS para encontrar elementos HTML.</p>
                    <p>El método más común es <code>document.getElementById("tuId")</code>.</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
  &lt;p id="mensaje"&gt;Hola&lt;/p&gt;

  &lt;script&gt;
    // 1. Selecciona el elemento por su ID
    const parrafo = document.getElementById("mensaje");

    // 2. Imprime el elemento en la consola (verás el HTML)
    console.log(parrafo);
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Tienes un <code>&lt;h1&gt;</code> con <code>id="titulo"</code>.</p>
                    <p>2. Usa <code>document.getElementById</code> para seleccionar ese H1 y guárdalo en una variable <code>miTitulo</code>.</p>
                    <p>3. Imprime la variable <code>miTitulo</code> en la consola.</p>
                `,
                startCode: `<!DOCTYPE html><html><body>
  <h1 id="titulo">Título Principal</h1>
  <script>
    // Selecciona el H1


    // Imprime la variable

  </script>
</body></html>`,
                // Validar esto requiere que el Juez pueda inspeccionar el objeto impreso.
                // Simplificamos: pedimos que imprima el ID del elemento seleccionado.
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "titulo" // Esperamos el ID
                },
                aiMentor: {
                    success: `<p>¡Perfecto! <code>getElementById</code> es tu puerta de entrada para manipular el HTML con JS.</p><p>Existen otros métodos como <code>querySelector</code> (¡igual que en CSS!) y <code>getElementsByClassName</code>.</p>`,
                    errorHint: `Asegúrate de tener <code>const miTitulo = document.getElementById("titulo");</code> y luego <code>console.log(miTitulo.id);</code> para imprimir su ID.`
                }
            },
            {
                id: 30,
                language: "javascript",
                title: "Nivel 30: Cambiar Contenido (DOM)",
                instructions: `
                    <h4>Concepto 💡</h4>
                    <p>Una vez que has seleccionado un elemento con JS, ¡puedes cambiarlo! La forma más fácil de cambiar el <strong>texto</strong> de un elemento es usando la propiedad <code>.textContent</code>.</p>

                    <h4>Sintaxis y Ejemplo 🧐</h4>
                    <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
&lt;body&gt;
  &lt;p id="saludo"&gt;Hola&lt;/p&gt;

  &lt;script&gt;
    const parrafo = document.getElementById("saludo");
    // Cambia el texto del párrafo
    parrafo.textContent = "¡Adiós!";
  &lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;
&lt;!-- Verás "¡Adiós!" en la página --></code></pre>

                    <hr>
                    <h4>Tu Tarea 👇</h4>
                    <p>1. Tienes un <code>&lt;p&gt;</code> con <code>id="status"</code> y texto "Cargando...".</p>
                    <p>2. Selecciona ese párrafo usando <code>getElementById</code>.</p>
                    <p>3. Cambia su <code>textContent</code> para que diga "¡Listo!".</p>
                `,
                startCode: `<!DOCTYPE html><html><body>
  <p id="status">Cargando...</p>
  <script>
    // Selecciona el párrafo


    // Cambia su texto

  </script>
</body></html>`,
                // Para validar esto, necesitamos que el Juez revise el HTML *después* de ejecutar el JS.
                // Usaremos un truco: pedimos que imprima el nuevo texto en consola.
                validation: {
                    type: "runAndCheckConsole",
                    expectedOutput: "¡Listo!"
                },
                aiMentor: {
                    success: `<p>¡Felicidades! Acabas de hacer tu página interactiva. Cambiar el contenido con <code>textContent</code> es súper común.</p><p>También existe <code>.innerHTML</code> para cambiar el HTML completo dentro de un elemento (¡úsalo con cuidado!).</p>`,
                    errorHint: `Asegúrate de tener algo como <code>const elStatus = document.getElementById("status"); elStatus.textContent = "¡Listo!"; console.log(elStatus.textContent);</code>.`
                }
            }
        ]
    } // Fin del módulo Javascript

}; // Fin de lessonMo

// --- Crear lista plana de todas las lecciones ---
const allLessonsFlat = Object.values(lessonModules)
  .flatMap(module => module.lessons);
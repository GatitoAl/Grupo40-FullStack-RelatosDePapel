const books = [
  {
    id: 'cien-anos-de-soledad',
    title: 'Cien años de soledad',
    author: 'Gabriel García Márquez',
    price: 19.9,
    year: 1967,
    pages: 496,
    isbn: '978-84-376-0494-7',
    coverTone: 'ochre',
    description: {
      es: 'La historia de la familia Buendía y del pueblo de Macondo, contada entre lo cotidiano y lo extraordinario.',
      en: 'The story of the Buendía family and the town of Macondo, told between the everyday and the extraordinary.',
    },
  },
  {
    id: 'la-sombra-del-viento',
    title: 'La sombra del viento',
    author: 'Carlos Ruiz Zafón',
    price: 18.5,
    year: 2001,
    pages: 576,
    isbn: '978-84-08-16343-5',
    coverTone: 'blue',
    description: {
      es: 'Un joven lector descubre un libro olvidado y queda atrapado en un misterio literario en la Barcelona de posguerra.',
      en: 'A young reader discovers a forgotten book and becomes caught in a literary mystery in postwar Barcelona.',
    },
  },
  {
    id: 'el-nombre-de-la-rosa',
    title: 'El nombre de la rosa',
    author: 'Umberto Eco',
    price: 17.95,
    year: 1980,
    pages: 624,
    isbn: '978-84-663-4645-0',
    coverTone: 'green',
    description: {
      es: 'Una investigación en una abadía medieval donde los libros, las ideas y el poder esconden una cadena de crímenes.',
      en: 'An investigation in a medieval abbey where books, ideas and power conceal a chain of crimes.',
    },
  },
  {
    id: 'orgullo-y-prejuicio',
    title: 'Orgullo y prejuicio',
    author: 'Jane Austen',
    price: 13.5,
    year: 1813,
    pages: 448,
    isbn: '978-84-376-0678-1',
    coverTone: 'rose',
    description: {
      es: 'Elizabeth Bennet y el señor Darcy se enfrentan a sus primeras impresiones en una historia de ingenio, afecto y sociedad.',
      en: 'Elizabeth Bennet and Mr Darcy confront their first impressions in a story of wit, affection and society.',
    },
  },
  {
    id: '1984',
    title: '1984',
    author: 'George Orwell',
    price: 14.25,
    year: 1949,
    pages: 352,
    isbn: '978-84-206-8785-9',
    coverTone: 'red',
    description: {
      es: 'Winston Smith intenta conservar su libertad interior bajo la vigilancia constante de un régimen totalitario.',
      en: 'Winston Smith tries to preserve his inner freedom under the constant surveillance of a totalitarian regime.',
    },
  },
  {
    id: 'el-principito',
    title: 'El principito',
    author: 'Antoine de Saint-Exupéry',
    price: 11.9,
    year: 1943,
    pages: 112,
    isbn: '978-84-261-4291-3',
    coverTone: 'gold',
    description: {
      es: 'Un aviador conoce a un pequeño viajero que observa la amistad, el amor y la responsabilidad con una mirada esencial.',
      en: 'An aviator meets a young traveller who sees friendship, love and responsibility with an essential gaze.',
    },
  },
  {
    id: 'don-quijote',
    title: 'Don Quijote de la Mancha',
    author: 'Miguel de Cervantes',
    price: 22,
    year: 1605,
    pages: 1344,
    isbn: '978-84-376-0494-8',
    coverTone: 'sand',
    description: {
      es: 'Las aventuras de un lector que decide convertirse en caballero andante junto a su fiel compañero Sancho Panza.',
      en: 'The adventures of a reader who decides to become a knight-errant alongside his faithful companion Sancho Panza.',
    },
  },
  {
    id: 'rayuela',
    title: 'Rayuela',
    author: 'Julio Cortázar',
    price: 16.75,
    year: 1963,
    pages: 736,
    isbn: '978-84-204-2831-6',
    coverTone: 'violet',
    description: {
      es: 'Una novela abierta que invita a recorrer de distintas formas la vida de Horacio Oliveira entre París y Buenos Aires.',
      en: 'An open novel that invites different paths through Horacio Oliveira’s life between Paris and Buenos Aires.',
    },
  },
]

export function getBookById(id) {
  return books.find((book) => book.id === id)
}

export default books

export type AnimalId =
  | 'raccoon'
  | 'cat'
  | 'dog'
  | 'fox'
  | 'bunny'
  | 'bear'
  | 'owl'
  | 'frog'
  | 'panda'
  | 'hedgehog'
  | 'squirrel'
  | 'deer'
  | 'mouse'
  | 'turtle'
  | 'wolf'
  | 'duck'

export interface Animal {
  id: AnimalId
  ru: string
  en: string
  ka: string
  src: string
  alt: string
}

export const animals: Animal[] = [
  { id: 'raccoon', ru: 'енот', en: 'raccoon', ka: 'ენოტი', src: '/animals/riki.jpg', alt: 'Енот Рики' },
  { id: 'cat', ru: 'котик', en: 'cat', ka: 'კატა', src: '/animals/cat.jpg', alt: 'Рыжий котик' },
  { id: 'dog', ru: 'пёсик', en: 'dog', ka: 'ძაღლი', src: '/animals/dog.jpg', alt: 'Щенок' },
  { id: 'fox', ru: 'лисёнок', en: 'fox', ka: 'მელა', src: '/animals/fox.jpg', alt: 'Лисёнок' },
  { id: 'bunny', ru: 'зайчик', en: 'rabbit', ka: 'კურდღელი', src: '/animals/bunny.jpg', alt: 'Зайчик' },
  { id: 'bear', ru: 'мишка', en: 'bear', ka: 'დათვი', src: '/animals/bear.jpg', alt: 'Медвежонок' },
  { id: 'owl', ru: 'сова', en: 'owl', ka: 'ბუ', src: '/animals/owl.jpg', alt: 'Сова' },
  { id: 'frog', ru: 'лягушка', en: 'frog', ka: 'ბაყაყი', src: '/animals/frog.jpg', alt: 'Лягушонок' },
  { id: 'panda', ru: 'панда', en: 'panda', ka: 'პანდა', src: '/animals/panda.jpg', alt: 'Панда' },
  { id: 'hedgehog', ru: 'ёжик', en: 'hedgehog', ka: 'ზღარბი', src: '/animals/hedgehog.jpg', alt: 'Ёжик' },
  { id: 'squirrel', ru: 'белка', en: 'squirrel', ka: 'ციყვი', src: '/animals/squirrel.jpg', alt: 'Белка' },
  { id: 'deer', ru: 'оленёнок', en: 'deer', ka: 'ირემი', src: '/animals/deer.jpg', alt: 'Оленёнок' },
  { id: 'mouse', ru: 'мышка', en: 'mouse', ka: 'თაგვი', src: '/animals/mouse.jpg', alt: 'Мышка' },
  { id: 'turtle', ru: 'черепашка', en: 'turtle', ka: 'კუ', src: '/animals/turtle.jpg', alt: 'Черепашка' },
  { id: 'wolf', ru: 'волчонок', en: 'wolf', ka: 'მგელი', src: '/animals/wolf.jpg', alt: 'Волчонок' },
  { id: 'duck', ru: 'утёнок', en: 'duck', ka: 'იხვი', src: '/animals/duck.jpg', alt: 'Утёнок' },
]

export const mascot = animals[0]!

export function animalById(id: string): Animal {
  const found = animals.find(animal => animal.id === id)
  if (!found) {
    throw new Error(`Unknown animal: ${id}`)
  }
  return found
}

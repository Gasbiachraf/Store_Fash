export type Text = { fr: string; en: string }
const T = (fr: string, en: string): Text => ({ fr, en })

export const CATEGORIES = ['dresses', 'tops', 'denim', 'shoes', 'bags', 'accessories'] as const
export type Category = (typeof CATEGORIES)[number]

const SIZES = { clothes: ['S', 'M', 'L', 'XL'], shoes: ['36', '37', '38', '39', '40', '41'], one: [] as string[] }

export interface Product {
  slug: string
  name: Text
  text: Text
  category: Category
  /** Prices in dirhams (MAD). */
  price: number
  oldPrice?: number
  isNew?: boolean
  sizes: string[]
  images: string[]
}

const p = (slug: string, category: Category, price: number, images: string[], name: Text, text: Text, extra: Partial<Product> = {}): Product => ({
  slug,
  category,
  price,
  images,
  name,
  text,
  sizes: category === 'shoes' ? SIZES.shoes : category === 'bags' || category === 'accessories' ? SIZES.one : SIZES.clothes,
  ...extra,
})

export const PRODUCTS: Product[] = [
  p('robe-portefeuille-fleurie', 'dresses', 449, ['banner-02'], T('Robe portefeuille fleurie', 'Floral wrap dress'), T('Robe mi-longue croisée à fleurs, taille marquée et manches trois-quarts volantées.', 'Floral midi wrap dress with a defined waist and ruffled three-quarter sleeves.'), { isNew: true }),
  p('trench-beige', 'tops', 890, ['banner-13'], T('Trench ceinturé beige', 'Belted beige trench coat'), T('Le trench croisé classique : double boutonnage, large col et ceinture à la taille.', 'The classic trench: double-breasted, wide collar and a belt at the waist.'), { isNew: true }),
  p('t-shirt-blanc', 'tops', 149, ['product-detail-01', 'product-detail-02', 'product-detail-03'], T('T-shirt blanc ample', 'Loose white T-shirt'), T('Une coupe droite et souple, à porter rentrée ou non avec un jean.', 'A straight, relaxed cut to wear tucked in or loose over jeans.')),
  p('baskets-montantes-noires', 'shoes', 549, ['item-17', 'banner-07'], T('Baskets montantes noires', 'Black high-top sneakers'), T('Montantes à lacets, semelle et bout blancs. Elles vont avec tout.', 'Lace-up high-tops with a white sole and toe cap. They go with everything.'), { isNew: true }),
  p('sac-a-dos-chine', 'bags', 399, ['item-01', 'banner-10'], T('Sac à dos chiné', 'Marled backpack'), T('Forme rectangulaire, grande ouverture zippée et poche avant discrète.', 'Rectangular shape, wide zipped opening and a discreet front pocket.')),
  p('veste-en-jean', 'tops', 499, ['item-03', 'item-04'], T('Veste en jean courte', 'Cropped denim jacket'), T('Denim clair, coupe courte et manches à retrousser.', 'Light denim, cropped cut and sleeves made to be rolled up.'), { oldPrice: 649 }),
  p('robe-epaules-nues', 'dresses', 329, ['banner-01'], T('Robe courte épaules nues', 'Off-shoulder short dress'), T('Robe évasée à grandes roses, encolure bardot.', 'Flared dress with large roses and an off-shoulder neckline.'), { oldPrice: 429 }),
  p('montre-cuir-camel', 'accessories', 690, ['item-08', 'item-09'], T('Montre bracelet camel', 'Watch with tan strap'), T('Cadran blanc épuré, boîtier argenté et bracelet camel surpiqué.', 'Clean white dial, silver case and a stitched tan strap.')),
  p('jean-skinny', 'denim', 379, ['banner-06'], T('Jean skinny bleu', 'Blue skinny jeans'), T('Taille haute, coupe ajustée et longueur cheville.', 'High waist, slim fit and ankle length.')),
  p('chemise-blanche', 'tops', 279, ['item-16', 'banner-14'], T('Chemise blanche', 'White shirt'), T('Une chemise droite avec poche poitrine, manches à retrousser.', 'A straight shirt with a chest pocket and roll-up sleeves.'), { isNew: true }),
  p('sac-a-dos-sangles', 'bags', 459, ['item-02'], T('Sac à dos noir à sangles', 'Black strap backpack'), T('Grand rabat, deux sangles camel et poche avant.', 'Large flap, two tan straps and a front pocket.')),
  p('short-en-jean', 'denim', 199, ['item-07'], T('Short en jean effiloché', 'Frayed denim shorts'), T('Taille haute, effets déchirés et bas à franges.', 'High waist, ripped details and a frayed hem.'), { oldPrice: 259 }),
  p('robe-imprime-tropical', 'dresses', 359, ['banner-12'], T('Robe imprimé tropical', 'Tropical print dress'), T('Coupe droite, épaules ouvertes et manches volantées.', 'Straight cut, open shoulders and ruffled sleeves.')),
  p('lunettes-aviateur', 'accessories', 229, ['banner-05'], T('Lunettes aviateur', 'Aviator sunglasses'), T('Monture noire fine, double pont et verres foncés.', 'Thin black frame, double bridge and dark lenses.')),
  p('baskets-plateforme', 'shoes', 479, ['item-06'], T('Baskets plateforme blanches', 'White platform sneakers'), T('Toile blanche et semelle épaisse pour gagner quelques centimètres.', 'White canvas and a thick sole for a little extra height.')),
  p('jean-taille-elastique', 'denim', 299, ['item-12', 'item-13'], T('Jean à taille élastique', 'Elastic-waist jeans'), T('Le confort d’un jogging en version denim : cordon, poches et chevilles resserrées.', 'Jogger comfort in denim: drawstring, pockets and cuffed ankles.')),
  p('t-shirt-cactus', 'tops', 169, ['banner-11'], T('T-shirt cactus', 'Cactus T-shirt'), T('T-shirt blanc à manches courtes avec grand motif cactus.', 'White short-sleeved T-shirt with a large cactus print.')),
  p('montre-noire', 'accessories', 790, ['item-05', 'banner-03'], T('Montre noire', 'Black watch'), T('Cadran, boîtier et bracelet noirs, aiguilles fines.', 'Black dial, case and strap with slim hands.')),
  p('t-shirt-gris', 'tops', 119, ['item-10', 'item-11'], T('T-shirt gris encolure ronde', 'Grey scoop-neck T-shirt'), T('Matière fluide et coupe décontractée.', 'Fluid fabric and a relaxed cut.'), { oldPrice: 159 }),
  p('blouse-a-carreaux', 'tops', 239, ['item-14'], T('Blouse à carreaux', 'Checked blouse'), T('Col chemise, manches courtes et bas arrondi.', 'Shirt collar, short sleeves and a curved hem.')),
]

export const findProduct = (slug?: string) => PRODUCTS.find((x) => x.slug === slug)

export const SORTS = ['featured', 'asc', 'desc'] as const
export type SortKey = (typeof SORTS)[number]
export interface Filters {
  q: string
  category: Category | null
  only: 'new' | 'sale' | null
  max: number | null
  sort: SortKey
}

export function readFilters(params: URLSearchParams): Filters {
  const c = params.get('category') as Category
  const only = params.get('only')
  const sort = params.get('sort') as SortKey
  const max = Number(params.get('max'))
  return {
    q: params.get('q') ?? '',
    category: CATEGORIES.includes(c) ? c : null,
    only: only === 'new' || only === 'sale' ? only : null,
    max: max > 0 ? max : null,
    sort: SORTS.includes(sort) ? sort : 'featured',
  }
}

const fold = (s: string) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()

export function applyFilters(products: Product[], f: Filters): Product[] {
  const words = fold(f.q).split(/\s+/).filter(Boolean)
  const out = products.filter((x) => {
    const hay = fold(`${x.name.fr} ${x.name.en}`)
    return (!f.category || x.category === f.category) && (!f.only || (f.only === 'new' ? x.isNew : x.oldPrice)) && (!f.max || x.price <= f.max) && words.every((w) => hay.includes(w))
  })
  return f.sort === 'featured' ? out : out.sort((a, b) => (f.sort === 'asc' ? a.price - b.price : b.price - a.price))
}

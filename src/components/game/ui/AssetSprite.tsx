// Cell positions in the 4 × 3 atlas are independent of market sort order.
const SPRITES = [
  'nasdaq', 'biotech', 'defense', 'emerging',
  'oil', 'uranium', 'lithium', 'gold',
  'coffee', 'btc', 'altcoins', 'tesla',
]

const CATALOG = [
  'miami_condo', 'nyc_apartment', 'la_mansion', 'monaco_villa',
  'dubai_palace', 'private_island', 'rockefeller_center', 'cash',
  'pe_smokeys_on_k', 'pe_capitol_consulting', 'pe_iron_oak_brewing', 'pe_tenuta_luna',
  'pe_vegas_casino', 'pe_blackstone_services', 'pe_lazarus_genomics', 'pe_apex_media',
]

const REWARDS = [
  'private_jet', 'art_collection', 'mega_yacht', 'ferrari_f1_team',
  'la_lakers', 'star_wars_franchise', 'greenland', 'gift',
]

export function AssetSprite({ id }: { id: string }) {
  const stock = SPRITES.includes(id)
  const reward = REWARDS.includes(id)
  const atlas = stock ? SPRITES : reward ? REWARDS : CATALOG
  const index = atlas.indexOf(id)
  const row = Math.floor(index / 4)
  const rows = atlas.length / 4
  if (index < 0) return null
  return (
    <span
      className="arcade-sprite"
      data-catalog={(!stock && !reward) || undefined}
      data-reward={reward || undefined}
      data-sprite={id}
      aria-hidden="true"
      style={{ backgroundPosition: `${index % 4 * 100 / 3}% ${row * 100 / (rows - 1)}%` }}
    />
  )
}

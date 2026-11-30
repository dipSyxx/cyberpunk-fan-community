import altImage from '../assets/images/characters/alt-cunningham.png'
import jackieImage from '../assets/images/characters/jackie-welles.png'
import kerryImage from '../assets/images/characters/kerry-eurodyne.png'
import panamImage from '../assets/images/characters/panam-palmer.png'
import rogueImage from '../assets/images/characters/rogue-amendiares.png'
import viktorImage from '../assets/images/characters/viktor-vektor.png'
import johnnyImage from '../assets/images/johnny.png'
import judyImage from '../assets/images/judy.png'
import vImage from '../assets/images/v.jpeg'
import type { CharacterRecord } from '../../shared/community'

const images = new Map([
  ['v', vImage],
  ['johnny-silverhand', johnnyImage],
  ['judy-alvarez', judyImage],
])

const portraits = new Map([
  ['panam-palmer', panamImage],
  ['jackie-welles', jackieImage],
  ['viktor-vektor', viktorImage],
  ['rogue-amendiares', rogueImage],
  ['kerry-eurodyne', kerryImage],
  ['alt-cunningham', altImage],
])

export function withCharacterImage(character: CharacterRecord) {
  const portrait = portraits.get(character.imageKey)
  return { ...character, image: portrait ?? images.get(character.imageKey), isPortrait: portrait !== undefined }
}

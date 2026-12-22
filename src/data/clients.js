import hidudeLogo from '../assets/clients/hidude.jpg'
import aasifeBiriyaniLogo from '../assets/clients/Asife.jpg'
import globalHospitalLogo from '../assets/clients/Global.jpg'
import beetzoLogo from '../assets/clients/beetzo.jpg'
import ippoPadiLogo from '../assets/clients/ippopadi.jpg'
import juiceShopLogo from '../assets/clients/700ml-juice-shop.jpg'
import hapilocalLogo from '../assets/clients/hapilocal.jpg'
import karaikudiHelpingMindsLogo from '../assets/clients/karaikudi-helping-minds.jpg'
import meLogo from '../assets/clients/me.jpg'
import coolnoolFashionLogo from '../assets/clients/coolnool-fashion.jpg'
import narpaviLogo from '../assets/clients/narpavi.jpg'
import nimigloLogo from '../assets/clients/nimiglo.jpg'
import stMichaelLogo from '../assets/clients/st-michael.jpg'
import velmayilMakeupStudioLogo from '../assets/clients/velmayil-makeup-studio.jpg'
import vijayalakshmiKaruppasamyLogo from '../assets/clients/vijayalakshmi-karuppasamy.jpg'
import apsaraMobilesLogo from '../assets/clients/apsara-mobiles.jpg'
import brofflesLogo from '../assets/clients/broffles.jpg'
import ninaivootumLogo from '../assets/clients/ninaivootum.jpg'

export const clients = [
  { id: 'hidude', name: 'Hidude', logo: hidudeLogo },
  { id: 'aasife-biriyani', name: 'Aasife Biriyani', logo: aasifeBiriyaniLogo },
  { id: 'global-hospital', name: 'Global Mission Hospital', logo: globalHospitalLogo },
  { id: 'beetzo', name: 'Beetzo', logo: beetzoLogo },
  { id: 'ippo-padi', name: 'Ippo Padi', logo: ippoPadiLogo },
  { id: '700ml-juice-shop', name: '700ML Juice Shop', logo: juiceShopLogo },
  { id: 'hapilocal', name: 'Hapilocal', logo: hapilocalLogo },
  { id: 'karaikudi-helping-minds', name: "Karaikudi Helping Mind's", logo: karaikudiHelpingMindsLogo },
  { id: 'manju-selections', name: 'Manju Selections', logo: meLogo },
  { id: 'coolnool-fashion', name: 'Coolnool Fashion', logo: coolnoolFashionLogo },
  { id: 'narpavi', name: 'Narpavi', logo: narpaviLogo },
  { id: 'nimiglo', name: 'Nimiglo', logo: nimigloLogo },
  { id: 'st-michael', name: 'St. Michael College of Engineering and Technology', logo: stMichaelLogo },
  { id: 'velmayil-makeup-studio', name: 'Velmayil Makeup Studio', logo: velmayilMakeupStudioLogo },
]

// Shown in the homepage logo wall only. Kept out of `clients` because the
// footer and the homepage stats count that list.
export const logoWallClients = [
  ...clients,
  { id: 'vijayalakshmi-karuppasamy', name: 'Vijayalakshmi Karuppasamy', logo: vijayalakshmiKaruppasamyLogo },
  { id: 'apsara-mobiles', name: 'Apsara Mobiles', logo: apsaraMobilesLogo },
  { id: 'broffles', name: 'Broffles', logo: brofflesLogo },
  { id: 'ninaivootum', name: 'Ninaivootum', logo: ninaivootumLogo },
]

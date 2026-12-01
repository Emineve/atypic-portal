// Les photos candidates pour l'ouverture de chaque thème : des images libres de droits (licence Unsplash), regardées une à une.
// La page /apercu/photos les montre en situation, avec le titre par-dessus ; la photo retenue passe ensuite dans PHOTOS (lib/peaux.ts).
export type Candidate = { id: string; par: string };
export const CANDIDATES: Record<string, Candidate[]> = {
  'beton-cire': [{ id: '1776090188651-a1ec2cf2bdb0', par: 'summerobelisk' }, { id: '1628611225255-0c20f60f4316', par: 'john_tuesday' }, { id: '1776090188612-a2dab458ce14', par: 'summerobelisk' }],
  brique: [{ id: '1507149833265-60c372daea22', par: 'aahubs' }, { id: '1651607826886-efd567ad54f2', par: 'ashlynciara' }, { id: '1610677420570-366cba5fbdbc', par: 'labunsky' }],
  verriere: [{ id: '1534511902651-6ab0ce131f2a', par: 'jsmorris_' }, { id: '1655175468016-a38acfa1277b', par: 'walloftheo' }, { id: '1759333213207-daabf2584348', par: 'quietcreativestudio' }],
  'cour-pavee': [{ id: '1774032472155-4cf285e8e647', par: 'thomasleblanc' }, { id: '1794192929028-e240db3a8d9f', par: 'mikkuz' }, { id: '1779121104776-ce8c1609c90c', par: 'davelo' }],
  zinc: [{ id: '1632606469693-c2e669b6852c', par: 'fionamurrayphoto' }, { id: '1736026737511-2c503b4e946b', par: 'rgreen' }, { id: '1679231926687-6bc6279e1e5b', par: 'timelabpro' }],
  'a-flot': [{ id: '1706128462083-9808c6ab979f', par: 'dmitriielj' }, { id: '1775919586857-6e6ce2da6abd', par: 'anniespratt' }, { id: '1772485801796-4dc8d082210f', par: 'fffph' }],
  'pierre-seche': [{ id: '1685731079837-83a919f2b22a', par: 'passimage' }, { id: '1694171738257-76d1260d491d', par: 'xavierfoucrier' }, { id: '1780513458620-683c704b867c', par: 'passimage' }],
  'seconde-vie': [{ id: '1668705708165-ed8a4afd0949', par: 'jwvbraak' }, { id: '1786289397910-d0e320edf7b4', par: 'anniespratt' }],
  etabli: [{ id: '1597960194599-22929afc25b1', par: 'devinnn_b' }, { id: '1590880795696-20c7dfadacde', par: 'adampatterson' }, { id: '1579618215542-2ed5e10b65ed', par: 'museumsvictoria' }],
  pilotis: [{ id: '1613490493576-7fde63acd811', par: 'aviwerde' }, { id: '1670589953882-b94c9cb380f5', par: 'salmansaqib' }, { id: '1756706718604-ef4af3970e33', par: 'poojanclicks' }],
  parpaing: [{ id: '1722942116153-ee3aa0fc2153', par: 'lisaanna195' }, { id: '1702014862053-946a122b920d', par: 'aquilionproperty' }, { id: '1586711696425-561bb5fd9f81', par: 'andreaedavis' }],
  laiton: [{ id: '1505409628601-edc9af17fda6', par: 'paris_interieurs' }, { id: '1687877954051-3c24d2c60c7d', par: 'jenniferyung' }, { id: '1592229506151-845940174bb0', par: 'reisetopia' }],
};
export const srcUnsplash = (id: string, w = 1920) => `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

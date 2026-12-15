export const schools=[
 'Fire Earth Wind Water Light Dark','Wind Water Fire Light Dark Earth Torrent Shadow',
 'Wood Glass Paper Ink Dust Poison Magma','Metal Typhoon Explosion Plasma',
 'Puppet Speed Tiger Beam Sword','Dragon Phoenix Moon Sun Holy-Sword Aurora Judgment Destruction',
 'Abyss Black-Hole Death Life Time Space'
].map(s=>s.split(' ').map(t=>t.replace('-',' ')))
export const known={'Fire|Wind':'Scorching','Fire|Water':'Steam','Water|Wind':'Mist','Earth|Fire':'Magma','Dark|Light':'Chaos','Fire|Shadow':'Shadowflame','Dark|Moon':'Cosmic Veil'}
export const roots={Fire:'Flame Ember Blaze Inferno Scorch',Water:'Tide Torrent Mist Steam Wave',Wind:'Gale Zephyr Storm Cyclone Tempest',Earth:'Stone Flint Granite Quartz',Dark:'Dusk Night Umbral',Light:'Dawn Halo Radiant',Dragon:'Drake Scale Wyrm',Moon:'Lunar Silver Crescent',Time:'Eon Hour Eternal'}
export const forms=[['Bolt','Barrier','Renewal','Spiral','Nova','Cataclysm'],['Lance','Mirror','Bloom','Pulse','Constellation','Ascension'],['Crash','Bulwark','Spring','Tidal Wave','Crown','Deluge']]
export const profiles=['Offensive','Defensive','Utility','Offensive','Offensive','Offensive']
export const artifacts=['Pilgrim','Glass','Oracle','Twilight','Sovereign','Eternal']
export const restoratives={potion:[34,0],elixir:[0,26],cordial:[90,0],draught:[0,75],ambrosia:[300,300]}
export const basics={
 mint:['Moonmint','Material',0,'Cool leaves for restorative potions.'],
 bloom:['Starbloom','Material',0,'Violet petals rich in Ert.'],
 dew:['Silver dew','Material',0,'A pure base for potions and elixirs.'],
 cordial:['Ruby cordial','Potion',2,'Restore 90 HP'],
 draught:['Azure draught','Potion',3,'Restore 75 Ert'],
 ambrosia:['Dawn ambrosia','Potion',4,'Restore 300 HP and 300 Ert'],
 potion:['Healing potion','Potion',0,'Restore 34 HP'],elixir:['Ert elixir','Potion',0,'Restore 26 Ert'],
 shard:['Prism dust','Material',1,'Trade three for an elixir or offer as a gift.'],
 tea:['Honey tea','Gift',0,'A sweet, fragrant brew.'],rose:['Frost rose','Gift',1,'Keeps its petals through the winter.'],
 quill:['Astral quill','Gift',1,'Writes in luminous ink.']
}
export const goods=[['potion',9],['elixir',10],['tea',5],['rose',7],['quill',8],['m:Wind:1',18],['m:Water:1',20],['t:Torrent:1',28],['t:Dark:1',26],['m:Glass:2',55],['t:Ink:2',55],['m:Typhoon:3',145],['t:Metal:3',165],['b:2',30],['a:0:1',40],['a:2:2',65],['a:3:2',65],['a:1:2',65],['mint',3],['dew',2],['bloom',4],['shard',3]]

// Fusion rolls are made once, when the book is consumed.
export const spellPool={
 Offensive:['Arc','Comet','Lance','Tempest','Surge','Burst','Rain','Eruption','Crescent','Storm'],
 Defensive:['Aegis','Mirror','Sanctuary','Mantle','Dome','Bulwark','Veil','Rampart'],
 Utility:['Bloom','Restoration','Well','Grace','Rebirth','Respite','Renewal','Spring','Silence','Wither','Fracture']
}
export const fusionPower=[[10,14],[13,18],[16,22],[19,26],[22,30],[25,34],[29,40]]
export const powerBonus=[0,6,12,18,27,38]

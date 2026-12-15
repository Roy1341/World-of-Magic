// Cooldown is the number of subsequent actions for which a spell is unavailable.
export const effects={
 strike:{name:'Single target',rate:1,desc:'Strike the selected enemy.'},
 flurry:{name:'Multi-hit',rate:.45,hits:3,cd:1,desc:'Hit one enemy three times for 45% damage per hit.'},
 sweep:{name:'Area attack',rate:.8,cd:1,desc:'Deal 80% damage to every living enemy.'},
 heavy:{name:'Heavy hit',rate:2.5,cost:2,cd:3,desc:'Deal 250% damage to one enemy. Costs double Ert.'},
 pierce:{name:'Piercing hit',rate:1,cd:2,status:'exposed',amount:35,duration:3,desc:'Strike first, then reduce Warding by 35% for 3 turns.'},
 shock:{name:'Stun hit',rate:.75,cd:3,status:'stun',duration:1,desc:'Deal 75% damage. The target skips its next action.'},
 drain:{name:'Siphon hit',rate:.9,cd:2,desc:'Deal 90% damage and recover half the HP the enemy actually loses.'},
 barrier:{name:'Barrier',desc:'Shield yourself for spell power plus half your Warding until spent or replaced.'},
 ward:{name:'Fortify',status:'ward',amount:50,duration:3,cd:3,desc:'Raise your Warding by 50% for 3 enemy phases.'},
 negate:{name:'Negate damage',cd:2,desc:'Cancel the next damaging hit before it touches your barrier.'},
 focus:{name:'Concentrate',status:'focus',amount:50,duration:3,cd:3,desc:'Raise your Focus by 50% for your next 3 turns.'},
 protect:{name:'Protection',status:'ward',amount:40,duration:4,cd:4,desc:'Raise your Warding by 40% for 4 enemy phases.'},
 weaken:{name:'Weaken',status:'weaken',amount:45,duration:3,cd:2,desc:'Reduce enemy Focus by 45% for 3 enemy phases.'},
 sunder:{name:'Dispel',status:'exposed',amount:50,duration:3,cd:2,desc:'Reduce enemy Warding by 50% for your next 3 turns.'},
 stun:{name:'Stun',status:'stun',duration:1,cd:2,desc:'The selected enemy skips its next action.'},
 heal:{name:'Heal',desc:'Restore HP equal to spell power, up to your maximum.'}
}
const forms={
 Offensive:{Arc:'flurry',Comet:'heavy',Lance:'pierce',Tempest:'sweep',Surge:'shock',Burst:'strike',Rain:'flurry',Eruption:'heavy',Crescent:'drain',Storm:'sweep',Spiral:'flurry',Nova:'heavy',Cataclysm:'sweep',Pulse:'shock',Constellation:'drain',Ascension:'heavy','Tidal Wave':'sweep',Crown:'pierce',Deluge:'sweep'},
 Defensive:{Aegis:'negate',Mirror:'negate',Sanctuary:'ward',Mantle:'ward',Dome:'barrier',Bulwark:'barrier',Veil:'negate',Rampart:'ward'},
 Utility:{Bloom:'focus',Restoration:'heal',Well:'protect',Grace:'focus',Rebirth:'heal',Respite:'stun',Renewal:'heal',Spring:'protect',Silence:'stun',Wither:'weaken',Fracture:'sunder'}
}
export function spellEffect(type,form,j){
 if(j===0)return 'strike'
 return forms[type]?.[form]||({Offensive:'strike',Defensive:'barrier',Utility:'heal'})[type]
}

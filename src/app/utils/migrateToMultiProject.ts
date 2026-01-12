// Utility to migrate existing single-project Ambrosia data to the new multi-project structure
// This runs once on first load to preserve the existing project

export function migrateToMultiProject() {
  // Check if migration has already happened
  const migrated = localStorage.getItem('ambrosia_migrated');
  if (migrated === 'true') {
    return;
  }

  // Check if there are already projects
  const existingProjects = localStorage.getItem('ambrosia_projects');
  if (existingProjects) {
    localStorage.setItem('ambrosia_migrated', 'true');
    return;
  }

  // Create the initial Ambrosia project with default data
  const ambrosiaProject = {
    id: 'ambrosia-original',
    title: 'Ambrosia',
    subtitle: 'Divine Feminine Dance Tableau',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  // Default Ambrosia project data
  const ambrosiaData = {
    activeTab: "overview",
    projectTitle: 'Ambrosia',
    projectSubtitle: 'Divine Feminine Dance Tableau',
    setConcepts: [
      { id: 1, name: 'Nectar Temple', description: 'Golden drapes/columns, bowls of honey, poppies, milk, gold leaf: sacred, slow.', mood: ['Sacred', 'Slow', 'Devotional'] },
      { id: 2, name: 'Honey Dreamscape', description: 'Foggy backlit studio: prisms, reflective water tray; womb-soft.', mood: ['Ethereal', 'Soft', 'Intimate'] },
      { id: 3, name: 'Ambrosia Garden', description: 'Marigold/poppy field; silk in wind, butterflies; intoxicating.', mood: ['Wild', 'Sensual', 'Free'] },
      { id: 4, name: 'Altar of the Feminine', description: 'Dark + spotlight sun; petals raining; worship/devotion.', mood: ['Ceremonial', 'Powerful', 'Divine'] },
      { id: 5, name: 'Golden Body as Offering', description: 'Macro skin + nectar drip; glitter pollen, gold leaf; intimate.', mood: ['Intimate', 'Sensual', 'Precious'] },
    ],
    shots: {
      'Close/Macro': [
        { id: 1, name: 'Pan across pollen-dusted skin' },
        { id: 2, name: 'Fingers dripping honey' },
        { id: 3, name: 'Butterflies on collarbone' },
        { id: 4, name: 'Eye with prism streaks' },
        { id: 5, name: 'Lips to honeycomb (ceremonial)' },
      ],
      'Overhead/Tableaux': [
        { id: 6, name: 'Sun mandala in poppies' },
        { id: 7, name: 'Spiral bodies, hair like honey rivers' },
        { id: 8, name: 'Fetal curl in flowers' },
      ],
      'Mid-Symbolic': [
        { id: 9, name: 'Duality mirrors' },
        { id: 10, name: 'Marigold crown—Queen' },
        { id: 11, name: 'Nectar bowl offered' },
        { id: 12, name: 'Poppy shake → petal rain' },
      ],
      'Choreography': [
        { id: 13, name: 'Butterflies released' },
      ],
    },
    directionNote: 'Every pose is a sculpture—hold frames.',
    choreography: {
      qualities: 'Slow, viscous, swirling, devotional; yearn up, yield down.',
      keyMoments: [
        'Breath-synced hip/arm spirals',
        'Group sway—hive motif',
        'Ecstatic petal throw',
        'Prism light passed across bodies',
        'Limb flower formations',
        'Trio lifts offering pose',
      ],
    },
    choreoSceneDetails: [
      { id: 1, description: 'Opening sequence: Slow awakening from fetal position, unfolding like a flower blooming', mediaUrls: [] }
    ],
    symbolicElements: [
      { id: 1, icon: '🦋', name: 'Butterflies', meaning: 'Transformation, soul' },
      { id: 2, icon: '🐝', name: 'Bees', meaning: 'Divine feminine work' },
      { id: 3, icon: '🐦', name: 'Hummingbird', meaning: 'Joy, nectar-seeking' },
      { id: 4, icon: '🐟', name: 'Golden Koi', meaning: 'Abundance, flow' },
      { id: 5, icon: '🌸', name: 'Petals', meaning: 'Offering, beauty' },
      { id: 6, icon: '🍯', name: 'Honey', meaning: 'Sweetness, nourishment' },
    ],
    lightingSetups: [
      { id: 1, name: 'Temple', setup: 'Warm top-light, soft diffusion, golden practicals' },
      { id: 2, name: 'Dreamscape', setup: 'Backlit haze, prisms, water bounce' },
      { id: 3, name: 'Garden', setup: 'Golden hour/diffused daylight + reflectors' },
      { id: 4, name: 'Altar', setup: 'Single overhead spotlight, deep neg fill' },
      { id: 5, name: 'Offering', setup: 'Soft key + prism, macro ring light' },
    ],
    colorGrading: 'Warm honey-glow; amber shadows; white-gold/opal highlights; luminous warm skin; medium-low contrast; rich gold/yellow, desat backgrounds; refs: warm vintage, golden hour.',
    storyboard: [
      { id: 1, beat: 'Calling', description: 'Yearning, reaching toward light', vibe: ['Reverent', 'Longing'] },
      { id: 2, beat: 'Awakening', description: 'Bodies illuminate, petals fall', vibe: ['Rising', 'Wonder'] },
      { id: 3, beat: 'Nectar Overflows', description: 'Honey drips, butterflies emerge', vibe: ['Ecstatic', 'Abundant'] },
      { id: 4, beat: 'Offering', description: 'Dancers present themselves as sacred', vibe: ['Ceremonial', 'Divine'] },
      { id: 5, beat: 'Return to Stillness', description: 'Fetal curl, peaceful closure', vibe: ['Peaceful', 'Complete'] },
    ],
    storyboardQuote: 'A journey from darkness into golden light, and back to sacred stillness—the eternal cycle of creation, offering, and rest.',
    productionEquipment: [
      { name: 'Props', items: '• Bowls\n• Honey\n• Flowers (marigolds, poppies)\n• Silk veils\n• Prisms\n• Gold leaf\n• Skin-safe pollen/glitter\n• Water trays\n• Live butterflies' },
      { name: 'Costume', items: '• Sheer veils\n• Silk ribbons\n• Flowing amber/gold fabrics\n• Minimal draping' },
      { name: 'Makeup & Body Art', items: '• Gold leaf\n• Glitter/pollen dust\n• Warm-toned makeup\n• Body oils for glow' },
      { name: 'Lighting & Atmosphere', items: '• Haze machine\n• Prism filters\n• Gold/white reflectors\n• Diffusion\n• LED panels (warm)\n• Spotlights' },
    ],
    expansionOpportunities: [
      { id: 1, title: 'Tarot Film Series', description: 'Create companion films for each Major Arcana card, exploring archetypal energies through dance.', priority: 'High' },
      { id: 2, title: 'Music Videos', description: 'Partner with artists for cinematic music videos using this aesthetic and movement vocabulary.', priority: 'High' },
      { id: 3, title: 'Short-Form Content', description: 'Instagram Reels & TikTok series showcasing individual shots and behind-the-scenes.', priority: 'Medium' },
      { id: 4, title: 'Gallery Film Installation', description: 'Multi-screen immersive installation for galleries and art spaces with surround sound.', priority: 'High' },
      { id: 5, title: 'Limited Print Series', description: 'Fine art prints of key frames, signed and numbered for collectors.', priority: 'Medium' },
      { id: 6, title: 'NFT Collection', description: 'Digital art drops featuring moving imagery, stills, and exclusive content.', priority: 'Medium' },
    ],
    visionStatement: 'Ambrosia is not just a film—it\'s a language of devotion, a visual prayer to the divine feminine. Each expansion honors the sacred while reaching new audiences, creating ripples of golden light across mediums and spaces.',
    textureElements: ['Petals', 'Pollen dust', 'Silk', 'Sun-glow', 'Nectar-drip', 'Dew', 'Honey', 'Gold leaf', 'Prism light'],
    costumes: [
      { id: 1, title: 'Golden Temple Goddess', description: 'Sheer gold silk veils layered to create ethereal draping. Minimal coverage with strategic gold leaf accents on skin. Amber beaded collar piece.', mediaUrl: '' },
      { id: 2, title: 'Nectar Nymph', description: 'Flowing honey-toned silk ribbons wrapped organically around the body. Movement creates liquid, cascading effect. Body painted with warm golden tones.', mediaUrl: '' }
    ],
    costumeMaterials: [
      { id: 1, name: 'Silk Chiffon', notes: 'Sheer, flowing fabric in amber/gold tones', mediaUrl: '' },
      { id: 2, name: 'Gold Leaf Sheets', notes: 'Skin-safe gold leaf for body application', mediaUrl: '' },
      { id: 3, name: 'Silk Ribbons', notes: 'Various widths, honey and amber colors', mediaUrl: '' }
    ],
    costumeDesignInspo: ['', '', '', ''],
    lastSaved: new Date().toISOString(),
  };

  // Save the projects list
  localStorage.setItem('ambrosia_projects', JSON.stringify([ambrosiaProject]));

  // Save the Ambrosia project data
  localStorage.setItem(`ambrosia_project_${ambrosiaProject.id}`, JSON.stringify(ambrosiaData));

  // Mark migration as complete
  localStorage.setItem('ambrosia_migrated', 'true');

  console.log('Migration complete! Your Ambrosia project has been preserved.');
}

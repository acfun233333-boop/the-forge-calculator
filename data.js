window.FORGE_DATA = {
  ores: [
    { id: "galaxite", name: "Galaxite", mult: 11.5, rarity: "Divine", role: "both", trait: "Ultra-high base multiplier (no passive trait)", location: "Admin / Rare" },
    { id: "darkryte", name: "Darkryte", mult: 6.3, rarity: "Mythical", role: "armor", trait: "Up to 15% chance to dodge incoming damage into shadows (Armor)", location: "Volcanic Depths" },
    { id: "demonite", name: "Demonite", mult: 5.5, rarity: "Mythical", role: "armor", trait: "Up to 25% chance to burn attackers on hit (Armor)", location: "Volcanic Depths" },
    { id: "magmaite", name: "Magmaite", mult: 5.0, rarity: "Legendary", role: "weapon", trait: "Up to 35% chance for 50% weapon DMG AoE explosion (Weapon)", location: "Volcanic Depths" },
    { id: "lightite", name: "Lightite", mult: 4.6, rarity: "Legendary", role: "armor", trait: "Up to +15% Movement Speed bonus (Armor)", location: "Forgotten Kingdom" },
    { id: "fireite", name: "Fireite", mult: 4.5, rarity: "Legendary", role: "weapon", trait: "Up to 30% chance to inflict 20% weapon DMG Burn over 2s (Weapon)", location: "Volcanic Depths" },
    { id: "eye_ore", name: "Eye Ore", mult: 4.0, rarity: "Legendary", role: "both", trait: "Up to +15% Weapon Damage at cost of -10% Max Health (Both)", location: "Basalt Core / Veins" },
    { id: "mythril", name: "Mythril", mult: 3.5, rarity: "Legendary", role: "armor", trait: "Up to +15% Vitality / Max HP boost (Armor)", location: "Forgotten Kingdom" },
    { id: "rivalite", name: "Rivalite", mult: 3.33, rarity: "Epic", role: "weapon", trait: "Up to +20% Critical Hit Chance (Weapon)", location: "Basalt Vein" },
    { id: "uranium", name: "Uranium", mult: 3.0, rarity: "Legendary", role: "armor", trait: "Deals 5% of Max HP as AoE radiation DMG to nearby enemies (Armor)", location: "Basalt Core" },
    { id: "ruby", name: "Ruby", mult: 2.95, rarity: "Epic", role: "both", trait: "Pure multiplier ore (no special trait)", location: "Forgotten Kingdom" },
    { id: "emerald", name: "Emerald", mult: 2.55, rarity: "Epic", role: "both", trait: "Pure multiplier ore (no special trait)", location: "Forgotten Kingdom" },
    { id: "cuprite", name: "Cuprite", mult: 2.43, rarity: "Epic", role: "both", trait: "Pure multiplier ore (no special trait)", location: "Basalt Vein" },
    { id: "obsidian", name: "Obsidian", mult: 2.35, rarity: "Epic", role: "armor", trait: "Up to +30% Max Vitality / Defense boost (Armor)", location: "Volcanic Rock" },
    { id: "diamond", name: "Diamond", mult: 2.0, rarity: "Rare", role: "both", trait: "Reliable mid-game multiplier ore", location: "Deep Caves" },
    { id: "topaz", name: "Topaz", mult: 1.75, rarity: "Rare", role: "both", trait: "Pure multiplier ore", location: "Stonewake / Caves" },
    { id: "amethyst", name: "Amethyst", mult: 1.65, rarity: "Rare", role: "both", trait: "Pure multiplier ore", location: "Basalt Rock" },
    { id: "volcanic_rock", name: "Volcanic Rock", mult: 1.55, rarity: "Rare", role: "both", trait: "Filler volcanic multiplier", location: "Volcanic Depths" },
    { id: "quartz", name: "Quartz", mult: 1.5, rarity: "Rare", role: "both", trait: "Pure multiplier ore", location: "Basalt Rock" },
    { id: "sapphire", name: "Sapphire", mult: 1.45, rarity: "Rare", role: "both", trait: "Pure multiplier ore", location: "Caves" },
    { id: "poopite", name: "Poopite", mult: 1.2, rarity: "Epic", role: "both", trait: "Drops toxic AoE cloud when HP falls below 35%", location: "Meme Rare Drop" },
    { id: "titanium", name: "Titanium", mult: 1.15, rarity: "Uncommon", role: "both", trait: "Solid starter filler ore", location: "Stonewake's Cross" },
    { id: "cobalt", name: "Cobalt", mult: 1.0, rarity: "Uncommon", role: "both", trait: "1.0x baseline filler ore", location: "Stonewake's Cross" },
    { id: "platinum", name: "Platinum", mult: 0.8, rarity: "Uncommon", role: "both", trait: "Early-game metal", location: "Starter Caves" },
    { id: "gold", name: "Gold", mult: 0.65, rarity: "Uncommon", role: "both", trait: "Early-game metal", location: "Starter Caves" },
    { id: "silver", name: "Silver", mult: 0.5, rarity: "Common", role: "both", trait: "Early-game metal", location: "Starter Caves" },
    { id: "iron", name: "Iron", mult: 0.35, rarity: "Common", role: "both", trait: "Starter metal", location: "Stonewake's Cross" },
    { id: "copper", name: "Copper", mult: 0.3, rarity: "Common", role: "both", trait: "Starter metal", location: "Stonewake's Cross" },
    { id: "stone", name: "Stone", mult: 0.2, rarity: "Common", role: "both", trait: "Base starter rock", location: "Everywhere" }
  ],

  presets: [
    {
      id: "meta_colossal",
      label: "🔥 Meta AoE Great Sword",
      mode: "weapon",
      slots: [
        { id: "magmaite", qty: 5 },
        { id: "fireite", qty: 5 },
        { id: "eye_ore", qty: 4 },
        { id: "rivalite", qty: 2 }
      ]
    },
    {
      id: "crit_katana",
      label: "⚡ Speed-Crit Katana",
      mode: "weapon",
      slots: [
        { id: "magmaite", qty: 4 },
        { id: "eye_ore", qty: 4 },
        { id: "rivalite", qty: 4 }
      ]
    },
    {
      id: "darkryte_armor",
      label: "🌑 Darkryte Shadow Armor",
      mode: "armor",
      slots: [
        { id: "darkryte", qty: 10 },
        { id: "demonite", qty: 10 },
        { id: "mythril", qty: 10 },
        { id: "obsidian", qty: 5 }
      ]
    },
    {
      id: "rad_tank",
      label: "☢️ Uranium Tank Chestplate",
      mode: "armor",
      slots: [
        { id: "uranium", qty: 10 },
        { id: "obsidian", qty: 12 },
        { id: "mythril", qty: 10 },
        { id: "lightite", qty: 4 }
      ]
    }
  ]
};

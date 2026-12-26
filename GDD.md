# Crown of Dawn — Game Design Document

**Version:** 1.0  
**Status:** Approved Canon restored from the project's recovered design specification.

## 1. Game Identity

- **Genre:** Anime Fantasy Strategy, Kingdom Building, Hero Collection, Tactical Turn-Based RPG.
- **Platform:** Android phones and mobile browsers first.
- **Orientation:** Landscape.
- **Language:** Full Arabic RTL interface.
- **Visual style:** High-quality anime and chibi fantasy art.
- **Engine:** Phaser 4.2.1 with JavaScript.
- **Architecture:** Modular HTML5 game.
- **Distribution:** Mobile web app and PWA.

## 2. Main Story

The player controls a forgotten heir who returns to find their village burned, their castle damaged, and their kingdom lost. Starting with a small group of soldiers, the player must rebuild their kingdom, recruit heroes, liberate five regions, defeat five warlords, and recover the five fragments of the Crown of Dawn. The ultimate objective is to restore the Crown of Dawn and reunite the kingdom.

## 3. Kingdom Building

The player must be able to construct and upgrade buildings, expand territory, manage resources, recruit and upgrade troops, defend the kingdom, and attack enemy territories.

**Approved buildings:** Castle, Farms, Markets, Mines, Barracks, Walls, Defensive towers.

Building placement is flexible within owned territory.

## 4. Resources

The four approved resources are **Gold, Food, Stone, and Aether Crystals**. Resources have meaningful uses in construction, upgrades, recruitment, and progression.

## 5. Heroes

The game contains **12 collectible heroes**. Heroes have distinct anime character designs, individual abilities, combat roles, upgrade progression, and special ultimate abilities.

Final hero names, biographies, and personalities are **TBD** and must not be treated as approved canon without explicit approval. The implementation uses neutral roster labels until names are approved.

## 6. Tactical Combat

- Turn-based tactical combat.
- Battlefield grid: **6 columns × 8 rows**.
- Deployment: **3 heroes and 5 army units**.
- Terrain affects combat.
- Elemental interactions matter.
- Flanking tactics are supported.
- Ultimate abilities are included.
- Enemy encounters require tactical decisions.
- Combat must be fully playable, not a static animation or simulated result.

## 7. World and Progression

There are **five distinct regions**, **five elemental themes**, **five major warlords/bosses**, and **40 story battles**, with a target campaign length of approximately **8–12 hours**. Each region has its own visual identity, enemies, challenges, and boss encounter.

Region names, warlord names, final biographies, and full encounter authoring remain **TBD** unless explicitly approved. The first playable implementation uses descriptive labels and a data-driven structure ready for authored content.

## 8. Sieges and Defense

Kingdom defense and enemy sieges are interconnected gameplay systems. Walls, towers, troop placement, and tactical decisions have meaningful effects.

## 9. Visual Direction

Use original anime fantasy artwork, expressive characters, attractive environments, polished animations, and satisfying combat effects. Avoid generic placeholder graphics as the final visual result. Character consistency is essential.

The current code uses an original, deterministic chibi/vector art direction so the game remains self-contained and fast on mobile. It is a production foundation, not a claim that all final character illustrations are complete.

## 10. Mobile and Technical Requirements

- Android-first controls.
- Responsive landscape interface.
- Arabic RTL support.
- Smooth performance on mobile devices.
- PWA support.
- Offline gameplay where technically possible.
- Local save system.
- Save backup, export, and import.

## 11. Monetization and Restrictions

No advertisements, no energy/stamina restrictions, no microtransactions, and no pay-to-win systems.

## 12. Quality Requirements

Every implemented feature must actually work. Do not create buttons that do nothing, use fake gameplay systems, represent unfinished mechanics as completed, or sacrifice core gameplay to produce attractive screenshots.

## 13. Implementation Notes

The project is data-driven and modular. Details not specified by the approved document are marked **TBD** in the data model or UI and are not silently elevated to canon. The initial release focuses on a complete playable foundation: kingdom loop, resource economy, construction/upgrades, troop recruitment, hero progression, regional progression, tactical grid combat, siege/defense resolution, local save, export/import, and PWA packaging.

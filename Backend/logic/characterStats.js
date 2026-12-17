const userCharacters = require("../models/userCharacter");

function applyStrengthBuff(durationHours, characterStrength) {

    if (durationHours < 0.5) {
        return characterStrength + 1;
    }
    else if (durationHours >= 0.5 && durationHours < 1) {
        return characterStrength + 2;
    }
    else if (durationHours >= 1 && durationHours < 2) {
        return characterStrength + 3;
    }

    return characterStrength + 5;

}

function applyIntelligenceBuff(durationHours, characterIntelligence) {

    if (durationHours < 0.5) {
        return characterIntelligence + 1;
    }
    else if (durationHours >= 0.5 && durationHours < 1) {
        return characterIntelligence + 2;
    }
    else if (durationHours >= 1 && durationHours < 2) {
        return characterIntelligence + 3;
    }

    return characterIntelligence + 5;

}

function applyHealthBuff(protein, characterHealth) {

    if (protein < 20) {
        return characterHealth + 1;
    }
    else if (protein >= 20 && protein < 30) {
        return characterHealth + 2;
    }
    else if (protein >= 30 && protein < 40) {
        return characterHealth + 3;
    }

    return characterHealth + 5;

}

async function buffCharacterStrength(userId, durationHours) {

    const character = await userCharacters.findOne({ userId });

    if (!character) {
        throw new Error("Character not found to buff strength");
    }

    character.strength = await applyStrengthBuff(durationHours, character.strength);

    console.log(`Buffed character strength for user ${userId}. New strength: ${character.strength}`);

    await character.save();
 
}

async function buffCharacterHealth(userId, protein) {

    const character = await userCharacters.findOne({ userId });

    if (!character) {
        throw new Error("Character not found to buff health");
    }

    character.health = await applyHealthBuff(protein, character.health);

    console.log(`Buffed character health for user ${userId}. New health: ${character.health}`);

    await character.save();
 
}

async function buffCharacterIntelligence(userId, durationHours) {

    const character = await userCharacters.findOne({ userId });

    if (!character) {
        throw new Error("Character not found to buff intelligence");
    }

    character.intelligence = await applyIntelligenceBuff(durationHours, character.intelligence);

    console.log(`Buffed character intelligence for user ${userId}. New intelligence: ${character.intelligence}`);

    await character.save();
 
}

module.exports = {
  buffCharacterStrength,
  buffCharacterHealth,
  buffCharacterIntelligence
};
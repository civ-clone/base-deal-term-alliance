"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = void 0;
const Effect_1 = require("@civ-clone/core-rule/Effect");
const carryOut_1 = require("@civ-clone/core-deal/carryOut");
const TermChoices_1 = require("@civ-clone/core-deal/Rules/TermChoices");
const TermOrder_1 = require("@civ-clone/core-deal/Rules/TermOrder");
const criteria_1 = require("@civ-clone/core-deal/criteria");
const AllianceTerm_1 = require("./AllianceTerm");
const defaultGame_1 = require("@civ-clone/core-game/defaultGame");
/** An alliance as a term in `game`: that it can be chosen, and when in a deal it is made. */
const register = (game) => {
    game.classes.register(AllianceTerm_1.default);
    game.rules.register(new TermChoices_1.default('base-deal-term-alliance:choices', (0, criteria_1.choosing)(AllianceTerm_1.default), new Effect_1.default((from, to) => [
        new AllianceTerm_1.default(from, to),
    ])), new TermOrder_1.default('base-deal-term-alliance:order', (0, criteria_1.termIs)(AllianceTerm_1.default), new Effect_1.default(() => carryOut_1.Order.Treaty)));
};
exports.register = register;
// The plugin loader imports each package for this side effect.
(0, exports.register)(defaultGame_1.defaultGame);
exports.default = exports.register;
//# sourceMappingURL=registerRules.js.map
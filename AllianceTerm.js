"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AllianceTerm = void 0;
const Term_1 = require("@civ-clone/core-deal/Term");
/** An alliance between the two players. Each signs it, so a deal has one from each. */
class AllianceTerm extends Term_1.default {
    isTreaty() {
        return true;
    }
}
exports.AllianceTerm = AllianceTerm;
exports.default = AllianceTerm;
//# sourceMappingURL=AllianceTerm.js.map
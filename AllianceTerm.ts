import Term from '@civ-clone/core-deal/Term';

/** An alliance between the two players. Each signs it, so a deal has one from each. */
export class AllianceTerm extends Term {
  isTreaty(): boolean {
    return true;
  }
}

export default AllianceTerm;

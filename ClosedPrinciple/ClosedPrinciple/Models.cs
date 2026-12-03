using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace ClosedPrinciple
{
    public abstract  class Weapon
    {
        public abstract int GetDamage();
    }
       public class Sword : Weapon
    {
        public override int GetDamage() { return 20;  }
    }
       public class Bow : Weapon
    {
        public override int GetDamage() { return 15; }
    }
       public class Staff : Weapon
        {
            public override int GetDamage() { return 25; }
        }
       public class Battle
    {
        public int CalculateDamage(Weapon weapon)
        {
            return weapon.GetDamage();
        }
    }
}

using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace InversiyaZavisimostey
{
    public interface IWeapon
    {
        string Use();
    }
    public class Sword : IWeapon
    {
        public string Use() { return "удар с мечом!"; }
    }
    public class Bow : IWeapon
    {
        public string Use() { return "выстрел с луком!"; }
    }
    public class MagicWand : IWeapon
    {
        public string Use() { return "магическая атака!"; }
    }
    public class Hero
    {
        private IWeapon weapon;
        public Hero (IWeapon weapon)
        {
            this.weapon= weapon;
        }
        public string Attack()
        { 
    return weapon.Use();
}
}
}

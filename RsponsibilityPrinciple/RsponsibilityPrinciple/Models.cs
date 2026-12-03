using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RsponsibilityPrinciple
{
    public class Hero
    {
        public string Name;
        public int Level;
    }
public class HeroFormatter
    {
        public string GetInfo(Hero hero)
        {
            return "Персонаж: " + hero.Name + ", Уровень: " + hero.Level;
        }
    }
}


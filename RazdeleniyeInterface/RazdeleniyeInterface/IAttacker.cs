using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace RazdeleniyeInterface
{
    public interface IAttacker
    {
        string Attack();
    }
    public interface IHealer
    {
        string Heal();
    }
    public class Warrior : IAttacker
    {
        public string Attack()
        {
            return "Атаковал мечом.";
        }
    }
    public class Healer :IHealer
    {
        public string Heal()
        {
            return "Лекарь  восстановил здоровье.";
        }
    }
    
}

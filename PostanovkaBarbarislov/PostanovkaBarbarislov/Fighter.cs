using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography.X509Certificates;
using System.Text;
using System.Threading.Tasks;

namespace PostanovkaBarbarislov
{
    public abstract class Fighter
    {
        public abstract int Attack();
    }
    public class Knight : Fighter
    { 
       public override int Attack() { return 20; }
    }
    public class Archer : Fighter
    {
        public override int Attack() { return 15; }
    }
}

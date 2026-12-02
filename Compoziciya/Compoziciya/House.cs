using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Compoziciya
{
    public class Film
    {
        private Jenre horror;
        private Jenre comedy;

        public Film()
        {
            horror = new Jenre { Name = "Horror" };
            comedy = new Jenre { Name = "Comedy" };
        }
        public string GetJenresInfo()
        {
            return horror.Name + "," + comedy.Name;
        }
    }
}

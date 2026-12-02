using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Xml.Serialization;

namespace Asociaciya
{
    public class Jenre
    {
        private Film outFilm;

        public void OutFilm(Film film)
        {
            outFilm = film;
        }
        public Film GetFilm()
        {
            return outFilm;
        }
    }
}

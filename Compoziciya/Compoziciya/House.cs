using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Compoziciya
{
    public class House
    {
        private Room livingRoom;
        private Room bedroom;

        public House()
   {
        livingRoom = new Room { Name = "living  Room" };
        bedroom = new Room { Name = "Bedroom" };
   }
    public string GetRoomsInfo()
        {
            return livingRoom.Name + "," + bedroom.Name;
        }
    }
}

using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Compoziciya
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void buttonShowRooms_Click(object sender, EventArgs e)
        {
            House house = new House();
            MessageBox.Show("Rooms: " + house.GetRoomsInfo());
        }
    }
}

using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace Asociaciya
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void buttonEnroll_Click(object sender, EventArgs e)
        {
            Jenre jenre = new Jenre();

           Film film = new Film { Name = "Horror" };
            jenre.OutFilm(film);

            MessageBox.Show("Outed: " + jenre.GetFilm().Name);
            
            
        }
    }
}

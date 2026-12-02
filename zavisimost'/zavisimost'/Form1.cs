using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace zavisimost_
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void buttonDrive_Click(object sender, EventArgs e)
        {
            Film film  = new Film { Model = " horror" };
            Jenre jenre = new Jenre();
            jenre.Jenres(film);
        }
    }
}

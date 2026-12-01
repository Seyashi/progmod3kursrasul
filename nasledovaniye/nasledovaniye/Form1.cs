using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace nasledovaniye
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void buttonSpeak_click(object sender, EventArgs e)
        {
            Animal myDog = new Dog();
            MessageBox.Show(myDog.Speak());
        }

        private void Form1_Load(object sender, EventArgs e)
        {

        }
    }
}

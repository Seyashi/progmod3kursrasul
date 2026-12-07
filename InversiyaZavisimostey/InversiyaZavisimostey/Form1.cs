using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace InversiyaZavisimostey
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void buttonSword_Click(object sender, EventArgs e)
        {
            Hero hero = new Hero(new Sword());
            labelResult.Text = hero.Attack();
        }

        private void buttonBow_Click(object sender, EventArgs e)
        {
            Hero hero = new Hero(new Bow());
            labelResult.Text = hero.Attack();
        }

        private void buttonMagicWand_Click(object sender, EventArgs e)
        {
            Hero hero = new Hero(new MagicWand());
            labelResult.Text = hero.Attack();
        }
    }
}

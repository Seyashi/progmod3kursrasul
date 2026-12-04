using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace PostanovkaBarbarislov
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }
        private void ShowAttack(Fighter fighter)
        {
            int damage = fighter.Attack();
            labelResult.Text = "Урон: " + damage;
        }
        private void buttonKnight_Click(object sender, EventArgs e)
        {
            ShowAttack(new Knight());
        }

        private void buttonArcher_Click(object sender, EventArgs e)
        {
            ShowAttack(new Archer());
        }
    }
}

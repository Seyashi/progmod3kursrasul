using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;
using System.Xml.Serialization;

namespace RazdeleniyeInterface
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }
        private void ShowAttack(IAttacker character)
        {
            labelResult.Text = character.Attack();
        }
        private void ShowHeal(IHealer character)
        {
            labelResult.Text = character.Heal();
        }
        private void buttonAttack_Click(object sender, EventArgs e)
        {
            ShowAttack(new Warrior());
        }

        private void buttonHeal_Click(object sender, EventArgs e)
        {
            ShowHeal(new Healer());
        }
    }
}

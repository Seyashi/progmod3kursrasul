using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Data;
using System.Drawing;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;

namespace agregaciya
{
    public partial class Form1 : Form
    {
        public Form1()
        {
            InitializeComponent();
        }

        private void buttonAddDepartament_Click(object sender, EventArgs e)
        {
            Departament departament = new Departament { Name = "HR" };

            Company company = new Company();
            company.Departament = departament;

            MessageBox.Show("Departament added: " + company.Departament.Name);
        }
    }
}

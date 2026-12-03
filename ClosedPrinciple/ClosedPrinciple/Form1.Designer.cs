namespace ClosedPrinciple
{
    partial class Form1
    {
        /// <summary>
        /// Обязательная переменная конструктора.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        /// Освободить все используемые ресурсы.
        /// </summary>
        /// <param name="disposing">истинно, если управляемый ресурс должен быть удален; иначе ложно.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Код, автоматически созданный конструктором форм Windows

        /// <summary>
        /// Требуемый метод для поддержки конструктора — не изменяйте 
        /// содержимое этого метода с помощью редактора кода.
        /// </summary>
        private void InitializeComponent()
        {
            this.buttonSword = new System.Windows.Forms.Button();
            this.buttonBow = new System.Windows.Forms.Button();
            this.labelResult = new System.Windows.Forms.Label();
            this.buttonStaff = new System.Windows.Forms.Button();
            this.SuspendLayout();
            // 
            // buttonSword
            // 
            this.buttonSword.Location = new System.Drawing.Point(83, 78);
            this.buttonSword.Name = "buttonSword";
            this.buttonSword.Size = new System.Drawing.Size(75, 23);
            this.buttonSword.TabIndex = 0;
            this.buttonSword.Text = "Меч";
            this.buttonSword.UseVisualStyleBackColor = true;
            this.buttonSword.Click += new System.EventHandler(this.buttonSword_Click);
            // 
            // buttonBow
            // 
            this.buttonBow.Location = new System.Drawing.Point(83, 107);
            this.buttonBow.Name = "buttonBow";
            this.buttonBow.Size = new System.Drawing.Size(75, 23);
            this.buttonBow.TabIndex = 1;
            this.buttonBow.Text = "Лук";
            this.buttonBow.UseVisualStyleBackColor = true;
            this.buttonBow.Click += new System.EventHandler(this.buttonBow_Click);
            // 
            // labelResult
            // 
            this.labelResult.AutoSize = true;
            this.labelResult.Location = new System.Drawing.Point(186, 98);
            this.labelResult.Name = "labelResult";
            this.labelResult.Size = new System.Drawing.Size(59, 13);
            this.labelResult.TabIndex = 2;
            this.labelResult.Text = "Результат";
            // 
            // buttonStaff
            // 
            this.buttonStaff.Location = new System.Drawing.Point(83, 136);
            this.buttonStaff.Name = "buttonStaff";
            this.buttonStaff.Size = new System.Drawing.Size(75, 23);
            this.buttonStaff.TabIndex = 3;
            this.buttonStaff.Text = "Посох";
            this.buttonStaff.UseVisualStyleBackColor = true;
            this.buttonStaff.Click += new System.EventHandler(this.buttonStaff_Click);
            // 
            // Form1
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(6F, 13F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(800, 450);
            this.Controls.Add(this.buttonStaff);
            this.Controls.Add(this.labelResult);
            this.Controls.Add(this.buttonBow);
            this.Controls.Add(this.buttonSword);
            this.Name = "Form1";
            this.Text = "Form1";
            this.ResumeLayout(false);
            this.PerformLayout();

        }

        #endregion

        private System.Windows.Forms.Button buttonSword;
        private System.Windows.Forms.Button buttonBow;
        private System.Windows.Forms.Label labelResult;
        private System.Windows.Forms.Button buttonStaff;
    }
}


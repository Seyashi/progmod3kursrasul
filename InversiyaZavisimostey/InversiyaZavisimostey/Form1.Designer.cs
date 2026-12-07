namespace InversiyaZavisimostey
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
            this.buttonMagicWand = new System.Windows.Forms.Button();
            this.SuspendLayout();
            // 
            // buttonSword
            // 
            this.buttonSword.Font = new System.Drawing.Font("Microsoft Sans Serif", 9.75F, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, ((byte)(204)));
            this.buttonSword.Location = new System.Drawing.Point(133, 124);
            this.buttonSword.Name = "buttonSword";
            this.buttonSword.Size = new System.Drawing.Size(154, 23);
            this.buttonSword.TabIndex = 0;
            this.buttonSword.Text = "Герой с мечом";
            this.buttonSword.UseVisualStyleBackColor = true;
            this.buttonSword.Click += new System.EventHandler(this.buttonSword_Click);
            // 
            // buttonBow
            // 
            this.buttonBow.Font = new System.Drawing.Font("Microsoft Sans Serif", 9.75F, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, ((byte)(204)));
            this.buttonBow.Location = new System.Drawing.Point(133, 153);
            this.buttonBow.Name = "buttonBow";
            this.buttonBow.Size = new System.Drawing.Size(154, 23);
            this.buttonBow.TabIndex = 1;
            this.buttonBow.Text = "Герой с луком";
            this.buttonBow.UseVisualStyleBackColor = true;
            this.buttonBow.Click += new System.EventHandler(this.buttonBow_Click);
            // 
            // labelResult
            // 
            this.labelResult.AutoSize = true;
            this.labelResult.Font = new System.Drawing.Font("Microsoft Sans Serif", 9.75F, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, ((byte)(204)));
            this.labelResult.Location = new System.Drawing.Point(293, 156);
            this.labelResult.Name = "labelResult";
            this.labelResult.Size = new System.Drawing.Size(86, 16);
            this.labelResult.TabIndex = 2;
            this.labelResult.Text = "Результат";
            // 
            // buttonMagicWand
            // 
            this.buttonMagicWand.Font = new System.Drawing.Font("Microsoft Sans Serif", 9.75F, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, ((byte)(204)));
            this.buttonMagicWand.Location = new System.Drawing.Point(133, 182);
            this.buttonMagicWand.Name = "buttonMagicWand";
            this.buttonMagicWand.Size = new System.Drawing.Size(154, 23);
            this.buttonMagicWand.TabIndex = 3;
            this.buttonMagicWand.Text = "Герой с магией";
            this.buttonMagicWand.UseVisualStyleBackColor = true;
            this.buttonMagicWand.Click += new System.EventHandler(this.buttonMagicWand_Click);
            // 
            // Form1
            // 
            this.AutoScaleDimensions = new System.Drawing.SizeF(6F, 13F);
            this.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font;
            this.ClientSize = new System.Drawing.Size(800, 450);
            this.Controls.Add(this.buttonMagicWand);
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
        private System.Windows.Forms.Button buttonMagicWand;
    }
}


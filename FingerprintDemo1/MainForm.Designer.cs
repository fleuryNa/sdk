namespace FingerprintDemo
{
    partial class MainForm
    {
        private System.ComponentModel.IContainer components = null;
        private System.Windows.Forms.Button btnEnroll;
        private System.Windows.Forms.Button btnVerify;

        protected override void Dispose(bool disposing)
        {
            if (disposing && components != null) components.Dispose();
            base.Dispose(disposing);
        }

        private void InitializeComponent()
        {
            this.btnEnroll = new System.Windows.Forms.Button();
            this.btnVerify = new System.Windows.Forms.Button();
            this.SuspendLayout();
            // 
            // btnEnroll
            // 
            this.btnEnroll.Location = new System.Drawing.Point(40, 30);
            this.btnEnroll.Name = "btnEnroll";
            this.btnEnroll.Size = new System.Drawing.Size(150, 40);
            this.btnEnroll.Text = "Enrôler";
            this.btnEnroll.Click += new System.EventHandler(this.btnEnroll_Click);
            // 
            // btnVerify
            // 
            this.btnVerify.Location = new System.Drawing.Point(40, 80);
            this.btnVerify.Name = "btnVerify";
            this.btnVerify.Size = new System.Drawing.Size(150, 40);
            this.btnVerify.Text = "Vérifier";
            this.btnVerify.Click += new System.EventHandler(this.btnVerify_Click);
            // 
            // MainForm
            // 
            this.ClientSize = new System.Drawing.Size(240, 160);
            this.Controls.Add(this.btnEnroll);
            this.Controls.Add(this.btnVerify);
            this.Text = "Demo Empreinte";
            this.ResumeLayout(false);
        }
    }
}

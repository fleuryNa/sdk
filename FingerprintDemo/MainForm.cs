using System;
using System.Windows.Forms;
using Neurotec.Biometrics;

namespace FingerprintDemo
{
    public partial class MainForm : Form
    {
        private Nffv _engine;

        public MainForm()
        {
            InitializeComponent();

            try
            {
                string db = "FingerprintDB.dat";
                string pwd = "";
                string scanners = Nffv.GetAvailableScannerModules();
                _engine = new Nffv(db, pwd, scanners);

                MessageBox.Show("SDK initialisé avec succès.\nScanners : " + scanners);
            }
            catch (Exception ex)
            {
                MessageBox.Show("Erreur d'initialisation : " + ex.Message);
                Environment.Exit(1);
            }
        }

        private void btnEnroll_Click(object sender, EventArgs e)
        {
            var user = _engine.Enroll(15000, out NffvStatus status);
            MessageBox.Show(status == NffvStatus.TemplateCreated
                ? "Empreinte enrôlée !"
                : $"Échec enrôlement : {status}");
        }

        private void btnVerify_Click(object sender, EventArgs e)
        {
            if (_engine.Users.Count == 0)
            {
                MessageBox.Show("Aucun utilisateur enrôlé.");
                return;
            }

            var score = _engine.Verify(_engine.Users[0], 15000, out NffvStatus status);
            MessageBox.Show(status == NffvStatus.TemplateCreated
                ? $"Empreinte correspondante. Score : {score}"
                : $"Échec vérification : {status}");
        }
    }
}

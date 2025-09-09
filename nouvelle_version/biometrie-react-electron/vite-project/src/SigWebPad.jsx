import React, { useEffect, useRef, useState } from "react";

export default function SigWebPad() {
  const canvasRef = useRef(null);
  const sigImgRef = useRef(null);
  const tmrRef = useRef(null);
  const [sigWebVersionNote, setSigWebVersionNote] = useState("");
  const [daysUntilExp, setDaysUntilExp] = useState("");
  const [sigStringData, setSigStringData] = useState("SigString: ");
  const [sigImageData, setSigImageData] = useState("Base64 String: ");

  // Fonctions utilitaires adaptées de ton script original
  function isOlderVersion(oldVer, newVer) {
    const oldParts = oldVer.split(".");
    const newParts = newVer.split(".");
    for (let i = 0; i < newParts.length; i++) {
      const a = parseInt(newParts[i]) || 0;
      const b = parseInt(oldParts[i]) || 0;
      if (a < b) return true;
      if (a > b) return false;
    }
    return false;
  }

  function isSigWebInstalled() {
    return (
      typeof window.IsSigWebInstalled === "function" &&
      window.IsSigWebInstalled()
    );
  }

  function isSigWeb_1_6_4_0_Installed(sigWebVer) {
    return !isOlderVersion("1.6.4.0", sigWebVer);
  }
  function isSigWeb_1_7_0_0_Installed(sigWebVer) {
    return !isOlderVersion("1.7.0.0", sigWebVer);
  }
  function isSigWeb_1_7_2_0_Installed(sigWebVer) {
    return !isOlderVersion("1.7.2.0", sigWebVer);
  }

  useEffect(() => {
    if (!isSigWebInstalled()) {
      alert("Veuillez installer et lancer SigWeb sur cette machine.");
      return;
    }
    let resetIsSupported = false;
    let SigWeb_1_6_4_0_IsInstalled = false;
    let SigWeb_1_7_0_0_IsInstalled = false;
    let SigWeb_1_7_2_0_IsInstalled = false;

    let sigWebVer = "";
    try {
      sigWebVer = window.GetSigWebVersion();
    } catch (e) {
      console.log("Impossible d'obtenir la version SigWeb: " + e.message);
    }

    if (sigWebVer !== "") {
      try {
        SigWeb_1_7_2_0_IsInstalled = isSigWeb_1_7_2_0_Installed(sigWebVer);
      } catch {}

      if (SigWeb_1_7_2_0_IsInstalled) {
        resetIsSupported = true;
        try {
          setDaysUntilExp(
            `SigWeb Certificate expires in ${window.GetDaysUntilCertificateExpires()} days.`
          );
        } catch {}
        setSigWebVersionNote(
          `SigWeb ${sigWebVer.slice(0, sigWebVer.lastIndexOf("."))} installed`
        );
      } else {
        try {
          SigWeb_1_7_0_0_IsInstalled = isSigWeb_1_7_0_0_Installed(sigWebVer);
        } catch {}

        if (SigWeb_1_7_0_0_IsInstalled) {
          resetIsSupported = true;
          try {
            setDaysUntilExp(
              `SigWeb Certificate expires in ${window.GetDaysUntilCertificateExpires()} days.`
            );
          } catch {}
          setSigWebVersionNote(
            `SigWeb ${sigWebVer.slice(
              0,
              sigWebVer.lastIndexOf(".")
            )} installed. Installez une version plus récente de SigWeb.`
          );
        } else {
          try {
            SigWeb_1_6_4_0_IsInstalled = isSigWeb_1_6_4_0_Installed(sigWebVer);
          } catch {}
          if (SigWeb_1_6_4_0_IsInstalled) {
            resetIsSupported = true;
            setSigWebVersionNote(
              `SigWeb ${sigWebVer.slice(
                0,
                sigWebVer.lastIndexOf(".")
              )} est installé. Installez une version plus récente : `
            );
          } else {
            setSigWebVersionNote(
              "Une nouvelle version de SigWeb est disponible. Veuillez désinstaller la version actuelle et installer la nouvelle."
            );
          }
        }
      }
    } else {
      alert(
        "Impossible de communiquer avec SigWeb. Vérifiez qu'il est installé et en cours d'exécution."
      );
    }

    // Nettoyage à la fermeture
    function close() {
      if (resetIsSupported && typeof window.Reset === "function") {
        window.Reset();
      } else {
        endDemo();
      }
    }
    function endDemo() {
      if (tmrRef.current) {
        window.ClearTablet();
        window.SetTabletState(0, tmrRef.current);
      }
    }

    window.onbeforeunload = (evt) => {
      close();
      if (tmrRef.current) {
        clearInterval(tmrRef.current);
      }
      evt.preventDefault();
    };

    // Nettoyage React à la désinstallation du composant
    return () => {
      close();
      if (tmrRef.current) {
        clearInterval(tmrRef.current);
      }
    };
  }, []);

  function onSign() {
    if (!isSigWebInstalled()) {
      alert("SigWeb n'est pas installé ou ne répond pas.");
      return;
    }

    const ctx = canvasRef.current.getContext("2d");
    window.SetDisplayXSize(500);
    window.SetDisplayYSize(100);
    window.SetTabletState(0, tmrRef.current);
    window.SetJustifyMode(0);
    window.ClearTablet();

    if (tmrRef.current == null) {
      tmrRef.current = window.SetTabletState(1, ctx, 50);
    } else {
      window.SetTabletState(0, tmrRef.current);
      tmrRef.current = null;
      tmrRef.current = window.SetTabletState(1, ctx, 50);
    }
  }

  function onClear() {
    window.ClearTablet();
  }

  function onDone() {
    if (window.NumberOfTabletPoints() === 0) {
      alert("Veuillez signer avant de continuer.");
      return;
    }
    window.SetTabletState(0, tmrRef.current);
    window.SetSigCompressionMode(1);
    const sigStr = window.GetSigString();
    setSigStringData(sigStr);

    window.SetImageXSize(500);
    window.SetImageYSize(100);
    window.SetImagePenWidth(5);
    window.GetSigImageB64((str) => {
      setSigImageData(str);
    });
  }

  return (
    <div>
      {/* <table cellPadding="0" width="500">
        <tbody>
          <tr>
            <td height="150" width="100">
              <canvas ref={canvasRef} id="cnv" width="500" height="100" />
            </td>
          </tr>
        </tbody>
      </table> */}

      <table>
        <tr>
          <td height="150" width="100">
            <canvas ref={canvasRef} id="cnv" width="500" height="300" />
          </td>
        </tr>
        {/* <tr>
          <td>
            <canvas
              ref={sigImgRef}
              name="SigImg"
              id="SigImg"
              width="500"
              height="100"
            ></canvas>
          </td>
        </tr> */}
        <tr>
          <td>
            <form name="FORM1">
              <p>
                <input
                  id="SignBtn"
                  name="SignBtn"
                  type="button"
                  value="Signer"
                  onClick={onSign}
                />
                &nbsp;&nbsp;&nbsp;&nbsp;
                <input
                  id="button1"
                  name="ClearBtn"
                  type="button"
                  value="Effacer"
                  onClick={onClear}
                />
                &nbsp;&nbsp;&nbsp;&nbsp;
                <input
                  id="button2"
                  name="DoneBtn"
                  type="button"
                  value="Terminer"
                  onClick={onDone}
                />
                <br />
                <br />
                <textarea rows="20" cols="50" value={sigStringData}></textarea>
                {/* <textarea
            readOnly
            rows="20"
            cols="50"
            value={sigImageData}
          ></textarea> */}
              </p>
            </form>
          </td>
        </tr>
      </table>

      {/* <p id="sigWebVrsnNote" style={{ fontFamily: "Arial" }}>
        {sigWebVersionNote}
      </p> */}

      {/* <p id="daysUntilExpElement">{daysUntilExp}</p> */}
    </div>
  );
}

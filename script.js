async function loadData() {
  try {
    // --- PRIX DES CRYPTOS (via CoinGecko) ---
    const cryptos = ["bitcoin", "ethereum", "base-protocol"];
    const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${cryptos.join(",")}&vs_currencies=usd,eur`);
    const data = await res.json();

    let html = "";
    for (const [key, value] of Object.entries(data)) {
      const name = key.charAt(0).toUpperCase() + key.slice(1);
      html += `<div class="crypto"><span>${name}</span><span>${value.usd} $ / ${value.eur} €</span></div>`;
    }
    document.getElementById("crypto-list").innerHTML = html;

    // --- INFOS BLOCKCHAIN BASE (via BaseScan) ---
    const baseRes = await fetch("https://api.basescan.org/api?module=stats&action=totaltransactions");
    const baseData = await baseRes.json();

    if (baseData.status === "1") {
      const txCount = parseInt(baseData.result).toLocaleString("fr-FR");
      document.getElementById("base-tx").innerText = `Transactions totales sur Base : ${txCount}`;
    } else {
      document.getElementById("base-tx").innerText = "Impossible de charger les données de Base.";
    }

    // --- Heure de mise à jour ---
    const now = new Date().toLocaleTimeString("fr-FR");
    document.getElementById("update").innerText = `Dernière mise à jour : ${now}`;
  } catch (err) {
    console.error(err);
    alert("Erreur lors du chargement des données.");
  }
}

// Charger automatiquement au démarrage
loadData();

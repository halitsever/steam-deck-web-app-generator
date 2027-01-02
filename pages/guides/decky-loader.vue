<script setup lang="ts">
const REPO = "https://github.com/SteamDeckHomebrew/decky-loader";
const INSTALLER = "https://github.com/SteamDeckHomebrew/decky-installer/releases/latest/download/decky_installer.desktop";
const NOTICE = "https://github.com/SteamDeckHomebrew/decky-loader/issues/1027";
const DOWNGRADE = "https://github.com/SteamDeckHomebrew/decky-loader/issues/994";
const BLOCKED = "https://github.com/SteamDeckHomebrew/decky-loader/issues/1024";
const FREEZE = "https://github.com/SteamDeckHomebrew/decky-loader/issues/1037";
const PRE = "https://github.com/SteamDeckHomebrew/decky-loader/releases/tag/v4.0.2-pre1";
const MEMORY = "https://github.com/SteamDeckHomebrew/decky-loader/issues/983";
const WIPE = "https://github.com/SteamDeckHomebrew/decky-loader/issues/1030";
const STORE = "https://plugins.deckbrew.xyz";
const SITE = "https://decky.xyz";
const WIKI = "https://wiki.deckbrew.xyz/en/user-guide/home";

const faq = [
  {
    q: "What is Decky Loader?",
    a: "A free, open-source add-on for Steam's Game Mode. It adds a plug icon to the Quick Access menu, and a store with about 120 plugins for themes, artwork, frame generation and more. Valve does not make it.",
  },
  {
    q: "Is Decky Loader safe?",
    a: "Its makers say it does not change any Steam files and can be uninstalled at any time. The plugins come from many different people and some run with admin rights, so install only the ones you need, and only from the store.",
  },
  {
    q: "Why did Decky Loader disappear after an update?",
    a: "Steam updates change the interface that Decky hooks into. Run the installer again in Desktop Mode, choose the latest release, and make sure Steam itself is up to date. Your plugins and settings stay.",
  },
  {
    q: "Does Decky Loader work on Windows 11?",
    a: "Not officially. The makers support SteamOS on the Steam Deck and have no plans for Windows. Builds and installers from other people exist, without support from the Decky team.",
  },
  {
    q: "Do I need a sudo password for Decky Loader?",
    a: "No. If you have none, the installer offers to set the temporary password Decky! and removes it when it is done. If you have one, it asks for it.",
  },
  {
    q: "Does uninstalling Decky delete my plugins?",
    a: "The uninstall option keeps your plugins and settings in the homebrew folder. The wipe option deletes that folder too.",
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
    seo-title="Decky Loader: Install, Update, Fix and Best Plugins"
    description="Install Decky Loader on Steam Deck, get it back when it is not showing up after an update, uninstall it cleanly, and see which plugins are up to date."
    heading="Decky Loader on Steam Deck: install, fix and best plugins"
    eyebrow="DECKY LOADER"
    published="2026-12-26"
    updated="2027-01-02"
  >
    <p class="guide-lead">
      Decky Loader adds plugins to the Steam Deck's Game Mode. You install it from Desktop Mode. <strong>If it vanished</strong>, run the same installer again and choose the latest release. Your plugins and settings
      stay.
    </p>
    <p>
      <strong>January 2027:</strong> a Steam update on December 16 changed the interface and broke Decky 3.3.1 and many plugins. <a :href="NOTICE" target="_blank" rel="noreferrer">Decky 4.0.0 was made for it</a>. Update
      Decky and Steam first, then the plugins. On January 2, only 9 of the 121 plugins in the store had an update from after that day, so some may still be broken. A test version,
      <a :href="PRE" target="_blank" rel="noreferrer">4.0.2-pre1</a>, came out on January 1 and fixes a freeze when you install a plugin from a file.
    </p>

    <h2>How to install Decky Loader</h2>
    <ol class="guide-steps">
      <li>Press <strong>STEAM</strong>, open <strong>Power</strong> and choose <NuxtLink to="/guides/steam-deck-desktop-mode">Switch to Desktop</NuxtLink>.</li>
      <li>Open a browser and download <a :href="INSTALLER" rel="noreferrer">the installer</a> from the project's GitHub page.</li>
      <li>In Firefox the file may end in <code>.download</code>. Rename it to <code>decky_installer.desktop</code>.</li>
      <li>Drag it to the desktop and double-tap it. If you have a <NuxtLink to="/guides/steam-deck-sudo-password">sudo password</NuxtLink>, type it. If not, let Decky set a temporary one.</li>
      <li>Choose <strong>release</strong>. Take <strong>prerelease</strong> only if your Deck is on the Beta or Preview channel.</li>
      <li>Tap <strong>Return to Gaming Mode</strong>, press the <strong>…</strong> button and look for the plug icon.</li>
    </ol>
    <p>If you prefer <NuxtLink to="/guides/steam-deck-terminal">Konsole</NuxtLink>, this line from the project does the same and needs a sudo password:</p>
    <pre class="guide-code"><code>curl -L https://github.com/SteamDeckHomebrew/decky-installer/releases/latest/download/install_release.sh | sh</code></pre>

    <h2>Decky Loader not showing up</h2>
    <p>Go through these in order and check the <strong>…</strong> menu after each one.</p>
    <ol class="guide-steps">
      <li>Restart the Deck.</li>
      <li>Under <strong>Settings</strong>, <strong>System</strong>, check for updates and install them. Decky 4 needs the current Steam version.</li>
      <li>In Desktop Mode, run the installer again and choose <strong>update to latest release</strong>.</li>
      <li>Still nothing, or you are on Beta or Preview? Run it once more and choose <strong>update to latest prerelease</strong>.</li>
      <li>Last resort: make a copy of the <code>homebrew</code> folder in your home folder, choose <strong>wipe decky loader</strong>, install again and add your plugins from the store.</li>
    </ol>
    <h3>The Deck freezes in Game Mode after the update</h3>
    <p>
      Several people <a :href="FREEZE" target="_blank" rel="noreferrer">report a frozen screen</a> since 4.0.0, often with SteamGridDB installed. The Deck is not broken. Get to the desktop and remove Decky from there:
    </p>
    <ol class="guide-steps">
      <li>Connect a USB keyboard with a hub or an adapter.</li>
      <li>Restart, and press <strong>Ctrl + Alt + ;</strong> at the first SteamOS logo. This comes from the Decky team and opens Desktop Mode.</li>
      <li>Run the installer and choose <strong>uninstall</strong>. Your plugins stay on the Deck.</li>
    </ol>
    <p>No keyboard? Two people got control back by starting their last game as soon as the Deck was up. From there, disable the plugins and switch to the desktop.</p>

    <h3>Other errors</h3>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">What you see</th>
          <th scope="col">What to do</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">"An error occurred while rendering this content"</th>
          <td>Read the line below it. It names the part that likely failed. If that is a plugin, tap <strong>Disable</strong> or <strong>Uninstall</strong> next to it</td>
        </tr>
        <tr>
          <th scope="row">Decky is there, but a plugin is not</th>
          <td>Update the plugin. If there is no update yet, disable it and wait for its author</td>
        </tr>
        <tr>
          <th scope="row">Steam crashes or restarts over and over</th>
          <td>In Desktop Mode, run the installer and choose <strong>uninstall</strong>. Your plugins stay on the Deck. Then install the newest version</td>
        </tr>
        <tr>
          <th scope="row">CSS Loader or SteamGridDB broke with 4.0.0</th>
          <td>SteamGridDB got an update on December 19. CSS Loader's last one is from October. For <a :href="WIPE" target="_blank" rel="noreferrer">one user</a> a wipe and a fresh install brought CSS Loader back</td>
        </tr>
        <tr>
          <th scope="row">Games stutter or crash after a plugin update</th>
          <td>A leftover plugin process can <a :href="MEMORY" target="_blank" rel="noreferrer">fill the memory</a>. Restart the Deck after you update plugins. A fix is in the prerelease 4.0.2-pre1</td>
        </tr>
        <tr>
          <th scope="row">Steam never updates</th>
          <td>A file called <code>steam.cfg</code> can block updates. <a :href="BLOCKED" target="_blank" rel="noreferrer">That was the cause for one user</a></td>
        </tr>
        <tr>
          <th scope="row">"Github appears to be unreachable"</th>
          <td>Check your Wi-Fi. If it works, wait a while and run the installer again</td>
        </tr>
        <tr>
          <th scope="row">You run Syncthing</th>
          <td>Decky needs ports 1337 and 8080. Move Syncthing to 8384</td>
        </tr>
      </tbody>
    </table>
    <p>
      Don't go back to an older Decky. The team <a :href="DOWNGRADE" target="_blank" rel="noreferrer">advises against it</a>, because an update usually means Steam changed, and the old version won't work with the new
      Steam.
    </p>

    <h2>Best Decky Loader plugins</h2>
    <p>
      These are 33 popular ones I picked from <a :href="STORE" target="_blank" rel="noreferrer">the Decky store</a> on January 2, 2027. An older date doesn't prove that a plugin is broken, but a recent one is a good sign
      after the Steam change.
    </p>
    <GuideDeckyPlugins />
    <p>
      For more frames per second, read the <NuxtLink to="/guides/steam-deck-lossless-scaling">Lossless Scaling guide</NuxtLink> first: the version in the store is an old one. The same goes for
      <NuxtLink to="/guides/decky-sunshine">Decky Sunshine</NuxtLink>, which streams the Deck to a TV. To install a plugin, press <strong>…</strong>, open the plug icon, then the shop icon at the top. Start with two or
      three. If something breaks, you know where to look. More on artwork is in the <NuxtLink to="/guides/steamgriddb-steam-deck">SteamGridDB guide</NuxtLink>, and on voice chat in the
      <NuxtLink to="/guides/steam-deck-discord">Discord guide</NuxtLink>.
    </p>

    <h2>How to update Decky Loader</h2>
    <ul>
      <li><strong>In Game Mode:</strong> press <strong>…</strong>, open the plug icon, then the gear. Under <strong>Updates</strong>, press <strong>Check For Updates</strong>.</li>
      <li><strong>In Desktop Mode:</strong> run the installer and choose <strong>update to latest release</strong>. Use this when the plug icon is gone.</li>
      <li><strong>Plugins:</strong> open the gear, then <strong>Plugins</strong>.</li>
    </ul>

    <h2>How to uninstall Decky Loader</h2>
    <p>Run the same installer in Desktop Mode. With Decky on the Deck, it shows two extra choices:</p>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Choice</th>
          <th scope="col">What it removes</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">uninstall decky loader</th>
          <td>Decky itself. Plugins and settings stay in the <code>homebrew</code> folder for next time</td>
        </tr>
        <tr>
          <th scope="row">wipe decky loader</th>
          <td>Decky and the whole <code>homebrew</code> folder, with all plugins and their settings</td>
        </tr>
      </tbody>
    </table>
    <p>Your games and saves are not in that folder. A plugin may still leave files of its own elsewhere, such as themes or boot videos.</p>

    <h2>Bazzite, Windows and other devices</h2>
    <ul>
      <li><strong>Bazzite:</strong> it has its own command. Open a terminal, type <code>ujust setup-decky</code> without sudo, and choose install, prerelease or uninstall.</li>
      <li><strong>Steam Machine:</strong> it runs SteamOS too, and the steps are the same.</li>
      <li>
        <strong>Windows 11, ROG Ally with Windows:</strong> <a :href="SITE" target="_blank" rel="noreferrer">not supported</a>, and <a :href="WIKI" target="_blank" rel="noreferrer">no plans for it</a>. Windows Defender
        has flagged some Windows builds. If you only want themes, look for CSS Loader's own Windows version.
      </li>
    </ul>
    <p>
      Sources: <a :href="REPO" target="_blank" rel="noreferrer">the project's README</a>, its installer scripts, issue tracker and plugin store, and Bazzite's setup script, all read on January 2, 2027. I read what the
      installer does line by line, but I have not run it on a Deck.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>

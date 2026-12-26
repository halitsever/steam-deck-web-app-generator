<script setup lang="ts">
const DESKTOP = "https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C";
const GOL = "https://www.gamingonlinux.com/guides/view/how-to-set-change-and-reset-your-steamos-steam-deck-desktop-sudo-password/";
const HTG = "https://www.howtogeek.com/forgot-steam-decks-sudo-password-fix-that-helped-me-avoid-a-factory-reset/";
const CHROOT = "https://github.com/ValveSoftware/SteamOS/issues/1428";

const faq = [
  {
    q: "What is the default sudo password on Steam Deck?",
    a: "There is none. Valve ships the default deck user with no password, which blocks ssh access and means sudo cannot be used until you set one with the passwd command.",
  },
  {
    q: "How do I set a sudo password on Steam Deck?",
    a: "Switch to Desktop Mode, open Konsole, type passwd and press Enter, then type the new password twice. Nothing appears on screen while you type it. After that, sudo accepts that password.",
  },
  {
    q: "How do I change my Steam Deck password?",
    a: "Run passwd again in Konsole. It asks for the current password first, then the new one twice.",
  },
  {
    q: "I forgot my Steam Deck sudo password. What now?",
    a: "You can set a new one without losing games or files. Connect a USB keyboard, start the Deck once with systemd.debug_shell added to its boot line, press Ctrl + Alt + F9 and run passwd deck. The steps are on this page. You do not need a factory reset.",
  },
  {
    q: "Can I see or look up my current sudo password?",
    a: "No. SteamOS stores only a scrambled form of it, which cannot be read back. You can check whether one is set with passwd -S, and you can replace it.",
  },
  {
    q: "Can I reset the sudo password without a keyboard?",
    a: "Not with the methods known today. The on-screen keyboard does not work in the boot menu, so you need a USB keyboard, or a wireless one with a dongle, on a hub or dock. Borrowing one is quicker than setting up the Deck again after a factory reset.",
  },
  {
    q: "Do I need a sudo password to install apps?",
    a: "No. The Discover Software Center installs flatpak apps without it, and this site's generator script does not use sudo either.",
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
    seo-title="Steam Deck Sudo Password: Default, Set and Reset It"
    description="The Steam Deck has no default sudo password: set one with passwd in Konsole. Forgot it? Reset it with a USB keyboard and keep your games and files."
    heading="Steam Deck sudo password: default, set and reset"
    eyebrow="STEAM DECK SUDO PASSWORD"
    published="2026-11-28"
    updated="2026-12-26"
  >
    <p class="guide-lead">
      There is <strong>no default sudo password</strong> on a Steam Deck. You create your own: open Konsole in Desktop Mode, type <code>passwd</code> and enter a new password twice. If you made one and forgot it, you can
      <a href="#forgot">reset it with a USB keyboard</a> and keep all your games and files.
    </p>

    <h2>The default password: why there is none</h2>
    <p>
      Valve's
      <a :href="DESKTOP" target="_blank" rel="noreferrer">Steam Deck Desktop FAQ</a>
      says the default <code>deck</code> user is shipped with no password. Valve calls that a secure setting: with no password, nobody can log in over ssh, and nothing can run through <code>sudo</code>. So there is no
      factory password to look up.
    </p>

    <h2>How to set the sudo password</h2>
    <ol class="guide-steps">
      <li>Press STEAM, open <strong>Power</strong> and choose <strong>Switch to Desktop</strong>. The <NuxtLink to="/guides/steam-deck-desktop-mode">Desktop Mode guide</NuxtLink> covers the controls.</li>
      <li>Open <strong>Konsole</strong> from the application menu in the lower left corner. Press STEAM + X if you need the keyboard.</li>
      <li>Type the command below and press Enter.</li>
    </ol>
    <pre class="guide-code"><code>passwd</code></pre>
    <ol class="guide-steps" start="4">
      <li>Type a new password and press Enter. Konsole shows nothing while you type, not even dots. That is normal.</li>
      <li>Type it again to confirm. Konsole confirms the change.</li>
    </ol>
    <p>
      From then on, <code>sudo</code> asks for this password. Valve's FAQ puts it simply: after setting it you can use sudo anywhere elevation is required. Pick something you will remember, and store it somewhere safe.
    </p>

    <h2>How to change it later</h2>
    <p>Run <code>passwd</code> again. Once a password exists, the command asks for the current one before it accepts a new one.</p>

    <h2>Check if a password is set</h2>
    <p>Not sure whether you ever made one? This command tells you, without asking for it:</p>
    <pre class="guide-code"><code>passwd -S</code></pre>
    <p>Look at the letters after <code>deck</code>. <strong>P</strong> means a password is set. <strong>NP</strong> or <strong>L</strong> means there is none you could use, so just run <code>passwd</code>.</p>

    <h2 id="forgot">Forgot the sudo password? Reset it without losing data</h2>
    <p>
      You start the Deck once with an open command line, set a new password there, and that is it. Games, saves and files stay. You need a USB keyboard, or a wireless one with a dongle, connected through a hub or dock. A
      Bluetooth keyboard does not work this early.
    </p>
    <ol class="guide-steps">
      <li>Shut the Deck down completely. Sleep is not enough.</li>
      <li>Hold the <strong>...</strong> button, press <strong>Power</strong>, and let go of ... when the SteamOS menu opens.</li>
      <li>Choose the third entry, <strong>Current + Boot Menu</strong>, and press Enter.</li>
      <li>Leave <strong>SteamOS</strong> selected and press <strong>E</strong> on the keyboard.</li>
      <li>Move down to the line that starts with <code>steamenv_boot</code> and press <strong>End</strong> to jump to its end.</li>
      <li>Type a space, then <code>systemd.debug_shell</code>. Check the spelling. Change nothing else.</li>
      <li>Press <strong>Ctrl + X</strong>. The Deck starts with lines of text, then opens Game Mode.</li>
      <li>Press <strong>Ctrl + Alt + F9</strong>. A black screen with a command line appears.</li>
      <li>Type the command below, press Enter and enter the new password twice.</li>
    </ol>
    <pre class="guide-code"><code>passwd deck</code></pre>
    <ol class="guide-steps" start="10">
      <li>Press <strong>Ctrl + Alt + F1</strong> to go back to Game Mode, then restart the Deck.</li>
    </ol>
    <p>
      Do restart it. Until then the command line stays open to anyone with a keyboard, without a password. The change to the boot line is gone after the restart, so there is nothing to undo.
      <a :href="GOL" target="_blank" rel="noreferrer">GamingOnLinux</a> and <a :href="HTG" target="_blank" rel="noreferrer">How-To Geek</a> describe the same method, the second with a photo of each screen and tested on
      SteamOS 3.8.16.
    </p>

    <h3>If a step does not work</h3>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Problem</th>
          <th scope="col">Try this</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Ctrl + Alt + F9 does nothing</th>
          <td>Use the right Ctrl key, or hold Fn as well. Keyboards whose F keys control volume or brightness may not work at all</td>
        </tr>
        <tr>
          <th scope="row">Only log messages, no command line</th>
          <td>Most likely a typing mistake in the boot line. Restart and go through steps 2 to 7 again</td>
        </tr>
        <tr>
          <th scope="row">The screen opens, but you can't type</th>
          <td>Start over and put the words right after <code>fbcon=vc:4-6</code> in the same line, with a space before and after</td>
        </tr>
        <tr>
          <th scope="row">You can't get to the boot menu</th>
          <td>Use the recovery drive method below, or see <NuxtLink to="/guides/steam-deck-not-turning-on">Steam Deck not turning on</NuxtLink></td>
        </tr>
      </tbody>
    </table>

    <h3>Second method: Valve's recovery drive</h3>
    <p>
      If you already have a USB drive with the SteamOS recovery image, start from it, open Konsole and run these lines. Users reset their password this way in
      <a :href="CHROOT" target="_blank" rel="noreferrer">a report on Valve's tracker</a>. A keyboard is needed here too.
    </p>
    <pre class="guide-code"><code>cd /dev
sudo steamos-chroot --disk nvme0n1 --partset A
passwd deck
exit</code></pre>
    <p>
      The Deck keeps two copies of SteamOS, A and B. If the old password is still asked for after a restart, do it again with <code>--partset B</code>. Close the recovery tools on the desktop without choosing Re-image,
      which would erase the Deck.
    </p>
    <p>A <NuxtLink to="/guides/steam-deck-factory-reset">factory reset</NuxtLink> removes the password as well, but also your games and saves. Leave it for the case that nothing else works.</p>

    <h2>What the sudo messages mean</h2>
    <table class="guide-table">
      <thead>
        <tr>
          <th scope="col">Message</th>
          <th scope="col">Meaning</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Sorry, try again</th>
          <td>Wrong password, or none was ever set. Run <code>passwd -S</code> to find out which</td>
        </tr>
        <tr>
          <th scope="row">sudo: no password was provided</th>
          <td>You pressed Enter without typing. Set a password first, an empty one is not accepted</td>
        </tr>
        <tr>
          <th scope="row">Authentication token manipulation error</th>
          <td>The current password you gave to <code>passwd</code> was wrong. Nothing was changed</td>
        </tr>
      </tbody>
    </table>

    <h2>When you actually need sudo</h2>
    <p>You do not need a password for:</p>
    <ul>
      <li>installing apps from the Discover Software Center, or with <code>flatpak install</code> as your own user,</li>
      <li>adding programs to Steam as non-Steam games,</li>
      <li>running the script from this site's <NuxtLink to="/">web app generator</NuxtLink>, which writes a launcher to your Documents folder and calls <code>steamos-add-to-steam</code> as the deck user.</li>
    </ul>
    <p>
      Changes to the system itself are what need it. Valve's example is <code>sudo steamos-readonly disable</code>, which makes the read-only system image writable, and it wraps that example in warnings: be careful with
      commands and scripts you find online, and expect anything installed outside flatpak, for example with pacman, to be wiped by the next SteamOS update.
    </p>

    <h2>Questions</h2>
    <template v-for="f in faq" :key="f.q">
      <h3>{{ f.q }}</h3>
      <p>{{ f.a }}</p>
    </template>
  </GuidePage>
</template>

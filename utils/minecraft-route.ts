export type Copy = "pc" | "android" | "none";
export type Friends = "bedrock" | "java" | "alone";

export interface Route {
  name: string;
  why: string;
  steps: string[];
  anchor: "java" | "bedrock";
}

const ADD = "Add it to Steam as a non-Steam game, so it runs in Game Mode with the controls.";

export function minecraftRoute(copy: Copy, friends: Friends): Route {
  const buy = copy === "none" ? ["Buy Minecraft: Java & Bedrock Edition for PC on minecraft.net. A copy on a console or phone does not include it."] : [];
  if (friends === "bedrock") {
    if (copy === "android")
      return {
        name: "Bedrock with Minecraft Bedrock Launcher",
        why: "It runs the Android version you own. Joining friends over Xbox Live often fails in it, joining a server by address works better.",
        steps: ["In Desktop Mode, install Minecraft Bedrock Launcher from Discover.", "Sign in with the Google account that bought Minecraft.", "Pick a version, download it and start it once.", ADD],
        anchor: "bedrock",
      };
    return {
      name: "Bedrock with BedrockOnLinux",
      why: "Friends on Xbox, PlayStation, Switch and phones all play Bedrock. This runs the Windows version with your Microsoft account.",
      steps: [
        ...buy,
        "In Desktop Mode, download the AppImage from the project's GitHub page and make it executable.",
        "Sign in with the Microsoft account that owns the game and press PLAY.",
        "In its Shortcuts tab, add Minecraft to Steam.",
      ],
      anchor: "bedrock",
    };
  }
  const java = ["In Desktop Mode, install Prism Launcher from Discover and sign in with your Microsoft account.", "Create an instance with Fabric and add the Controlify and Fabric API mods.", ADD];
  if (copy === "android" && friends === "alone")
    return {
      name: "Bedrock with Minecraft Bedrock Launcher",
      why: "You own the Android version, so this costs nothing. Java would be a second purchase.",
      steps: ["In Desktop Mode, install Minecraft Bedrock Launcher from Discover.", "Sign in with the Google account that bought Minecraft.", "Pick a version, download it and start it once.", ADD],
      anchor: "bedrock",
    };
  return {
    name: "Java with Prism Launcher",
    why: friends === "java" ? "Java players can only join Java worlds and servers. It runs on Linux without tricks." : "Java runs on Linux without tricks, works offline once it is set up, and has the most mods.",
    steps: [...(copy === "android" ? ["Buy Minecraft: Java & Bedrock Edition for PC on minecraft.net. The Android version does not include Java."] : buy), ...java],
    anchor: "java",
  };
}

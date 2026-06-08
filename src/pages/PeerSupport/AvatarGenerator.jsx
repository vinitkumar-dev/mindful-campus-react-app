export function getRandomAvatar() {
  const avatars = ["🦉", "🐢", "🐼", "🦊", "🐧", "🐙", "🐝"];
  return avatars[Math.floor(Math.random() * avatars.length)];
}
